// One checkout opened from the page: the route call, the presentation, the channel
// to Checkout, the checks that learn the result without it, and the events.
// Written as closures, and internal names end in `_`, to keep the bundle small.
import type { CheckoutErrorCode, CompletionOutcome, Json, RouteAnswer, RouteMount, RouteMountRequest } from "../contract.js";
import { containsServerCredential, looksLikeServerCredential } from "./guard.js";
import { connect, errorAnswer, type AuthAnswer, type Channel, type ProtocolMessage } from "./protocol.js";
import { callRoute, checkoutError, type CheckoutError, type CredentialsOption, type HeadersOption, type RouteTarget } from "./route.js";
import {
  findByKey,
  findBySession,
  newCheckoutId,
  putRecord,
  recordKey,
  removeRecord,
  updateRecord,
  type CheckoutRecord,
} from "./storage.js";

export type Display = "auto" | "overlay" | "new_tab" | "same_tab";
export type Presentation = "overlay" | "new_tab" | "same_tab";

export interface OpenCheckoutOptions {
  endpoint: string;
  /** Handed to the merchant's `resolve`. */
  body?: Json;
  headers?: HeadersOption;
  /** Default `"same-origin"`. */
  credentials?: CredentialsOption;
  /** Default `"auto"`. */
  display?: Display;
  /** BCP 47. Default `navigator.language`. */
  locale?: string;
}

export interface ResumeCheckoutOptions {
  endpoint: string;
  headers?: HeadersOption;
  credentials?: CredentialsOption;
}

export interface CheckoutEvents {
  ready: { checkoutSessionId: string; display: Presentation };
  confirmed: { checkoutSessionId: string };
  complete: { checkoutSessionId: string; orderId: string; outcome: CompletionOutcome };
  error: CheckoutError;
  close: { checkoutSessionId: string | null; completed: boolean };
  expired: { checkoutSessionId: string; reason: string };
  blocked: { reason: string; display: Presentation };
}

export type CheckoutEventName = keyof CheckoutEvents;

export interface Checkout {
  /** Returns an unsubscribe function. `complete`, `expired` and `error` replay their last payload. */
  on<E extends CheckoutEventName>(event: E, listener: (payload: CheckoutEvents[E]) => void): () => void;
  /** Closes the checkout. No effect while a payment is in flight. */
  close(): void;
  /** Stops listening and forgets the instance. Idempotent. */
  destroy(): void;
  /** After `blocked`, opens a new tab. Call it inside a click. */
  continueInNewTab(): void;
  readonly checkoutSessionId: string | null;
}

/** Thrown synchronously for a secret key or malformed options. */
export type FlintError = Error & { code: "secret_key_in_browser" | "invalid_options" };

/** Seams for tests. Not exported from the package. */
export const env = {
  navigate_(url: string): void {
    location.assign(url);
  },
  isTopLevel_(): boolean {
    try {
      return window.self === window.top;
    } catch {
      return false;
    }
  },
  openTab_(): Window | null {
    try {
      return window.open("", "_blank");
    } catch {
      return null;
    }
  },
};

export const FOCUS_CHECK_INTERVAL_MS = 5000;
export const TAB_WATCH_INTERVAL_MS = 500;

interface Instance extends Checkout {
  isOpen_(): boolean;
  reuse_(): void;
  discard_(): void;
}

const registry = new Map<string, Instance>();

function flintError(code: FlintError["code"], message: string): FlintError {
  return Object.assign(new Error(message), { name: "FlintError", code });
}

const pageUrl = () => location.origin + location.pathname;

function mountAddress(mountUrl: string, display: "new_tab" | "same_tab", token: string): string {
  const url = new URL(mountUrl);
  url.searchParams.set("flint_protocol", "1");
  url.searchParams.set("flint_display", display);
  url.hash = "";
  return `${url}#mount_token=${encodeURIComponent(token)}`;
}

function sameAddress(a: string, b: string): boolean {
  try {
    const x = new URL(a);
    const y = new URL(b);
    return x.origin === y.origin && x.pathname === y.pathname;
  } catch {
    return false;
  }
}

const PASS_THROUGH = ["checkout_unavailable", "merchant_not_ready", "internal_error"];

function errorFromMessages(messages: ProtocolMessage[]): CheckoutError {
  const first = messages[0];
  const raw = first?.code ?? "";
  const code = (PASS_THROUGH.includes(raw) ? raw
    : raw === "not_supported_error" || raw === "security_error" ? "protocol_error"
    : "checkout_unavailable") as CheckoutErrorCode;
  const error = checkoutError(code, (typeof first?.content === "string" && first.content) || raw || "Checkout reported an error.");
  if (first?.severity) error.retryable = first.severity === "recoverable";
  return error;
}

const ENDED = errorAnswer("invalid_state_error", false);

const enum State {
  Opening,
  AwaitingClick,
  Mounted,
  Done,
}

function createCheckout(target: RouteTarget, key: string, body: Json | undefined, locale: string): Instance & {
  start_(requested: Display): void;
  resume_(record: CheckoutRecord): Promise<void>;
} {
  let state = State.Opening as State;
  let destroyed = false;
  let sessionId: string | null = null;
  let presentation: "new_tab" | "same_tab" | undefined;
  let tab: Window | undefined;
  let tabLoaded = false;
  let mountUrl: string | undefined;
  let channel: Channel | undefined;
  let completed = false;
  let closeSent = false;
  let inFlight = false;
  let readyFired = false;
  let tabTimer: ReturnType<typeof setInterval> | undefined;
  let trailing: ReturnType<typeof setTimeout> | undefined;
  let lastCheckAt = 0;
  let checking: Promise<void> | undefined;
  const listeners = new Map<string, Set<(payload: never) => void>>();
  const sticky = new Map<string, unknown>();
  // Read after an await, where the state may have moved on.
  const ended = () => state === State.Done;
  const current = () => findByKey(key);

  // Events.

  function emit<E extends CheckoutEventName>(event: E, payload: CheckoutEvents[E]): void {
    if (destroyed) return;
    if (event === "complete" || event === "expired" || event === "error") sticky.set(event, payload);
    for (const listener of [...(listeners.get(event) ?? [])]) {
      try {
        (listener as (p: unknown) => void)(payload);
      } catch (error) {
        // Reported as the browser reports an uncaught error, without stopping the others.
        globalThis.reportError?.(error);
      }
    }
  }
  // Events raised inside `openCheckout` wait until the caller has subscribed.
  const emitLater = <E extends CheckoutEventName>(event: E, payload: CheckoutEvents[E]) =>
    queueMicrotask(() => emit(event, payload));
  const emitClose = () => {
    if (!closeSent) {
      closeSent = true;
      emit("close", { checkoutSessionId: sessionId, completed });
    }
  };

  // Teardown.

  function closeTab(): void {
    try {
      if (tab && !tab.closed) tab.close();
    } catch {
      // A cut handle is already gone.
    }
  }
  function stopTabTimer(): void {
    clearInterval(tabTimer);
    tabTimer = undefined;
  }
  function stopTab(): void {
    stopTabTimer();
    clearTimeout(trailing);
    trailing = undefined;
    channel?.detach_();
    channel = undefined;
    removeEventListener("focus", onFocus);
    document.removeEventListener("visibilitychange", onFocus);
  }
  function finish(): void {
    state = State.Done;
    stopTab();
    removeEventListener("pageshow", onPageShow);
    if (registry.get(key) === instance) registry.delete(key);
  }
  function close(): void {
    emitClose();
    finish();
  }
  function finishComplete(checkout: CheckoutEvents["complete"]): void {
    if (ended()) return;
    completed = true;
    inFlight = false;
    const record = current();
    if (record) removeRecord(record.checkout_id);
    finish();
    emit("complete", checkout);
  }
  function finishExpired(checkoutSessionId: string, reason: string): void {
    if (ended()) return;
    inFlight = false;
    const record = current();
    if (record) removeRecord(record.checkout_id);
    finish();
    emit("expired", { checkoutSessionId, reason });
  }
  function fail(error: CheckoutError, record: CheckoutRecord): void {
    // A session the route no longer opens is useless to the next press.
    if (error.code === "checkout_unavailable") removeRecord(record.checkout_id);
    if (!tabLoaded) closeTab();
    finish();
    emit("error", error);
  }

  // The route.

  const mountRequest = (record: CheckoutRecord): RouteMountRequest => ({
    contract: 1,
    action: "mount",
    checkout_session_id: record.checkout_session_id as string,
    mount_secret: record.mount_secret as string,
    page_url: pageUrl(),
    ...(record.merchant_id ? { merchant_id: record.merchant_id } : {}),
  });
  const mount = (record: CheckoutRecord) => callRoute(target, mountRequest(record));

  function handleAnswer(answer: RouteAnswer): void {
    sessionId = answer.checkout_session_id;
    if (answer.status === "open") return show(answer.mount);
    closeTab();
    if (answer.status === "complete") {
      finishComplete({ checkoutSessionId: answer.checkout_session_id, orderId: answer.order_id, outcome: answer.outcome });
    } else {
      finishExpired(answer.checkout_session_id, answer.reason);
    }
  }

  async function openRoute(retried?: boolean): Promise<void> {
    state = State.Opening;
    let record = current();
    if (!record) putRecord(record = { key, checkout_id: newCheckoutId(), created_at: Date.now() });
    const result = await callRoute(target, {
      contract: 1,
      action: "open",
      checkout_id: record.checkout_id,
      page_url: pageUrl(),
      ...(body !== undefined ? { body } : {}),
      ...(record.checkout_session_id && record.mount_secret
        ? { checkout_session_id: record.checkout_session_id, mount_secret: record.mount_secret }
        : {}),
    });
    if (ended()) return;
    // checkout_changed: the cart changed under the stored ID. ended: the tab outlived
    // its session. Either way, drop the record and open once more with a new ID.
    if (!retried && (result.ok ? result.answer.status === "ended" : result.error.code === "checkout_changed")) {
      removeRecord(record.checkout_id);
      return openRoute(true);
    }
    if (!result.ok) return fail(result.error, record);
    const answer = result.answer;
    if (answer.status === "open") {
      updateRecord(record.checkout_id, {
        checkout_session_id: answer.checkout_session_id,
        mount_secret: answer.mount_secret,
        merchant_id: answer.merchant_id,
        display: presentation,
        left_for: undefined,
        page_href: undefined,
      });
    }
    handleAnswer(answer);
  }

  async function remount(record: CheckoutRecord): Promise<void> {
    state = State.Opening;
    const result = await mount(record);
    if (ended()) return;
    if (!result.ok) return fail(result.error, record);
    if (result.answer.status === "open") updateRecord(record.checkout_id, { display: presentation });
    handleAnswer(result.answer);
  }

  function show(m: RouteMount): void {
    mountUrl = m.mount_url;
    const record = current();
    if (presentation === "same_tab") {
      if (record) updateRecord(record.checkout_id, { left_for: "same_tab", page_href: location.href });
      state = State.Mounted;
      env.navigate_(mountAddress(m.mount_url, "same_tab", m.token));
      return;
    }
    const address = mountAddress(m.mount_url, "new_tab", m.token);
    // The buyer may have closed the blank tab before the route answered.
    if (!tab || tab.closed) return close();
    channel?.detach_();
    channel = connect(tab, new URL(address).origin, handlers);
    try {
      tab.location.href = address;
    } catch {
      return close();
    }
    tabLoaded = true;
    state = State.Mounted;
    stopTabTimer();
    tabTimer = setInterval(() => {
      if (tab?.closed) {
        stopTabTimer();
        void onTabClosed();
      }
    }, TAB_WATCH_INTERVAL_MS);
    addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onFocus);
  }

  // The result without a channel.

  function onPageShow(event: PageTransitionEvent): void {
    // Back from a same-tab checkout, or a new tab that never became ready, restored
    // from the back/forward cache: the next press opens again.
    if (event.persisted && !ended()
      && ((state === State.Mounted && presentation === "same_tab") || (presentation === "new_tab" && !readyFired))) {
      closeTab();
      return close();
    }
    scheduleCheck();
  }

  function onFocus(event: Event): void {
    if (event.type !== "visibilitychange" || document.visibilityState === "visible") scheduleCheck();
  }

  function scheduleCheck(): void {
    if (state !== State.Mounted || presentation !== "new_tab" || checking) return;
    const wait = lastCheckAt + FOCUS_CHECK_INTERVAL_MS - Date.now();
    if (wait <= 0) void check();
    else trailing ??= setTimeout(() => {
      trailing = undefined;
      scheduleCheck();
    }, wait);
  }

  /** One `mount` check at a time; a caller during one waits for it. */
  function check(): Promise<void> {
    return checking ??= (async () => {
      const record = current();
      lastCheckAt = Date.now();
      const result = record?.mount_secret ? await mount(record) : undefined;
      if (!ended() && result?.ok && result.answer.status !== "open") handleAnswer(result.answer);
    })().finally(() => {
      checking = undefined;
    });
  }

  async function onTabClosed(): Promise<void> {
    // Without a channel the handle reads closed from the start (the page's opener policy
    // cut it), so the focus checks carry the result. With one, the buyer closed the tab,
    // or a payment page cut the handle: say so, and keep checking on focus so a payment
    // that completes later still fires `complete`. The next press reuses the session.
    if (!channel?.established_()) return;
    inFlight = false;
    await check();
    if (!ended()) emitClose();
  }

  // Messages from Checkout.

  const mine = (id: string) => id === sessionId && !ended();
  const handlers = {
    start_(id: string) {
      if (!mine(id)) return;
      readyFired = true;
      emit("ready", { checkoutSessionId: id, display: "new_tab" });
    },
    payment_(flight: boolean) {
      if (ended() || !sessionId) return;
      inFlight = flight;
      if (flight) emit("confirmed", { checkoutSessionId: sessionId });
    },
    complete_(checkout: CheckoutEvents["complete"]) {
      if (mine(checkout.checkoutSessionId)) finishComplete(checkout);
    },
    error_(messages: ProtocolMessage[], continueUrl?: string) {
      if (ended()) return;
      if (continueUrl && mountUrl && sameAddress(continueUrl, mountUrl)) void handOff(continueUrl);
      else emit("error", errorFromMessages(messages));
    },
    auth_: freshCredential,
    expired_(id: string, reason: string) {
      if (mine(id)) finishExpired(id, reason);
    },
    closeRequest_() {
      inFlight = false;
      if (!ended()) close();
    },
    blocked_(reason: string) {
      if (!ended()) emit("blocked", { reason, display: "new_tab" });
    },
    protocolError_(message: string) {
      if (!ended()) emit("error", checkoutError("protocol_error", message));
    },
    ready_: () => ({ locale, display: "new_tab" as const }),
  };

  async function freshCredential(): Promise<AuthAnswer> {
    const record = current();
    if (ended() || !record?.mount_secret) return ENDED;
    const result = await mount(record);
    if (!result.ok) {
      const e = result.error;
      return errorAnswer(PASS_THROUGH.includes(e.code) ? e.code : "internal_error", e.retryable, e.message);
    }
    const answer = result.answer;
    if (answer.status === "open") return { status: "success", credential: answer.mount.token };
    // Answer Checkout first: finishing closes the channel.
    setTimeout(() => handleAnswer(answer));
    return ENDED;
  }

  /** Checkout no longer speaks this protocol version: continue on the full page. */
  async function handOff(continueUrl: string): Promise<void> {
    const record = current();
    if (!env.isTopLevel_() || !record?.mount_secret) {
      return emit("error", checkoutError("protocol_error", "Checkout cannot continue in this page."));
    }
    const result = await mount(record);
    if (ended()) return;
    if (!result.ok) return emit("error", result.error);
    const answer = result.answer;
    if (answer.status !== "open") return handleAnswer(answer);
    updateRecord(record.checkout_id, { display: "same_tab", left_for: "same_tab", page_href: location.href });
    closeTab();
    stopTab();
    presentation = "same_tab";
    const address = new URL(continueUrl);
    address.searchParams.set("flint_display", "same_tab");
    address.hash = "";
    env.navigate_(`${address}#mount_token=${encodeURIComponent(answer.mount.token)}`);
  }

  function awaitClick(reason: string, display: Presentation): void {
    state = State.AwaitingClick;
    emitLater("blocked", { reason, display });
  }

  function continueInNewTab(): void {
    if (ended()) return;
    if (presentation === "new_tab" && tab && !tab.closed) return tab.focus();
    const opened = env.openTab_();
    if (!opened) return emitLater("blocked", { reason: "popup_blocked", display: "new_tab" });
    stopTab();
    tab = opened;
    tabLoaded = false;
    presentation = "new_tab";
    if (state === State.Opening) return; // The pending answer uses the tab.
    const record = current();
    void (record?.mount_secret ? remount(record) : openRoute());
  }

  const instance = {
    get checkoutSessionId() {
      return sessionId;
    },
    on<E extends CheckoutEventName>(event: E, listener: (payload: CheckoutEvents[E]) => void): () => void {
      if (destroyed || typeof listener !== "function") return () => {};
      let set = listeners.get(event);
      if (!set) listeners.set(event, (set = new Set()));
      const entry = listener as (payload: never) => void;
      set.add(entry);
      if (sticky.has(event)) {
        queueMicrotask(() => {
          if (set.has(entry)) listener(sticky.get(event) as CheckoutEvents[E]);
        });
      }
      return () => {
        set.delete(entry);
      };
    },
    close(): void {
      if (destroyed || closeSent || inFlight) return;
      channel?.sendClose_();
      closeTab();
      close();
    },
    destroy(): void {
      if (destroyed) return;
      if (!tabLoaded) closeTab();
      finish();
      destroyed = true;
      listeners.clear();
    },
    continueInNewTab,
    /**
     * True while a repeat press should get this instance back: until it ends, unless it
     * left by the same tab or its new tab closed after a channel. A tab whose handle the
     * page's opener policy cut never had a channel, so the press continues it.
     */
    isOpen_: () => !ended() && (state !== State.Mounted
      || (presentation === "new_tab" && !!tab && (!tab.closed || !channel?.established_()))),
    reuse_(): void {
      // Focuses a live tab, or opens a new one with a fresh token.
      if (state === State.AwaitingClick || state === State.Mounted) continueInNewTab();
    },
    /** A repeat press found this checkout's tab gone: report it closed so a fresh one opens. */
    discard_(): void {
      if (!ended()) close();
    },
    start_(requested: Display): void {
      const display = requested === "overlay" ? "auto" : requested; // The overlay ships in 1B.
      addEventListener("pageshow", onPageShow);
      if (display !== "same_tab") {
        tab = env.openTab_() ?? undefined;
        if (tab) {
          presentation = "new_tab";
          return void openRoute();
        }
      }
      // Inside a frame the library never navigates: the mount route refuses frames.
      if (!env.isTopLevel_()) {
        return display === "same_tab" ? awaitClick("frame_blocked", "same_tab") : awaitClick("popup_blocked", "new_tab");
      }
      if (display === "new_tab") return awaitClick("popup_blocked", "new_tab");
      if (display === "auto") emitLater("blocked", { reason: "popup_blocked", display: "new_tab" });
      presentation = "same_tab";
      void openRoute();
    },
    async resume_(record: CheckoutRecord): Promise<void> {
      sessionId = record.checkout_session_id ?? null;
      presentation = record.display === "new_tab" ? "new_tab" : "same_tab";
      const result = await mount(record);
      if (result.ok || result.error.code !== "endpoint_unreachable") restoreAddress(record);
      if (ended()) return;
      if (!result.ok) return fail(result.error, record);
      if (result.answer.status !== "open") return handleAnswer(result.answer);
      // Still open. A return from a payment step reopens the overlay once it ships (1B);
      // until then, and for a buyer who came back from a same-tab checkout on purpose, it closed.
      updateRecord(record.checkout_id, { left_for: undefined, page_href: undefined });
      close();
    },
  };
  return instance;
}

/** Removes `checkout_session_id` and restores the page's own query and fragment. */
function restoreAddress(record: CheckoutRecord): void {
  try {
    const url = new URL(location.href);
    url.searchParams.delete("checkout_session_id");
    const page = record.page_href ? new URL(record.page_href) : undefined;
    if (page?.origin === url.origin && page.pathname === url.pathname) {
      url.search = page.search;
      url.hash = page.hash;
    }
    history.replaceState(history.state, "", url);
  } catch {
    // The address stays as it was.
  }
}

// Options.

function normalizeTarget(options: unknown, caller: string): RouteTarget {
  if (typeof window === "undefined" || typeof document === "undefined") {
    throw flintError("invalid_options", `${caller} runs in a browser.`);
  }
  const o = (options ?? {}) as Record<string, unknown>;
  const headers = o.headers;
  if (typeof o.endpoint !== "string" || !o.endpoint.trim()) throw flintError("invalid_options", "endpoint is required.");
  if (headers !== undefined && typeof headers !== "function"
    && (!headers || typeof headers !== "object" || Object.values(headers).some((v) => typeof v !== "string"))) {
    throw flintError("invalid_options", "headers must be strings, or a function that returns them.");
  }
  if (looksLikeServerCredential(o.endpoint) || (typeof headers === "object" && containsServerCredential(headers, 4))) {
    throw flintError("secret_key_in_browser", "Keep server credentials on your server.");
  }
  if (o.credentials !== undefined && !["same-origin", "include", "omit"].includes(o.credentials as string)) {
    throw flintError("invalid_options", "credentials is not valid.");
  }
  let endpoint: string;
  try {
    endpoint = new URL(o.endpoint, location.href).href;
  } catch {
    throw flintError("invalid_options", "endpoint is not a valid address.");
  }
  return { endpoint, headers: headers as HeadersOption | undefined, credentials: (o.credentials as CredentialsOption) ?? "same-origin" };
}

const defaultLocale = () => navigator.language || "en";

/** Opens a checkout. Call it inside the buyer's click so a new tab can open. */
export function openCheckout(options: OpenCheckoutOptions): Checkout {
  const target = normalizeTarget(options, "openCheckout");
  const display = options.display ?? "auto";
  const { body, locale } = options;
  if (!["auto", "overlay", "new_tab", "same_tab"].includes(display)) throw flintError("invalid_options", "display is not valid.");
  if (locale !== undefined && (typeof locale !== "string" || !locale)) throw flintError("invalid_options", "locale is not valid.");
  if (containsServerCredential(body)) throw flintError("secret_key_in_browser", "Keep server credentials on your server.");
  let key: string;
  try {
    key = recordKey(target.endpoint, body);
  } catch {
    throw flintError("invalid_options", "body must be JSON.");
  }

  const existing = registry.get(key);
  if (existing?.isOpen_()) {
    existing.reuse_();
    return existing;
  }
  existing?.discard_();
  const instance = createCheckout(target, key, body, locale ?? defaultLocale());
  registry.set(key, instance);
  instance.start_(display);
  return instance;
}

/**
 * Picks up a checkout this tab opened, when the page's address carries its
 * `checkout_session_id`. Returns `null` when this tab holds no such checkout.
 */
export function resumeCheckout(options: ResumeCheckoutOptions): Checkout | null {
  const target = normalizeTarget(options, "resumeCheckout");
  const id = new URL(location.href).searchParams.get("checkout_session_id");
  const record = id ? findBySession(id) : undefined;
  if (!record?.mount_secret) return null;
  const existing = registry.get(record.key);
  if (existing?.isOpen_() && existing.checkoutSessionId === id) return existing;
  existing?.discard_();
  const instance = createCheckout(target, record.key, undefined, defaultLocale());
  registry.set(record.key, instance);
  void instance.resume_(record);
  return instance;
}

/** Test hook: forget every instance. */
export function resetRegistryForTests(): void {
  for (const instance of registry.values()) instance.destroy();
  registry.clear();
}
