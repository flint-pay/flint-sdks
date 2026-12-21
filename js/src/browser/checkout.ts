// One checkout opened from the page: the route call, the presentation, the channel
// to Checkout, the checks that learn the result without it, and the events.
// Written as closures, and internal names end in `_`, to keep the bundle small.
import type { CheckoutErrorCode, CompletionOutcome, Json, RouteAnswer, RouteMount, RouteMountRequest } from "../contract.js";
import { containsServerCredential, looksLikeServerCredential } from "./guard.js";
import { FRAME_READY_TIMEOUT_MS, openShell, type Shell } from "./overlay.js";
import { connect, errorAnswer, type AuthAnswer, type Channel, type ProtocolMessage } from "./protocol.js";
import { callRoute, checkoutError, type CheckoutError, type CredentialsOption, type HeadersOption, type RouteTarget } from "./route.js";
import {
  findByKey,
  findBySession,
  newCheckoutId,
  putRecord,
  recordKey,
  recordsPersist,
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

/** @internal Browser hooks used by tests. */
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

/**
 * @internal
 * Whether `auto` overlays a top-level page. Off until the frame route is enabled in
 * production (EMBEDDED_CHECKOUT_FRAME_ENABLED): without a `frame_url` the overlay
 * reaches a new tab only after the route answers, past the click, where browsers may
 * block it. Until then `auto` opens the new tab inside the click and the overlay is
 * used only for an explicit `display: "overlay"`.
 */
export const AUTO_PREFERS_OVERLAY = false;
/** @internal */
export const FOCUS_CHECK_INTERVAL_MS = 5000;
const TAB_WATCH_INTERVAL_MS = 500;
/** @internal How long a new tab may load before a repeat press, finding it still not ready, closes it and starts again. */
export const UNREADY_TAB_GRACE_MS = 10_000;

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

function withDisplay(address: string, display: Presentation): URL {
  const url = new URL(address);
  url.searchParams.set("flint_protocol", "1");
  url.searchParams.set("flint_display", display);
  url.hash = "";
  return url;
}

const mountAddress = (mountUrl: string, display: "new_tab" | "same_tab", token: string) =>
  `${withDisplay(mountUrl, display)}#mount_token=${encodeURIComponent(token)}`;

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
  let presentation: Presentation | undefined;
  let shell: Shell | undefined;
  let frameTimer: ReturnType<typeof setTimeout> | undefined;
  /** The overlay already said `frame_blocked` and shows the shell's button. */
  let frameBlockedSent = false;
  /** The open answer's token, until the frame's first `ec.ready` takes it. */
  let frameToken: string | undefined;
  let tab: Window | undefined;
  let tabLoaded = false;
  /** When the tab was sent to the mount address. */
  let tabSentAt = 0;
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
    clearTimeout(frameTimer);
    clearTimeout(trailing);
    trailing = undefined;
    channel?.detach_();
    channel = undefined;
    removeEventListener("focus", onFocus);
    document.removeEventListener("visibilitychange", onFocus);
  }
  function dropShell(): void {
    clearTimeout(frameTimer);
    shell?.remove_();
    shell = undefined;
  }
  /**
   * Ends the checkout. An overlay Checkout has drawn in stays up, with its channel, so
   * the buyer reads the receipt or the ended state and closes it.
   */
  function finish(keepShell?: boolean): void {
    state = State.Done;
    if (keepShell) {
      clearTimeout(frameTimer);
      shell?.busy_(false);
    } else {
      stopTab();
      dropShell();
    }
    removeEventListener("pageshow", onPageShow);
    if (registry.get(key) === instance) registry.delete(key);
  }
  const keepOverlay = () => presentation === "overlay" && !!channel?.established_();
  function unlock(): void {
    inFlight = false;
    shell?.busy_(false);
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
    finish(keepOverlay());
    emit("complete", checkout);
  }
  function finishExpired(checkoutSessionId: string, reason: string): void {
    if (ended()) return;
    inFlight = false;
    const record = current();
    if (record) removeRecord(record.checkout_id);
    finish(keepOverlay());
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

  function setPresentation(p: Presentation): void {
    presentation = p;
    const record = current();
    if (record) updateRecord(record.checkout_id, { display: p });
  }

  function show(m: RouteMount): void {
    mountUrl = m.mount_url;
    if (presentation === "overlay") {
      // Even after the fallback appears, load the frame. Its ec.start reveals it
      // unless the buyer has already continued in another presentation.
      if (m.frame_url) return showFrame(m.frame_url, m.token);
      // The route answered after the shell's button showed (FRAME_READY_TIMEOUT_MS):
      // `blocked` went out then, and the buyer's click on that button goes on.
      if (frameBlockedSent) return awaitClick();
      // Checkout serves no frame here. Go on to a new tab while the click may still
      // allow one, then the same tab; in a frame, the shell's button.
      emit("blocked", { reason: "frame_blocked", display: "overlay" });
      tab = env.openTab_() ?? undefined;
      if (!tab && !env.isTopLevel_()) return awaitClick();
      dropShell();
      setPresentation(tab ? "new_tab" : "same_tab");
    }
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
    tabSentAt = Date.now();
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

  /**
   * The shell, opened at the press (or on the way back from a payment step). Its
   * FRAME_READY_TIMEOUT_MS run from then, not from the route's answer: the buyer has
   * been looking at it since, so a slow route and a refused frame together still get
   * the button at FRAME_READY_TIMEOUT_MS. A frame that says `ec.start` later hides it.
   */
  function openOverlay(): Shell {
    if (shell) return shell;
    shell = openShell(() => instance.close(), continueFromShell);
    frameTimer = setTimeout(() => {
      if (state !== State.AwaitingClick && !channel?.established_()) blockedHere("frame_blocked");
    }, FRAME_READY_TIMEOUT_MS);
    return shell;
  }

  function showFrame(frameUrl: string, token: string): void {
    const src = withDisplay(frameUrl, "overlay");
    frameToken = token;
    state = State.Mounted;
    channel?.detach_();
    channel = connect(openOverlay().frame_(String(src)), src.origin, handlers);
  }

  /** The overlay cannot go on: say so, and offer the next presentation behind a click. */
  function blockedHere(reason: string): void {
    if (reason === "frame_blocked") frameBlockedSent = true;
    emit("blocked", { reason, display: "overlay" });
    shell?.fallback_();
  }

  // The result without a channel.

  function onPageShow(event: PageTransitionEvent): void {
    // Back from a payment step with the browser's Back button, restored as it left: the
    // overlay is still here, so a later visit with the session's ID is not that return.
    if (event.persisted && presentation === "overlay") {
      const record = current();
      if (record?.left_for) updateRecord(record.checkout_id, { left_for: undefined, page_href: undefined });
    }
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
      clearTimeout(frameTimer);
      shell?.started_();
      emit("ready", { checkoutSessionId: id, display: presentation === "overlay" ? "overlay" : "new_tab" });
    },
    payment_(flight: boolean) {
      if (ended() || !sessionId) return;
      inFlight = flight;
      shell?.busy_(flight);
      if (flight) emit("confirmed", { checkoutSessionId: sessionId });
    },
    complete_(checkout: CheckoutEvents["complete"], redirectUrl?: string) {
      if (!mine(checkout.checkoutSessionId)) return;
      finishComplete(checkout);
      // An overlay follows the session's success address, which is on the page's origin.
      try {
        if (presentation === "overlay" && redirectUrl && new URL(redirectUrl).origin === location.origin) {
          env.navigate_(redirectUrl);
        }
      } catch {
        // Not an address: the overlay stays on the receipt.
      }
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
      if (!closeSent) close();
    },
    navigate_(url: string) {
      // A frame can't leave for a payment page itself: the top window goes, and the
      // buyer comes back to this page with the session's ID, where resumeCheckout
      // reopens the overlay. A new tab navigates itself.
      if (ended() || presentation !== "overlay" || !channel?.established_()) return "refused";
      const record = current();
      if (!record?.mount_secret) return "refused";
      updateRecord(record.checkout_id, { left_for: "payment_step", page_href: location.href });
      // Without storage the buyer would come back to a page that can't reopen the
      // checkout: stay, and Checkout offers another way to pay.
      if (!recordsPersist()) {
        updateRecord(record.checkout_id, { left_for: undefined, page_href: undefined });
        return "unsupported";
      }
      // Answer Checkout first: the page is leaving.
      setTimeout(() => env.navigate_(url));
      return "going";
    },
    blocked_(reason: string) {
      if (ended()) return;
      if (presentation === "overlay") blockedHere(reason);
      else emit("blocked", { reason, display: "new_tab" });
    },
    protocolError_(message: string) {
      // The channel is gone, and with it any word that a payment ended: unlock closing,
      // and offer a new tab instead of a frame that can no longer talk to the page.
      unlock();
      if (ended()) return;
      emit("error", checkoutError("protocol_error", message));
      shell?.fallback_();
    },
    async ready_() {
      // A new document. Checkout reports a payment only when its state changes, so a
      // reloaded frame that is idle never says so.
      unlock();
      const base = { status: "success" as const, locale, display: presentation === "overlay" ? "overlay" as const : "new_tab" as const };
      if (presentation !== "overlay") return base;
      // A frame gets the open answer's token once; a reloaded frame gets a fresh one.
      const token = frameToken;
      frameToken = undefined;
      const answer = token ? { status: "success" as const, credential: token } : await freshCredential();
      return answer.status === "success" ? { ...base, credential: answer.credential } : answer;
    },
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
    dropShell();
    presentation = "same_tab";
    const address = new URL(continueUrl);
    address.searchParams.set("flint_display", "same_tab");
    address.hash = "";
    env.navigate_(`${address}#mount_token=${encodeURIComponent(answer.mount.token)}`);
  }

  /** Waits for a fresh click on the shell's button, or the merchant's `continueInNewTab`. */
  function awaitClick(reason?: string, display?: Presentation): void {
    state = State.AwaitingClick;
    if (reason) emitLater("blocked", { reason, display: display as Presentation });
    openOverlay().fallback_();
  }

  /** Leaves the overlay, or a blocked start, for a new tab or the same tab. */
  function switchTo(p: "new_tab" | "same_tab"): void {
    stopTab();
    dropShell();
    presentation = p;
    if (state === State.Opening) return; // The pending answer uses it.
    const record = current();
    void (record?.mount_secret ? remount(record) : openRoute());
  }

  function continueInNewTab(): boolean {
    if (ended()) return true;
    if (presentation === "new_tab" && tab && !tab.closed) {
      tab.focus();
      return true;
    }
    const opened = env.openTab_();
    if (!opened) {
      emitLater("blocked", { reason: "popup_blocked", display: "new_tab" });
      return false;
    }
    tab = opened;
    tabLoaded = false;
    switchTo("new_tab");
    return true;
  }

  /** The shell's button. Where no tab opens even from a click, a top-level page goes on in this one. */
  function continueFromShell(): void {
    if (!continueInNewTab() && env.isTopLevel_()) switchTo("same_tab");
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
    continueInNewTab(): void {
      continueInNewTab();
    },
    /**
     * True while a repeat press should get this instance back: until it ends, unless it
     * left by the same tab, its new tab closed after a channel, or its new tab never
     * became ready within UNREADY_TAB_GRACE_MS. A tab whose handle the page's opener
     * policy cut never had a channel, so the press continues it. A tab still open that
     * never said `ec.start` after that long may be a document that can't go on (one
     * reloaded while it redeemed its token shows "go back"): the press closes it and
     * starts again rather than focusing it. Before then it is only loading, and is focused.
     */
    isOpen_: () => !ended() && (state !== State.Mounted || presentation === "overlay"
      || (presentation === "new_tab" && !!tab && (tab.closed
        ? !channel?.established_()
        : readyFired || Date.now() - tabSentAt < UNREADY_TAB_GRACE_MS))),
    reuse_(): void {
      // Focuses a live tab, or opens a new one with a fresh token. A live overlay holds
      // the page already.
      if (state === State.AwaitingClick || (state === State.Mounted && presentation !== "overlay")) continueInNewTab();
    },
    /** A repeat press found this checkout's tab gone or stuck: close it and report it closed, once, so a fresh one opens. */
    discard_(): void {
      if (ended()) return;
      closeTab();
      close();
    },
    start_(display: Display): void {
      addEventListener("pageshow", onPageShow);
      const top = env.isTopLevel_();
      // `auto` overlays a top-level page once AUTO_PREFERS_OVERLAY is on. A page inside a
      // frame goes to a new tab: the frame route lets only the page's own origin frame Checkout.
      if (display === "overlay" || (display === "auto" && AUTO_PREFERS_OVERLAY && top)) {
        presentation = "overlay";
        openOverlay();
        return void openRoute();
      }
      if (display !== "same_tab") {
        tab = env.openTab_() ?? undefined;
        if (tab) {
          presentation = "new_tab";
          return void openRoute();
        }
      }
      // Inside a frame the library never navigates: the mount route refuses frames.
      if (!top) {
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
      // Still open. A return from a payment step reopens the overlay; a buyer who came
      // back from a same-tab checkout did so on purpose, so it closed.
      updateRecord(record.checkout_id, { left_for: undefined, page_href: undefined });
      if (record.left_for === "payment_step" && result.answer.mount.frame_url) {
        addEventListener("pageshow", onPageShow);
        setPresentation("overlay");
        return handleAnswer(result.answer);
      }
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

/** @internal Test hook to forget every instance. */
export function resetRegistryForTests(): void {
  for (const instance of registry.values()) instance.destroy();
  registry.clear();
}
