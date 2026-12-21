// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ERROR_CODES, type CheckoutErrorCode, type RouteMountRequest, type RouteOpenRequest } from "../contract.js";
import {
  CHECKOUT_ORIGIN,
  FRAME_URL,
  FakeCheckout,
  FakeTab,
  MOUNT_URL,
  completeAnswer,
  endedAnswer,
  fakeRoute,
  frameAnswer,
  mountAnswer,
  openAnswer,
  settle,
  windowMessage,
  type FakeRoute,
} from "../testing/fakes.js";
import { LIBRARY_VERSION } from "../version.js";
import { FOCUS_CHECK_INTERVAL_MS, UNREADY_TAB_GRACE_MS, env, openCheckout, resetRegistryForTests, resumeCheckout, type Checkout, type CheckoutEvents } from "./checkout.js";
import { FRAME_READY_TIMEOUT_MS } from "./overlay.js";
import { STORAGE_KEY, readRecords, resetStorageForTests } from "./storage.js";

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const ENDPOINT = "https://shop.example/api/checkout";

let route: FakeRoute;
let tab: FakeTab;
let navigate: ReturnType<typeof vi.fn<(url: string) => void>>;
let checkouts: FakeCheckout[] = [];

function record(checkout: Checkout) {
  const seen: { event: keyof CheckoutEvents; payload: unknown }[] = [];
  for (const event of ["ready", "confirmed", "complete", "error", "close", "expired", "blocked"] as const) {
    checkout.on(event, (payload) => seen.push({ event, payload }));
  }
  return seen;
}

function fakeCheckout(t = tab): FakeCheckout {
  const checkout = new FakeCheckout(t);
  checkouts.push(checkout);
  return checkout;
}

beforeEach(() => {
  sessionStorage.clear();
  resetStorageForTests();
  history.replaceState(null, "", "/cart");
  route = fakeRoute();
  tab = new FakeTab();
  navigate = vi.fn<(url: string) => void>();
  vi.spyOn(env, "navigate_").mockImplementation(navigate);
  vi.spyOn(env, "isTopLevel_").mockReturnValue(true);
  vi.spyOn(env, "openTab_").mockImplementation(() => tab as unknown as Window);
});

afterEach(() => {
  resetRegistryForTests();
  for (const checkout of checkouts) checkout.close();
  checkouts = [];
  vi.useRealTimers();
});

describe("openCheckout in a new tab", () => {
  it("opens a blank tab inside the click, then sends it to the mount address", async () => {
    route.reply(() => openAnswer());
    const checkout = openCheckout({ endpoint: ENDPOINT, body: { cartId: "c_1" } });
    expect(env.openTab_).toHaveBeenCalledTimes(1);
    expect(tab.location.href).toBe("about:blank");
    await settle();
    const open = route.requests[0] as RouteOpenRequest;
    expect(open).toMatchObject({ contract: 1, action: "open", page_url: "https://shop.example/cart", body: { cartId: "c_1" } });
    expect(open.checkout_id).toMatch(/^[A-Za-z0-9_-]{22}$/);
    expect(open.checkout_session_id).toBeUndefined();
    expect(tab.location.href).toMatch(
      new RegExp(`^${escapeRegExp(MOUNT_URL)}\\?flint_protocol=1&flint_display=new_tab#mount_token=ckmt_v1\\.t\\d+$`),
    );
    expect(checkout.checkoutSessionId).toBe("cs_1");
    expect(navigate).not.toHaveBeenCalled();
    const stored = readRecords()[0];
    expect(stored).toMatchObject({ checkout_id: open.checkout_id, checkout_session_id: "cs_1", mount_secret: "ckms_v1.secret", display: "new_tab" });
  });

  it("runs the handshake and fires every event Checkout reports", async () => {
    route.reply(() => openAnswer());
    const checkout = openCheckout({ endpoint: ENDPOINT, locale: "fr-CA" });
    const seen = record(checkout);
    await settle();
    const c = fakeCheckout();
    const answer = await c.handshake();
    expect(answer).toEqual({
      status: "success",
      protocol: 1,
      locale: "fr-CA",
      display: "new_tab",
      library: { name: "@flintpay/js", version: LIBRARY_VERSION },
    });
    c.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    c.notify("flint.payment.change", { checkout_session_id: "cs_1", state: "in_flight" });
    await settle();
    checkout.close(); // Locked while a payment is in flight.
    expect(tab.closed).toBe(false);
    c.notify("flint.payment.change", { checkout_session_id: "cs_1", state: "idle" });
    c.notify("flint.blocked", { reason: "wallet_unavailable", suggested_display: "new_tab" });
    c.notify("ec.error", { error: { status: "error", messages: [{ type: "error", code: "merchant_not_ready", content: "Not ready", severity: "unrecoverable" }] } });
    c.notify("ec.complete", { checkout: { checkout_session_id: "cs_1", order_id: "ord_1", completion_outcome: "processing" } });
    await settle();
    expect(seen).toEqual([
      { event: "ready", payload: { checkoutSessionId: "cs_1", display: "new_tab" } },
      { event: "confirmed", payload: { checkoutSessionId: "cs_1" } },
      { event: "blocked", payload: { reason: "wallet_unavailable", display: "new_tab" } },
      { event: "error", payload: { code: "merchant_not_ready", message: "Not ready", retryable: false } },
      { event: "complete", payload: { checkoutSessionId: "cs_1", orderId: "ord_1", outcome: "processing" } },
    ]);
    expect(readRecords()).toEqual([]);
    checkout.close();
    expect(seen.at(-1)).toEqual({ event: "close", payload: { checkoutSessionId: "cs_1", completed: true } });
    expect(tab.closed).toBe(true);
  });

  it("fires expired and close from Checkout", async () => {
    route.reply(() => openAnswer());
    const first = openCheckout({ endpoint: ENDPOINT, body: 1 });
    const seen = record(first);
    await settle();
    const c = fakeCheckout();
    await c.handshake();
    c.notify("flint.expired", { checkout_session_id: "cs_1", reason: "closed" });
    await settle();
    expect(seen).toEqual([{ event: "expired", payload: { checkoutSessionId: "cs_1", reason: "closed" } }]);

    tab = new FakeTab();
    const second = openCheckout({ endpoint: ENDPOINT, body: 2 });
    const seen2 = record(second);
    await settle();
    const c2 = fakeCheckout();
    await c2.handshake();
    c2.notify("flint.close_request", { checkout_session_id: "cs_1" });
    await settle();
    expect(seen2).toEqual([{ event: "close", payload: { checkoutSessionId: "cs_1", completed: false } }]);
  });

  it("ignores messages from another window or another origin, and never posts to *", async () => {
    route.reply(() => openAnswer());
    openCheckout({ endpoint: ENDPOINT });
    await settle();
    windowMessage({ jsonrpc: "2.0", id: 1, method: "ec.ready", params: {} }, new FakeTab());
    windowMessage({ jsonrpc: "2.0", id: 1, method: "ec.ready", params: {} }, tab, "https://evil.example");
    windowMessage({ jsonrpc: "2.0", id: 1, method: "ec.ready", params: {} }, window);
    expect(tab.postMessage).not.toHaveBeenCalled();
    await fakeCheckout().handshake();
    for (const call of tab.postMessage.mock.calls) expect(call[1]).toBe(CHECKOUT_ORIGIN);
  });

  it("ignores Checkout messages for another session", async () => {
    route.reply(() => openAnswer());
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    const c = fakeCheckout();
    await c.handshake();
    c.notify("ec.complete", { checkout: { checkout_session_id: "cs_other", order_id: "ord_1", completion_outcome: "paid" } });
    await settle();
    expect(seen).toEqual([]);
  });

  it("answers a reloaded document with a new port and fails after three repeats", async () => {
    route.reply(() => openAnswer());
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    await fakeCheckout().handshake();
    await fakeCheckout().handshake();
    await fakeCheckout().handshake();
    expect(seen).toEqual([]);
    await expect(fakeCheckout().handshake()).rejects.toThrow("did not answer");
    await settle();
    expect(seen).toEqual([{ event: "error", payload: { code: "protocol_error", message: "Checkout restarted too many times.", retryable: false } }]);
  });

  it("counts only restarts that never rendered: a reload after Checkout started begins the count again", async () => {
    route.reply(() => openAnswer());
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    for (let round = 0; round < 3; round++) {
      // Two restarts that never render, then one that does: six reloads in all, never three in a row unrendered.
      await fakeCheckout().handshake();
      await fakeCheckout().handshake();
      const rendered = fakeCheckout();
      await rendered.handshake();
      rendered.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
      await settle();
    }
    expect(seen.filter(({ event }) => event === "error")).toEqual([]);
    await fakeCheckout().handshake();
    await fakeCheckout().handshake();
    await fakeCheckout().handshake();
    await expect(fakeCheckout().handshake()).rejects.toThrow("did not answer");
    await settle();
    expect(seen.at(-1)).toEqual({ event: "error", payload: { code: "protocol_error", message: "Checkout restarted too many times.", retryable: false } });
  });

  it("answers unknown methods with a JSON-RPC error and refuses navigation requests from a new tab", async () => {
    route.reply(() => openAnswer());
    openCheckout({ endpoint: ENDPOINT });
    await settle();
    const c = fakeCheckout();
    await c.handshake();
    expect(await c.request("flint.unknown", {})).toEqual({ error: { code: -32601, message: "Method not found" } });
    expect(await c.request("flint.navigate_request", { url: `${CHECKOUT_ORIGIN}/checkout/step/x` })).toMatchObject({
      status: "error",
      messages: [{ code: "window_open_rejected_error" }],
    });
  });

  it("gives Checkout a fresh mount token on ec.auth, and an error once the checkout finished", async () => {
    route.reply((request) => (request.action === "open" ? openAnswer() : mountAnswer()));
    const checkout = openCheckout({ endpoint: ENDPOINT });
    await settle();
    const c = fakeCheckout();
    await c.handshake();
    const auth = (await c.request("ec.auth", { type: "flint_mount_token" })) as { status: string; credential: string };
    expect(auth.status).toBe("success");
    expect(auth.credential).toMatch(/^ckmt_v1\./);
    expect(route.requests[1]).toEqual({
      contract: 1,
      action: "mount",
      checkout_session_id: "cs_1",
      mount_secret: "ckms_v1.secret",
      page_url: "https://shop.example/cart",
    });
    route.reply(() => completeAnswer());
    const seen = record(checkout);
    expect(await c.request("ec.auth", { type: "flint_mount_token" })).toMatchObject({
      status: "error",
      messages: [{ code: "invalid_state_error" }],
    });
    await settle();
    expect(seen.map((s) => s.event)).toEqual(["complete"]);
  });

  it("closes the blank tab when the route fails", async () => {
    route.reply(() => ({ status: 401, body: { error: { code: "unauthorized", message: "Sign in", retryable: false } } }));
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    expect(tab.closed).toBe(true);
    expect(seen).toEqual([{ event: "error", payload: { code: "unauthorized", message: "Sign in", retryable: false } }]);
  });

  it("reports close when the buyer closed the blank tab before the route answered", async () => {
    route.reply(() => openAnswer());
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    tab.close();
    await settle();
    expect(seen).toEqual([{ event: "close", payload: { checkoutSessionId: "cs_1", completed: false } }]);
  });
});

describe("learning the result without a channel", () => {
  it("checks the route on focus, at most once every five seconds, until complete", async () => {
    vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout", "setInterval", "clearInterval"] });
    route.reply((request) => (request.action === "open" ? openAnswer() : mountAnswer()));
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await vi.advanceTimersByTimeAsync(0);
    window.dispatchEvent(new Event("focus"));
    await vi.advanceTimersByTimeAsync(0);
    expect(route.requests.map((r) => r.action)).toEqual(["open", "mount"]);
    window.dispatchEvent(new Event("focus"));
    window.dispatchEvent(new Event("focus"));
    await vi.advanceTimersByTimeAsync(1000);
    expect(route.requests).toHaveLength(2);
    route.reply(() => completeAnswer("placed_on_account"));
    await vi.advanceTimersByTimeAsync(4100); // The trailing check runs.
    expect(route.requests).toHaveLength(3);
    expect(seen).toEqual([{ event: "complete", payload: { checkoutSessionId: "cs_1", orderId: "ord_1", outcome: "placed_on_account" } }]);
    window.dispatchEvent(new Event("focus"));
    await vi.advanceTimersByTimeAsync(10_000);
    expect(route.requests).toHaveLength(3);
  });

  it("fires close after one check when the buyer closes a tab that had a channel", async () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
    route.reply((request) => (request.action === "open" ? openAnswer() : mountAnswer()));
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    await fakeCheckout().handshake();
    tab.close();
    await vi.advanceTimersByTimeAsync(600);
    await settle();
    expect(route.requests.map((r) => r.action)).toEqual(["open", "mount"]);
    expect(seen).toEqual([{ event: "close", payload: { checkoutSessionId: "cs_1", completed: false } }]);
  });

  it("fires complete, not close, when the closed tab's checkout finished", async () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
    route.reply((request) => (request.action === "open" ? openAnswer() : completeAnswer()));
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    await fakeCheckout().handshake();
    tab.close();
    await vi.advanceTimersByTimeAsync(600);
    await settle();
    expect(seen.map((s) => s.event)).toEqual(["complete"]);
  });

  it("treats a handle cut by the opener policy as no channel, not as a close", async () => {
    vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout", "setInterval", "clearInterval"] });
    route.reply((request) => (request.action === "open" ? openAnswer() : mountAnswer()));
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await vi.advanceTimersByTimeAsync(0);
    tab.closed = true; // Cross-Origin-Opener-Policy: same-origin on the page cuts the handle.
    await vi.advanceTimersByTimeAsync(2000);
    expect(seen).toEqual([]);
    route.reply(() => completeAnswer());
    document.dispatchEvent(new Event("visibilitychange"));
    await vi.advanceTimersByTimeAsync(0);
    expect(seen.map((s) => s.event)).toEqual(["complete"]);
  });

  it("reports close when the handle reads closed mid-payment, then still fires complete on focus", async () => {
    vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout", "setInterval", "clearInterval"] });
    route.reply((request) => (request.action === "open" ? openAnswer() : mountAnswer()));
    const checkout = openCheckout({ endpoint: ENDPOINT });
    const seen = record(checkout);
    await vi.advanceTimersByTimeAsync(0);
    const c = fakeCheckout();
    await c.handshake();
    c.notify("flint.payment.change", { checkout_session_id: "cs_1", state: "in_flight" });
    await vi.advanceTimersByTimeAsync(0);
    tab.closed = true; // A bank page with Cross-Origin-Opener-Policy cut the handle.
    await vi.advanceTimersByTimeAsync(600);
    expect(route.requests.map((r) => r.action)).toEqual(["open", "mount"]);
    expect(seen.map((s) => s.event)).toEqual(["confirmed", "close"]);
    checkout.close(); // No longer locked, and close fires only once.
    expect(seen.filter((s) => s.event === "close")).toHaveLength(1);

    route.reply(() => completeAnswer());
    await vi.advanceTimersByTimeAsync(FOCUS_CHECK_INTERVAL_MS);
    window.dispatchEvent(new Event("focus"));
    await vi.advanceTimersByTimeAsync(0);
    expect(seen.map((s) => s.event)).toEqual(["confirmed", "close", "complete"]);
  });

  it("runs one mount when a focus check and a closed tab coincide", async () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
    let release: () => void = () => {};
    route.reply((request) => (request.action === "open"
      ? openAnswer()
      : new Promise((resolve) => {
        release = () => resolve(completeAnswer());
      })));
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    await fakeCheckout().handshake();
    window.dispatchEvent(new Event("focus"));
    await settle();
    tab.close();
    await vi.advanceTimersByTimeAsync(600);
    release();
    await settle();
    expect(route.requests.map((r) => r.action)).toEqual(["open", "mount"]);
    expect(seen.map((s) => s.event)).toEqual(["complete"]);
  });
});

describe("repeat presses and tab storage", () => {
  it("returns the open instance for the same endpoint and body, and focuses its tab", async () => {
    route.reply(() => openAnswer());
    const first = openCheckout({ endpoint: ENDPOINT, body: { a: 1, b: [1, 2] } });
    await settle();
    const c = fakeCheckout();
    await c.handshake();
    c.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    await settle();
    const again = openCheckout({ endpoint: ENDPOINT, body: { b: [1, 2], a: 1 } });
    expect(again).toBe(first);
    expect(tab.focus).toHaveBeenCalled();
    expect(route.requests).toHaveLength(1);
    expect(openCheckout({ endpoint: ENDPOINT, body: { a: 2 } })).not.toBe(first);
  });

  it("focuses a tab that is still loading: a press within the grace period keeps it", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    route.reply(() => openAnswer());
    const first = openCheckout({ endpoint: ENDPOINT });
    const seen = record(first);
    await settle();
    vi.advanceTimersByTime(UNREADY_TAB_GRACE_MS - 1000);
    const loading = tab;
    expect(openCheckout({ endpoint: ENDPOINT })).toBe(first);
    expect(loading.focus).toHaveBeenCalled();
    expect(loading.closed).toBe(false);
    expect(seen).toEqual([]);
    expect(route.requests).toHaveLength(1);
  });

  it("closes a tab that never became ready and starts again on a repeat press, firing close once", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    route.reply(() => openAnswer());
    const first = openCheckout({ endpoint: ENDPOINT });
    const seen = record(first);
    await settle();
    // The tab was reloaded while it redeemed its token: it shows "go back" and never says ec.start.
    await fakeCheckout().handshake();
    vi.advanceTimersByTime(UNREADY_TAB_GRACE_MS);
    const stuck = tab;
    tab = new FakeTab();
    const second = openCheckout({ endpoint: ENDPOINT });
    const seenSecond = record(second);
    expect(second).not.toBe(first);
    expect(stuck.closed).toBe(true);
    expect(stuck.focus).not.toHaveBeenCalled();
    await settle();
    expect(seen).toEqual([{ event: "close", payload: { checkoutSessionId: "cs_1", completed: false } }]);
    // The same checkout continues in the new tab.
    const [open1, open2] = route.requests as RouteOpenRequest[];
    expect(open2).toMatchObject({ checkout_id: open1?.checkout_id, checkout_session_id: "cs_1", mount_secret: "ckms_v1.secret" });
    expect(tab.location.href).toContain("flint_display=new_tab#mount_token=");
    const c = fakeCheckout();
    await c.handshake();
    c.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    await settle();
    expect(seenSecond).toEqual([{ event: "ready", payload: { checkoutSessionId: "cs_1", display: "new_tab" } }]);
    // A third press focuses the working tab; the first instance never speaks again.
    expect(openCheckout({ endpoint: ENDPOINT })).toBe(second);
    expect(tab.focus).toHaveBeenCalled();
    expect(seen.filter((s) => s.event === "close")).toHaveLength(1);
  });

  it("fires close once when the buyer closed the tab and the next press finds it gone", async () => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] });
    route.reply((request) => (request.action === "open" ? openAnswer() : mountAnswer()));
    const first = openCheckout({ endpoint: ENDPOINT });
    const seen = record(first);
    await settle();
    await fakeCheckout().handshake();
    tab.close();
    await vi.advanceTimersByTimeAsync(600);
    await settle();
    expect(seen.map((s) => s.event)).toEqual(["close"]);
    tab = new FakeTab();
    expect(openCheckout({ endpoint: ENDPOINT })).not.toBe(first);
    await settle();
    expect(seen.map((s) => s.event)).toEqual(["close"]);
  });

  it("continues in a new tab when a repeat press finds a handle the opener policy cut", async () => {
    route.reply((request) => (request.action === "open" ? openAnswer() : mountAnswer()));
    const first = openCheckout({ endpoint: ENDPOINT });
    const seen = record(first);
    await settle();
    tab.closed = true; // No channel ever: Cross-Origin-Opener-Policy on the page.
    const cut = tab;
    tab = new FakeTab();
    expect(openCheckout({ endpoint: ENDPOINT })).toBe(first);
    await settle();
    expect(seen).toEqual([]);
    expect(route.requests.map((r) => r.action)).toEqual(["open", "mount"]);
    expect(tab.location.href).toContain("flint_display=new_tab#mount_token=");
    expect(cut.focus).not.toHaveBeenCalled();
  });

  it("sends the stored session and mount secret again when the tab was closed", async () => {
    route.reply(() => openAnswer());
    const first = openCheckout({ endpoint: ENDPOINT });
    const seen = record(first);
    await settle();
    await fakeCheckout().handshake(); // The buyer closes a tab that had a channel.
    tab.close();
    tab = new FakeTab();
    const second = openCheckout({ endpoint: ENDPOINT });
    expect(second).not.toBe(first);
    expect(seen).toEqual([{ event: "close", payload: { checkoutSessionId: "cs_1", completed: false } }]);
    await settle();
    const [open1, open2] = route.requests as RouteOpenRequest[];
    expect(open2?.checkout_id).toBe(open1?.checkout_id);
    expect(open2).toMatchObject({ checkout_session_id: "cs_1", mount_secret: "ckms_v1.secret" });
  });

  it("drops the record and opens once more with a new ID when open answers ended", async () => {
    route.reply(() => openAnswer());
    openCheckout({ endpoint: ENDPOINT });
    await settle();
    await fakeCheckout().handshake(); // The buyer closes a tab that had a channel.
    tab.close();
    tab = new FakeTab();
    route.reply((request) => ((request as RouteOpenRequest).checkout_session_id ? endedAnswer() : openAnswer({ checkout_session_id: "cs_2" })));
    const checkout = openCheckout({ endpoint: ENDPOINT });
    const seen = record(checkout);
    await settle();
    const [first, second, third] = route.requests as RouteOpenRequest[];
    expect(second?.checkout_id).toBe(first?.checkout_id);
    expect(third?.checkout_id).not.toBe(first?.checkout_id);
    expect(third?.checkout_session_id).toBeUndefined();
    expect(checkout.checkoutSessionId).toBe("cs_2");
    expect(seen).toEqual([]);
    expect(readRecords().map((r) => r.checkout_session_id)).toEqual(["cs_2"]);
  });

  it("retries once with a new ID on checkout_changed", async () => {
    let calls = 0;
    route.reply(() => (++calls === 1
      ? { status: 409, body: { error: { code: "checkout_changed", message: "Cart changed", retryable: true } } }
      : openAnswer()));
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    const [a, b] = route.requests as RouteOpenRequest[];
    expect(b?.checkout_id).not.toBe(a?.checkout_id);
    expect(seen).toEqual([]);
  });

  it("reports checkout_changed when the retry changes too", async () => {
    route.reply(() => ({ status: 409, body: { error: { code: "checkout_changed", message: "Cart changed", retryable: true } } }));
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    expect(route.requests).toHaveLength(2);
    expect(seen).toEqual([{ event: "error", payload: { code: "checkout_changed", message: "Cart changed", retryable: true } }]);
  });

  it("stores merchant_id from open and sends it on every mount, never otherwise", async () => {
    route.reply((request) => (request.action === "open" ? openAnswer({ merchant_id: "mer_1" }) : mountAnswer()));
    openCheckout({ endpoint: ENDPOINT });
    await settle();
    expect(readRecords()[0]?.merchant_id).toBe("mer_1");
    const c = fakeCheckout();
    await c.handshake();
    await c.request("ec.auth", { type: "flint_mount_token" });
    expect((route.requests[1] as RouteMountRequest).merchant_id).toBe("mer_1");
    expect("merchant_id" in (route.requests[0] as object)).toBe(false);

    // A return to the page resumes with it too.
    history.replaceState(null, "", "/cart?checkout_session_id=cs_1");
    resetRegistryForTests();
    resumeCheckout({ endpoint: ENDPOINT });
    await settle();
    expect((route.requests[2] as RouteMountRequest).merchant_id).toBe("mer_1");
  });

  it("sends no merchant_id when open had none", async () => {
    route.reply((request) => (request.action === "open" ? openAnswer() : mountAnswer()));
    openCheckout({ endpoint: ENDPOINT });
    await settle();
    const c = fakeCheckout();
    await c.handshake();
    await c.request("ec.auth", { type: "flint_mount_token" });
    expect("merchant_id" in (route.requests[1] as object)).toBe(false);
  });

  it.each([
    ["its methods throw", () => vi.stubGlobal("sessionStorage", {
      getItem: () => { throw new DOMException("denied", "SecurityError"); },
      setItem: () => { throw new DOMException("denied", "QuotaExceededError"); },
    })],
    ["reading it throws", () => vi.stubGlobal("sessionStorage", undefined) && Object.defineProperty(globalThis, "sessionStorage", {
      configurable: true,
      get: () => { throw new DOMException("denied", "SecurityError"); },
    })],
  ])("keeps records in memory when storage %s", async (_name, breakStorage) => {
    const real = sessionStorage;
    breakStorage();
    route.reply(() => openAnswer());
    const first = openCheckout({ endpoint: ENDPOINT });
    const seen = record(first);
    await settle();
    expect(seen).toEqual([]);
    expect(first.checkoutSessionId).toBe("cs_1");
    tab.close();
    tab = new FakeTab();
    openCheckout({ endpoint: ENDPOINT });
    await settle();
    expect((route.requests[1] as RouteOpenRequest).checkout_session_id).toBe("cs_1");
    expect(real.getItem(STORAGE_KEY)).toBeNull();
  });
});

describe("openCheckout with a late overlay route", () => {
  const blocked = { event: "blocked", payload: { reason: "frame_blocked", display: "overlay" } };

  async function lateOverlay(answer: typeof frameAnswer | typeof openAnswer) {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    route.reply((request) => request.action === "open"
      ? new Promise((resolve) => setTimeout(() => resolve(answer()), FRAME_READY_TIMEOUT_MS + 1_000))
      : mountAnswer());
    const checkout = openCheckout({ endpoint: ENDPOINT, display: "overlay" });
    const seen = record(checkout);
    await vi.advanceTimersByTimeAsync(FRAME_READY_TIMEOUT_MS);
    expect(seen).toEqual([blocked]);
    const dialog = document.querySelector("[role=dialog]")!;
    const button = [...dialog.querySelectorAll("button")].find((b) => b.textContent === "Continue in a new tab")!;
    expect(document.activeElement).toBe(button);

    await vi.advanceTimersByTimeAsync(1_000);
    expect(seen).toEqual([blocked]);
    expect(button.parentElement!.style.display).toBe("block");
    expect(env.openTab_).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
    vi.useRealTimers();
    return { checkout, seen, dialog, button, frame: dialog.querySelector("iframe")! };
  }

  it("reveals the late frame when it starts and completes in the overlay", async () => {
    const { checkout, seen, button, frame } = await lateOverlay(frameAnswer);
    expect(frame.src).toBe(`${FRAME_URL}?flint_protocol=1&flint_display=overlay`);
    const frameWindow = frame.contentWindow!;
    vi.spyOn(frameWindow, "postMessage").mockImplementation(() => {});
    const c = fakeCheckout(frameWindow as unknown as FakeTab);
    expect(await c.handshake()).toMatchObject({ display: "overlay", credential: expect.stringMatching(/^ckmt_v1\./) });
    const session = { checkout_session_id: "cs_1" };
    c.notify("ec.start", { checkout: session });
    c.notify("ec.start", { checkout: session });
    await settle();
    expect(button.parentElement!.style.display).toBe("none");
    expect(frame.parentElement!.style.visibility).toBe("");
    expect(document.activeElement).toBe(frame);
    const ready = { event: "ready", payload: { checkoutSessionId: "cs_1", display: "overlay" } };
    expect(seen).toEqual([blocked, ready]);

    c.notify("ec.complete", { checkout: { ...session, order_id: "ord_1", completion_outcome: "paid" } });
    await settle();
    expect(seen).toEqual([
      blocked,
      ready,
      { event: "complete", payload: { checkoutSessionId: "cs_1", orderId: "ord_1", outcome: "paid" } },
    ]);
    checkout.close();
  });

  it("detaches the late frame if the buyer continues before it starts", async () => {
    const { seen, dialog, button, frame } = await lateOverlay(frameAnswer);
    expect(frame.src).toContain(FRAME_URL);
    const frameWindow = frame.contentWindow!;
    const postMessage = vi.spyOn(frameWindow, "postMessage").mockImplementation(() => {});
    const c = fakeCheckout(frameWindow as unknown as FakeTab);
    await c.handshake();

    button.click();
    expect(dialog.isConnected).toBe(false);
    postMessage.mockClear();
    windowMessage({ jsonrpc: "2.0", id: 3, method: "ec.ready", params: {} }, frameWindow);
    c.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    await settle();
    expect(postMessage).not.toHaveBeenCalled();
    expect(seen).toEqual([blocked]);
    expect(route.requests.map((r) => r.action)).toEqual(["open", "mount"]);
    expect(tab.location.href).toContain("flint_display=new_tab#mount_token=");

    const hosted = fakeCheckout();
    await hosted.handshake();
    hosted.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    await settle();
    expect(seen).toEqual([blocked, { event: "ready", payload: { checkoutSessionId: "cs_1", display: "new_tab" } }]);
  });

  it("waits for the fallback click when the late route returns no frame", async () => {
    const { seen, dialog, button, frame } = await lateOverlay(openAnswer);
    expect(frame.getAttribute("src")).toBeNull();
    button.click();
    await settle();
    expect(dialog.isConnected).toBe(false);
    expect(tab.location.href).toContain("flint_display=new_tab#mount_token=");
    expect(seen).toEqual([blocked]);
  });
});

describe("same tab and frames", () => {
  it("falls back to the same tab when the tab is blocked at top level", async () => {
    vi.mocked(env.openTab_).mockReturnValue(null);
    history.replaceState(null, "", "/product?id=5#reviews");
    route.reply(() => openAnswer());
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    expect(seen).toEqual([{ event: "blocked", payload: { reason: "popup_blocked", display: "new_tab" } }]);
    expect(navigate).toHaveBeenCalledWith(expect.stringMatching(/\?flint_protocol=1&flint_display=same_tab#mount_token=ckmt_v1\./));
    expect(readRecords()[0]).toMatchObject({ display: "same_tab", left_for: "same_tab", page_href: "https://shop.example/product?id=5#reviews" });
  });

  it("never navigates a framed page when the tab is blocked, and continues in a new tab on a click", async () => {
    vi.mocked(env.isTopLevel_).mockReturnValue(false);
    vi.mocked(env.openTab_).mockReturnValue(null);
    route.reply((request) => (request.action === "open" ? openAnswer() : mountAnswer()));
    const checkout = openCheckout({ endpoint: ENDPOINT });
    const seen = record(checkout);
    await settle();
    expect(seen).toEqual([{ event: "blocked", payload: { reason: "popup_blocked", display: "new_tab" } }]);
    expect(route.requests).toEqual([]);
    expect(navigate).not.toHaveBeenCalled();

    vi.mocked(env.openTab_).mockReturnValue(tab as unknown as Window);
    checkout.continueInNewTab();
    await settle();
    expect(route.requests.map((r) => r.action)).toEqual(["open"]);
    expect(tab.location.href).toContain("flint_display=new_tab#mount_token=");
    expect(navigate).not.toHaveBeenCalled();
  });

  it("refuses same_tab inside a frame", async () => {
    vi.mocked(env.isTopLevel_).mockReturnValue(false);
    const seen = record(openCheckout({ endpoint: ENDPOINT, display: "same_tab" }));
    await settle();
    expect(seen).toEqual([{ event: "blocked", payload: { reason: "frame_blocked", display: "same_tab" } }]);
    expect(navigate).not.toHaveBeenCalled();
    expect(env.openTab_).not.toHaveBeenCalled();
  });

  it("a repeat press on a blocked checkout continues in a new tab", async () => {
    vi.mocked(env.isTopLevel_).mockReturnValue(false);
    vi.mocked(env.openTab_).mockReturnValue(null);
    route.reply(() => openAnswer());
    const first = openCheckout({ endpoint: ENDPOINT });
    await settle();
    vi.mocked(env.openTab_).mockReturnValue(tab as unknown as Window);
    expect(openCheckout({ endpoint: ENDPOINT })).toBe(first);
    await settle();
    expect(tab.location.href).toContain("#mount_token=");
  });

  it("fires close on Back from a same-tab checkout restored from the back/forward cache", async () => {
    vi.mocked(env.openTab_).mockReturnValue(null);
    route.reply(() => openAnswer());
    const first = openCheckout({ endpoint: ENDPOINT, display: "same_tab" });
    const seen = record(first);
    await settle();
    expect(navigate).toHaveBeenCalledTimes(1);
    window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));
    expect(seen).toEqual([{ event: "close", payload: { checkoutSessionId: "cs_1", completed: false } }]);
    expect(openCheckout({ endpoint: ENDPOINT, display: "same_tab" })).not.toBe(first);
  });

  it("fires close for a new tab that never became ready when the page is restored", async () => {
    route.reply(() => openAnswer());
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));
    expect(seen).toEqual([{ event: "close", payload: { checkoutSessionId: "cs_1", completed: false } }]);
  });

  it("hands off to the full page when Checkout no longer supports the protocol", async () => {
    route.reply((request) => (request.action === "open" ? openAnswer() : mountAnswer()));
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    const c = fakeCheckout();
    await c.handshake();
    c.notify("ec.error", { error: { status: "error", messages: [{ type: "error", code: "not_supported_error", severity: "unrecoverable" }], continue_url: `${MOUNT_URL}?v=2` } });
    await settle();
    expect(navigate).toHaveBeenCalledWith(expect.stringMatching(new RegExp(`^${escapeRegExp(MOUNT_URL)}\\?v=2&flint_display=same_tab#mount_token=ckmt_v1\\.`)));
    expect(tab.closed).toBe(true);
    expect(seen).toEqual([]);
  });

  it("refuses a continue_url that is not the route's mount_url", async () => {
    route.reply(() => openAnswer());
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    const c = fakeCheckout();
    await c.handshake();
    c.notify("ec.error", { error: { status: "error", messages: [{ type: "error", code: "not_supported_error" }], continue_url: "https://evil.example/checkout/mount/x" } });
    await settle();
    expect(navigate).not.toHaveBeenCalled();
    expect(seen).toEqual([{ event: "error", payload: { code: "protocol_error", message: "not_supported_error", retryable: false } }]);
  });
});

describe("resumeCheckout", () => {
  async function leaveForSameTab(): Promise<void> {
    vi.mocked(env.openTab_).mockReturnValue(null);
    route.reply(() => openAnswer());
    openCheckout({ endpoint: ENDPOINT, display: "same_tab" });
    await settle();
    resetRegistryForTests(); // The page unloaded.
  }

  it("returns null without a session ID in the address", () => {
    expect(resumeCheckout({ endpoint: ENDPOINT })).toBeNull();
  });

  it("returns null and leaves the address alone for a link opened in a tab with no record", () => {
    history.replaceState(null, "", "/cart?checkout_session_id=cs_1#x");
    expect(resumeCheckout({ endpoint: ENDPOINT })).toBeNull();
    expect(location.href).toBe("https://shop.example/cart?checkout_session_id=cs_1#x");
    expect(route.requests).toEqual([]);
  });

  it("fires complete and restores the query of a page keyed by it", async () => {
    history.replaceState(null, "", "/product?id=5#reviews");
    await leaveForSameTab();
    history.replaceState(null, "", "/product?checkout_session_id=cs_1&order_id=ord_1");
    route.reply(() => completeAnswer("partially_paid"));
    const checkout = resumeCheckout({ endpoint: ENDPOINT });
    expect(checkout).not.toBeNull();
    await settle();
    expect(route.requests.at(-1)).toMatchObject({ action: "mount", checkout_session_id: "cs_1", mount_secret: "ckms_v1.secret" });
    expect(location.href).toBe("https://shop.example/product?id=5#reviews");
    const seen = record(checkout as Checkout); // Sticky: a late listener still gets complete.
    await settle();
    expect(seen).toEqual([{ event: "complete", payload: { checkoutSessionId: "cs_1", orderId: "ord_1", outcome: "partially_paid" } }]);
    expect(readRecords()).toEqual([]);
  });

  it("only removes the parameter when the return address is another page", async () => {
    history.replaceState(null, "", "/product?id=5");
    await leaveForSameTab();
    history.replaceState(null, "", "/thanks?checkout_session_id=cs_1&order_id=ord_1");
    route.reply(() => completeAnswer());
    resumeCheckout({ endpoint: ENDPOINT });
    await settle();
    expect(location.href).toBe("https://shop.example/thanks?order_id=ord_1");
  });

  it("fires expired for an ended session", async () => {
    await leaveForSameTab();
    history.replaceState(null, "", "/cart?checkout_session_id=cs_1");
    route.reply(() => endedAnswer("invalidated"));
    const seen = record(resumeCheckout({ endpoint: ENDPOINT }) as Checkout);
    await settle();
    expect(seen).toEqual([{ event: "expired", payload: { checkoutSessionId: "cs_1", reason: "invalidated" } }]);
  });

  it("fires close when the buyer came back from a same-tab checkout still open", async () => {
    await leaveForSameTab();
    history.replaceState(null, "", "/cart?checkout_session_id=cs_1");
    route.reply(() => mountAnswer());
    const seen = record(resumeCheckout({ endpoint: ENDPOINT }) as Checkout);
    await settle();
    expect(seen).toEqual([{ event: "close", payload: { checkoutSessionId: "cs_1", completed: false } }]);
    expect(readRecords()[0]?.left_for).toBeUndefined();
  });

  it("keeps the parameter when the route could not be reached", async () => {
    await leaveForSameTab();
    history.replaceState(null, "", "/cart?checkout_session_id=cs_1");
    route.reply(() => "unreachable");
    const seen = record(resumeCheckout({ endpoint: ENDPOINT }) as Checkout);
    await settle();
    expect(location.search).toBe("?checkout_session_id=cs_1");
    expect(seen[0]?.event).toBe("error");
  });
});

describe("events and lifecycle", () => {
  it("replays complete, expired and error to later listeners but not ready or close", async () => {
    route.reply(() => ({ status: 503, body: {} }));
    const checkout = openCheckout({ endpoint: ENDPOINT });
    await settle();
    const late = vi.fn();
    checkout.on("error", late);
    checkout.on("close", vi.fn());
    await settle();
    expect(late).toHaveBeenCalledWith({ code: "flint_unavailable", message: "The checkout route answered 503.", retryable: true });
  });

  it("unsubscribes", async () => {
    route.reply(() => ({ status: 503, body: {} }));
    const checkout = openCheckout({ endpoint: ENDPOINT });
    const listener = vi.fn();
    const off = checkout.on("error", listener);
    off();
    await settle();
    expect(listener).not.toHaveBeenCalled();
  });

  it("destroy is idempotent, closes a blank tab and silences events", async () => {
    let release: () => void = () => {};
    route.reply(() => new Promise((resolve) => {
      release = () => resolve(openAnswer());
    }));
    const checkout = openCheckout({ endpoint: ENDPOINT });
    const seen = record(checkout);
    await settle();
    checkout.destroy();
    checkout.destroy();
    expect(tab.closed).toBe(true);
    release();
    await settle();
    expect(seen).toEqual([]);
    expect(checkout.on("complete", vi.fn())).toBeTypeOf("function");
  });

  it("a listener that throws does not stop the others", async () => {
    route.reply(() => ({ status: 503, body: {} }));
    const checkout = openCheckout({ endpoint: ENDPOINT });
    const errors: unknown[] = [];
    vi.stubGlobal("reportError", (error: unknown) => errors.push(error));
    const second = vi.fn();
    checkout.on("error", () => {
      throw new Error("listener bug");
    });
    checkout.on("error", second);
    await settle();
    expect(second).toHaveBeenCalled();
    expect(errors).toEqual([new Error("listener bug")]);
  });
});

describe("route answers", () => {
  const cases: [string, number, unknown, CheckoutErrorCode][] = [
    ["origin_not_allowed", 403, { error: { code: "origin_not_allowed", message: "m", retryable: false } }, "origin_not_allowed"],
    ["unauthorized", 401, { error: { code: "unauthorized", message: "m", retryable: false } }, "unauthorized"],
    ["invalid_request", 400, { error: { code: "invalid_request", message: "m", retryable: false } }, "invalid_request"],
    ["rate_limited", 429, { error: { code: "rate_limited", message: "m", retryable: true } }, "rate_limited"],
    ["payment_in_progress", 409, { error: { code: "payment_in_progress", message: "m", retryable: true } }, "payment_in_progress"],
    ["merchant_not_ready", 409, { error: { code: "merchant_not_ready", message: "m", retryable: false } }, "merchant_not_ready"],
    ["flint_unavailable", 503, { error: { code: "flint_unavailable", message: "m", retryable: true } }, "flint_unavailable"],
    ["checkout_unavailable", 404, { error: { code: "checkout_unavailable", message: "m", retryable: false } }, "checkout_unavailable"],
    ["internal_error", 500, { error: { code: "internal_error", message: "m", retryable: true } }, "internal_error"],
    ["a bare 403", 403, {}, "origin_not_allowed"],
    ["a bare 429", 429, "not json", "rate_limited"],
    ["a 502", 502, {}, "endpoint_error"],
    ["a 409 without a code", 409, {}, "endpoint_error"],
    ["a route claiming a library code", 400, { error: { code: "protocol_error", message: "m" } }, "invalid_request"],
    ["a 200 outside the contract", 200, { status: "open" }, "endpoint_error"],
    ["an open answer without its mount secret", 200, { status: "open", checkout_session_id: "cs_1", mount: { token: "t", mount_url: MOUNT_URL } }, "endpoint_error"],
    ["a mount_url that is not http", 200, { status: "open", checkout_session_id: "cs_1", mount_secret: "s", mount: { token: "t", mount_url: "javascript:alert(1)" } }, "endpoint_error"],
    ["an unknown outcome", 200, { status: "complete", checkout_session_id: "cs_1", order_id: "ord_1", outcome: "maybe" }, "endpoint_error"],
  ];

  it.each(cases)("maps %s", async (_name, status, body, code) => {
    route.reply(() => ({ status, body }));
    const seen = record(openCheckout({ endpoint: ENDPOINT, body: _name }));
    await settle();
    expect(seen).toEqual([{ event: "error", payload: expect.objectContaining({ code, retryable: ERROR_CODES[code].retryable }) }]);
  });

  it("maps an unreachable route", async () => {
    route.reply(() => "unreachable");
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    expect(seen).toEqual([{ event: "error", payload: expect.objectContaining({ code: "endpoint_unreachable", retryable: true }) }]);
  });

  it("drops the record when the route says the checkout is unavailable", async () => {
    route.reply(() => openAnswer());
    openCheckout({ endpoint: ENDPOINT });
    await settle();
    tab.close();
    tab = new FakeTab();
    route.reply(() => ({ status: 404, body: { error: { code: "checkout_unavailable", message: "m", retryable: false } } }));
    openCheckout({ endpoint: ENDPOINT });
    await settle();
    expect(readRecords()).toEqual([]);
  });

  it("fires complete when a repeat press finds the checkout already finished", async () => {
    route.reply(() => completeAnswer());
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    expect(seen.map((s) => s.event)).toEqual(["complete"]);
    expect(tab.closed).toBe(true);
  });

  it("sends the request as JSON with the page's headers and credentials", async () => {
    route.reply(() => openAnswer());
    openCheckout({ endpoint: "/api/checkout", headers: async () => ({ authorization: "Bearer eyJhbGciOi" }), credentials: "include" });
    await settle();
    const [url, init] = vi.mocked(fetch).mock.calls[0] as [string, RequestInit];
    expect(url).toBe(ENDPOINT);
    expect(init).toMatchObject({ method: "POST", credentials: "include" });
    expect(route.headers[0]).toEqual({ authorization: "Bearer eyJhbGciOi", "content-type": "application/json" });
  });
});

describe("options and the secret key guard", () => {
  it.each([
    ["no options", undefined],
    ["an empty endpoint", { endpoint: "" }],
    ["a bad display", { endpoint: ENDPOINT, display: "popup" }],
    ["bad credentials", { endpoint: ENDPOINT, credentials: "always" }],
    ["headers that are not strings", { endpoint: ENDPOINT, headers: { a: 1 } }],
    ["an empty locale", { endpoint: ENDPOINT, locale: "" }],
    ["a body that is not JSON", { endpoint: ENDPOINT, body: { n: 1n } }],
  ])("throws invalid_options for %s", (_name, options) => {
    expect(() => openCheckout(options as never)).toThrow(expect.objectContaining({ code: "invalid_options" }));
  });

  it.each([
    ["the endpoint", { endpoint: "sk_live_abc" }],
    ["a header", { endpoint: ENDPOINT, headers: { authorization: "Bearer flint_live_abc" } }],
    ["a header value", { endpoint: ENDPOINT, headers: { "x-key": "fpat_abc" } }],
    ["the body", { endpoint: ENDPOINT, body: { key: "flint_test_abc" } }],
    ["a nested body string", { endpoint: ENDPOINT, body: { a: { b: { c: { d: ["whsec_abc"] } } } } }],
  ])("throws secret_key_in_browser for a server credential in %s", (_name, options) => {
    expect(() => openCheckout(options as never)).toThrow(expect.objectContaining({ code: "secret_key_in_browser", name: "FlintError" }));
    expect(env.openTab_).not.toHaveBeenCalled();
  });

  it("looks only five levels into the body", () => {
    expect(() => openCheckout({ endpoint: ENDPOINT, body: { a: { b: { c: { d: { e: { f: "sk_live_x" } } } } } } })).not.toThrow();
  });

  it("guards resumeCheckout too", () => {
    expect(() => resumeCheckout({ endpoint: ENDPOINT, headers: { k: "rk_live_x" } })).toThrow(expect.objectContaining({ code: "secret_key_in_browser" }));
  });

  it("refuses to send a header function's server credential", async () => {
    const seen = record(openCheckout({ endpoint: ENDPOINT, headers: () => ({ authorization: "Bearer fwat_x" }) }));
    await settle();
    expect(route.requests).toEqual([]);
    expect(seen).toEqual([{ event: "error", payload: expect.objectContaining({ code: "secret_key_in_browser", retryable: false }) }]);
  });

  it("does nothing on import and needs a browser", async () => {
    vi.stubGlobal("window", undefined);
    expect(() => openCheckout({ endpoint: ENDPOINT })).toThrow(expect.objectContaining({ code: "invalid_options" }));
  });
});
