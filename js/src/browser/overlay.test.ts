// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  CHECKOUT_ORIGIN,
  FRAME_URL,
  FakeCheckout,
  FakeTab,
  completeAnswer,
  frameAnswer,
  fakeRoute,
  mountAnswer,
  openAnswer,
  settle,
  windowMessage,
  type FakeRoute,
} from "../testing/fakes.js";
import { FRAME_READY_TIMEOUT_MS } from "./overlay.js";
import { AUTO_PREFERS_OVERLAY, env, openCheckout, resetRegistryForTests, resumeCheckout, type Checkout, type CheckoutEvents } from "./checkout.js";
import { openShell as openShellNow, type Shell } from "./overlay.js";
import { putRecord, readRecords, resetStorageForTests } from "./storage.js";

const ENDPOINT = "https://shop.example/api/checkout";

let shells: Shell[] = [];
function openShell(onClose: () => void, onContinue: () => void): Shell {
  const shell = openShellNow(onClose, onContinue);
  shells.push(shell);
  return shell;
}

let route: FakeRoute;
let tab: FakeTab;
let navigate: ReturnType<typeof vi.fn<(url: string) => void>>;
let checkouts: FakeCheckout[] = [];
let payButton: HTMLButtonElement;
let main: HTMLElement;

function record(checkout: Checkout) {
  const seen: { event: keyof CheckoutEvents; payload: unknown }[] = [];
  for (const event of ["ready", "confirmed", "complete", "error", "close", "expired", "blocked"] as const) {
    checkout.on(event, (payload) => seen.push({ event, payload }));
  }
  return seen;
}

const dialog = () => document.querySelector<HTMLElement>("[role=dialog]");
const iframe = () => dialog()?.querySelector("iframe") ?? null;
const closeButton = () => dialog()!.querySelector<HTMLButtonElement>("button[aria-label='Close checkout']")!;
const continueButton = () => [...dialog()!.querySelectorAll("button")].find((b) => b.textContent === "Continue in a new tab")!;
const pressEscape = () => document.activeElement!.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));

/** Checkout inside the overlay's frame, posting from the frame's window; postMessage is spied to see the page's answers. */
function framedCheckout(): FakeCheckout {
  const win = iframe()!.contentWindow!;
  vi.spyOn(win, "postMessage").mockImplementation(() => {});
  const checkout = new FakeCheckout(win as unknown as FakeTab);
  checkouts.push(checkout);
  return checkout;
}

/** A window message from the frame's window, outside the handshake helper. */
const frameMessage = (data: unknown) => windowMessage(data, iframe()!.contentWindow);

beforeEach(() => {
  sessionStorage.clear();
  resetStorageForTests();
  history.replaceState(null, "", "/cart");
  document.body.innerHTML = "<main><button id=pay>Pay</button></main><aside inert>Already inert</aside>";
  main = document.querySelector("main")!;
  payButton = document.querySelector("#pay")!;
  payButton.focus();
  route = fakeRoute();
  tab = new FakeTab();
  navigate = vi.fn<(url: string) => void>();
  vi.spyOn(env, "navigate_").mockImplementation(navigate);
  vi.spyOn(env, "isTopLevel_").mockReturnValue(true);
  vi.spyOn(env, "openTab_").mockImplementation(() => tab as unknown as Window);
});

afterEach(() => {
  for (const shell of shells) shell.remove_();
  shells = [];
  resetRegistryForTests();
  for (const checkout of checkouts) checkout.close();
  checkouts = [];
  vi.useRealTimers();
  document.body.innerHTML = "";
  document.documentElement.removeAttribute("style");
  document.body.removeAttribute("style");
});

describe("the shell", () => {
  it("covers the viewport as a modal dialog and leaves the rest of the page inert and still", () => {
    document.body.style.overflow = "auto";
    const shell = openShell(() => {}, () => {});
    const root = dialog()!;
    expect(root.getAttribute("aria-modal")).toBe("true");
    expect(root.getAttribute("aria-label")).toBe("Checkout");
    expect(root.style.position).toBe("fixed");
    expect(root.style.zIndex).toBe("2147483647");
    expect(main.hasAttribute("inert")).toBe(true);
    expect(root.hasAttribute("inert")).toBe(false);
    expect(document.documentElement.style.overflow).toBe("hidden");
    expect(document.body.style.overflow).toBe("hidden");
    expect(document.activeElement).toBe(root);

    shell.remove_();
    expect(dialog()).toBeNull();
    expect(main.hasAttribute("inert")).toBe(false);
    // Only what the shell made inert comes back.
    expect(document.querySelector("aside")!.hasAttribute("inert")).toBe(true);
    expect(document.documentElement.style.overflow).toBe("");
    expect(document.body.style.overflow).toBe("auto");
    expect(document.activeElement).toBe(payButton);
    shell.remove_();
    expect(document.body.style.overflow).toBe("auto");
  });

  it("sizes the frame in dynamic viewport units inside the safe areas and stops scroll chaining", () => {
    // jsdom's CSSOM drops what it does not know, so read what the shell wrote.
    const writes: string[] = [];
    const descriptor = Object.getOwnPropertyDescriptor(CSSStyleDeclaration.prototype, "cssText")!;
    vi.spyOn(CSSStyleDeclaration.prototype, "cssText", "set").mockImplementation(function (this: CSSStyleDeclaration, value: string) {
      writes.push(value);
      descriptor.set!.call(this, value);
    });
    openShell(() => {}, () => {});
    const root = writes[0]!;
    expect(root).toContain("height:100vh;height:100dvh");
    expect(root).toContain("width:100vw;width:100dvw");
    expect(root).toContain("overscroll-behavior:contain");
    expect(writes.some((css) => css.includes("top:env(safe-area-inset-top,0px)") && css.includes("bottom:env(safe-area-inset-bottom,0px)"))).toBe(true);
    expect(writes.some((css) => css.includes("right:calc(env(safe-area-inset-right,0px) + 12px)"))).toBe(true);
  });

  it("gives the frame a title and the payment permission", () => {
    openShell(() => {}, () => {}).frame_(FRAME_URL);
    expect(iframe()!.title).toBe("Checkout");
    expect(iframe()!.getAttribute("allow")).toBe("payment; clipboard-write; geolocation");
    expect(iframe()!.src).toBe(FRAME_URL);
  });

  it("holds focus inside: Tab past either end comes back around", () => {
    const shell = openShell(() => {}, () => {});
    shell.frame_(FRAME_URL);
    const [start, end] = [...dialog()!.querySelectorAll<HTMLElement>("[tabindex='0']")];
    end!.focus();
    expect(document.activeElement).toBe(closeButton());
    start!.focus();
    expect(document.activeElement).toBe(iframe());
    shell.fallback_();
    start!.focus();
    expect(document.activeElement).toBe(continueButton());
  });

  it("closes on the close control and on Escape, and continues on its button", () => {
    const onClose = vi.fn();
    const onContinue = vi.fn();
    const shell = openShell(onClose, onContinue);
    closeButton().click();
    pressEscape();
    expect(onClose).toHaveBeenCalledTimes(2);
    shell.fallback_();
    continueButton().click();
    expect(onContinue).toHaveBeenCalledTimes(1);
    shell.remove_();
    payButton.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("swaps the frame for the fallback and back, and marks itself busy until either shows", () => {
    const shell = openShell(() => {}, () => {});
    shell.frame_(FRAME_URL);
    const box = iframe()!.parentElement!;
    expect(dialog()!.getAttribute("aria-busy")).toBe("true");
    shell.fallback_();
    expect(dialog()!.hasAttribute("aria-busy")).toBe(false);
    expect(box.style.visibility).toBe("hidden");
    expect(continueButton().parentElement!.style.display).toBe("block");
    expect(document.activeElement).toBe(continueButton());
    shell.started_();
    expect(box.style.visibility).toBe("");
    expect(continueButton().parentElement!.style.display).toBe("none");
    expect(document.activeElement).toBe(iframe());
  });

  it("with two shells open, locks the page until the last closes and gives Escape to the topmost", () => {
    document.body.style.overflow = "auto";
    const closeA = vi.fn();
    const closeB = vi.fn();
    const a = openShell(closeA, () => {});
    const rootA = dialog()!;
    const b = openShell(closeB, () => {});
    const rootB = document.querySelectorAll<HTMLElement>("[role=dialog]")[1]!;
    expect(rootA.hasAttribute("inert")).toBe(true);
    expect(rootB.hasAttribute("inert")).toBe(false);
    pressEscape();
    expect(closeB).toHaveBeenCalledTimes(1);
    expect(closeA).not.toHaveBeenCalled();

    b.remove_();
    expect(rootA.hasAttribute("inert")).toBe(false);
    expect(main.hasAttribute("inert")).toBe(true);
    expect(document.body.style.overflow).toBe("hidden");
    pressEscape();
    expect(closeA).toHaveBeenCalledTimes(1);
    a.remove_();
    expect(main.hasAttribute("inert")).toBe(false);
    expect(document.body.style.overflow).toBe("auto");

    // Closed out of order, the page still waits for the last one.
    const c = openShell(() => {}, () => {});
    const d = openShell(() => {}, () => {});
    c.remove_();
    expect(main.hasAttribute("inert")).toBe(true);
    expect(document.querySelector<HTMLElement>("[role=dialog]")!.hasAttribute("inert")).toBe(false);
    d.remove_();
    expect(main.hasAttribute("inert")).toBe(false);
    expect(document.body.style.overflow).toBe("auto");
  });

  it("starts afresh when the page removed an open shell itself", () => {
    document.body.style.overflow = "scroll";
    openShellNow(() => {}, () => {});
    document.body.innerHTML = "<main>New page</main>";
    const fresh = document.querySelector("main")!;
    const shell = openShell(() => {}, () => {});
    expect(fresh.hasAttribute("inert")).toBe(true);
    shell.remove_();
    expect(fresh.hasAttribute("inert")).toBe(false);
    expect(document.body.style.overflow).toBe("scroll");
  });

  it("takes the close control away while a payment is in flight, so the corner is the frame's", () => {
    const shell = openShell(() => {}, () => {});
    shell.frame_(FRAME_URL);
    shell.started_();
    closeButton().focus();
    shell.busy_(true);
    // Hidden: out of sight, hit-testing, the tab order and the accessibility tree. Focus on it moves to the frame.
    expect(closeButton().style.visibility).toBe("hidden");
    expect(document.activeElement).toBe(iframe());
    expect(dialog()!.getAttribute("aria-label")).toBe("Checkout");
    // Tab past the end comes around to the frame, not the hidden control.
    const [, end] = dialog()!.querySelectorAll<HTMLElement>("div[tabindex='0']");
    end!.focus();
    expect(document.activeElement).toBe(iframe());
    shell.busy_(false);
    expect(closeButton().style.visibility).toBe("");
    end!.focus();
    expect(document.activeElement).toBe(closeButton());
  });
});

describe("openCheckout in an overlay", () => {
  async function opened(display: "auto" | "overlay" = "overlay") {
    route.reply((request) => (request.action === "open" ? frameAnswer() : mountAnswer()));
    const checkout = openCheckout({ endpoint: ENDPOINT, display });
    const seen = record(checkout);
    await settle();
    return { checkout, seen };
  }

  it("shows the shell inside the click, then frames Checkout and hands it the token over the channel", async () => {
    route.reply(() => frameAnswer());
    const checkout = openCheckout({ endpoint: ENDPOINT, display: "overlay" });
    const seen = record(checkout);
    expect(dialog()).not.toBeNull();
    expect(env.openTab_).not.toHaveBeenCalled();
    await settle();
    expect(iframe()!.src).toBe(`${FRAME_URL}?flint_protocol=1&flint_display=overlay`);
    expect(readRecords()[0]).toMatchObject({ checkout_session_id: "cs_1", display: "overlay" });

    const c = framedCheckout();
    const answer = await c.handshake();
    expect(answer).toMatchObject({ status: "success", protocol: 1, display: "overlay", credential: expect.stringMatching(/^ckmt_v1\.t\d+$/) });
    const [[, targetOrigin]] = vi.mocked(iframe()!.contentWindow!.postMessage).mock.calls as unknown as [[unknown, string]];
    expect(targetOrigin).toBe(CHECKOUT_ORIGIN);

    c.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    await settle();
    expect(seen).toEqual([{ event: "ready", payload: { checkoutSessionId: "cs_1", display: "overlay" } }]);
    expect(document.activeElement).toBe(iframe());
    expect(navigate).not.toHaveBeenCalled();
  });

  it("fires ready once per document, though Checkout says ec.start again", async () => {
    const { seen } = await opened();
    const c = framedCheckout();
    await c.handshake();
    c.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    c.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    await settle();
    expect(seen).toEqual([{ event: "ready", payload: { checkoutSessionId: "cs_1", display: "overlay" } }]);
    // A reloaded frame is a new document, and its ec.start still resets the restart count: three more reloads that
    // each render never fail the handshake.
    for (let i = 0; i < 3; i++) {
      await c.handshake();
      c.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
      c.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
      await settle();
    }
    await c.handshake();
    await settle();
    expect(seen.map((s) => s.event)).toEqual(["ready", "ready", "ready", "ready"]);
  });

  it("gives a reloaded frame a fresh token from the route", async () => {
    await opened();
    const c = framedCheckout();
    const first = await c.handshake();
    const again = await c.handshake();
    expect(again.credential).toMatch(/^ckmt_v1\.t\d+$/);
    expect(again.credential).not.toBe(first.credential);
    expect(route.requests.map((r) => r.action)).toEqual(["open", "mount"]);
  });

  it("locks closing while a payment is in flight, then closes, tells Checkout and returns focus", async () => {
    const { checkout, seen } = await opened();
    const c = framedCheckout();
    await c.handshake();
    c.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    c.notify("flint.payment.change", { checkout_session_id: "cs_1", state: "in_flight" });
    await settle();
    closeButton().click();
    pressEscape();
    checkout.close();
    expect(dialog()).not.toBeNull();
    expect(closeButton().style.visibility).toBe("hidden");

    c.notify("flint.payment.change", { checkout_session_id: "cs_1", state: "idle" });
    await settle();
    closeButton().click();
    await settle();
    expect(dialog()).toBeNull();
    expect(main.hasAttribute("inert")).toBe(false);
    expect(document.activeElement).toBe(payButton);
    expect(c.received).toContainEqual({ jsonrpc: "2.0", method: "flint.close" });
    expect(seen.map((s) => s.event)).toEqual(["ready", "confirmed", "close"]);
    expect(seen.at(-1)!.payload).toEqual({ checkoutSessionId: "cs_1", completed: false });
  });

  it("keeps the receipt up after complete until the buyer closes it from inside Checkout", async () => {
    const { seen } = await opened();
    const c = framedCheckout();
    await c.handshake();
    c.notify("ec.complete", { checkout: { checkout_session_id: "cs_1", order_id: "ord_1", completion_outcome: "paid" } });
    await settle();
    expect(seen).toEqual([{ event: "complete", payload: { checkoutSessionId: "cs_1", orderId: "ord_1", outcome: "paid" } }]);
    expect(dialog()).not.toBeNull();
    expect(readRecords()).toEqual([]);
    c.notify("flint.close_request", { checkout_session_id: "cs_1" });
    await settle();
    expect(dialog()).toBeNull();
    expect(seen.at(-1)).toEqual({ event: "close", payload: { checkoutSessionId: "cs_1", completed: true } });
  });

  it.each([
    ["https://shop.example/thanks?o=1", true],
    ["https://evil.example/thanks", false],
    ["not an address", false],
  ])("after complete, follows redirect_url %s only on the page's origin", async (redirect, followed) => {
    await opened();
    const c = framedCheckout();
    await c.handshake();
    c.notify("ec.complete", { checkout: { checkout_session_id: "cs_1", order_id: "ord_1", completion_outcome: "paid" }, redirect_url: redirect });
    await settle();
    expect(navigate.mock.calls).toEqual(followed ? [[redirect]] : []);
  });

  it("opens a second checkout after the first completed and closed", async () => {
    await opened();
    let c = framedCheckout();
    await c.handshake();
    c.notify("ec.complete", { checkout: { checkout_session_id: "cs_1", order_id: "ord_1", completion_outcome: "paid" } });
    await settle();
    closeButton().click();
    expect(dialog()).toBeNull();

    const { seen } = await opened();
    c = framedCheckout();
    expect((await c.handshake()).credential).toMatch(/^ckmt_v1\.t\d+$/);
    c.notify("ec.complete", { checkout: { checkout_session_id: "cs_1", order_id: "ord_2", completion_outcome: "paid" }, redirect_url: "https://shop.example/thanks" });
    await settle();
    expect(seen.map((e) => e.event)).toEqual(["complete"]);
    expect(navigate).toHaveBeenCalledWith("https://shop.example/thanks");
  });

  it("offers a new tab when the frame says nothing for ten seconds, and gives it a fresh token", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    route.reply((request) => (request.action === "open" ? frameAnswer() : mountAnswer()));
    const checkout = openCheckout({ endpoint: ENDPOINT, display: "overlay" });
    const seen = record(checkout);
    await vi.advanceTimersByTimeAsync(FRAME_READY_TIMEOUT_MS - 1);
    expect(seen).toEqual([]);
    await vi.advanceTimersByTimeAsync(1);
    expect(seen).toEqual([{ event: "blocked", payload: { reason: "frame_blocked", display: "overlay" } }]);
    expect(document.activeElement).toBe(continueButton());
    expect(env.openTab_).not.toHaveBeenCalled();

    continueButton().click();
    await vi.advanceTimersByTimeAsync(0);
    expect(dialog()).toBeNull();
    expect(route.requests.map((r) => r.action)).toEqual(["open", "mount"]);
    expect(tab.location.href).toContain("flint_display=new_tab#mount_token=ckmt_v1.");
    expect(readRecords()[0]).toMatchObject({ display: "new_tab" });
  });

  it("counts the ten seconds from the press, not from the route's answer", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    // A slow route (8 s), then a frame the browser refuses (it never says ec.ready).
    route.reply(() => new Promise((resolve) => setTimeout(() => resolve(frameAnswer()), 8_000)));
    const seen = record(openCheckout({ endpoint: ENDPOINT, display: "overlay" }));
    expect(dialog()!.textContent).toContain("Loading checkout…");
    await vi.advanceTimersByTimeAsync(8_000);
    expect(iframe()!.src).toContain(FRAME_URL);
    await vi.advanceTimersByTimeAsync(FRAME_READY_TIMEOUT_MS - 8_000 - 1);
    expect(seen).toEqual([]);
    await vi.advanceTimersByTimeAsync(1);
    expect(seen).toEqual([{ event: "blocked", payload: { reason: "frame_blocked", display: "overlay" } }]);
    expect(document.activeElement).toBe(continueButton());
    expect(dialog()!.textContent).not.toContain("Loading checkout…");
    // Once is enough.
    await vi.advanceTimersByTimeAsync(FRAME_READY_TIMEOUT_MS * 2);
    expect(seen).toHaveLength(1);
  });

  it("offers a new tab at ten seconds while the route still hasn't answered, and goes there with the late answer", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    route.reply((request) =>
      request.action === "open" ? new Promise((resolve) => setTimeout(() => resolve(frameAnswer()), 15_000)) : mountAnswer(),
    );
    const seen = record(openCheckout({ endpoint: ENDPOINT, display: "overlay" }));
    await vi.advanceTimersByTimeAsync(FRAME_READY_TIMEOUT_MS);
    expect(seen).toEqual([{ event: "blocked", payload: { reason: "frame_blocked", display: "overlay" } }]);
    continueButton().click();
    expect(dialog()).toBeNull();
    await vi.advanceTimersByTimeAsync(5_000);
    expect(tab.location.href).toMatch(/flint_display=new_tab#mount_token=ckmt_v1\./);
  });

  it("says blocked once when the route answers with no frame after the button showed, and waits for its click", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    route.reply((request) =>
      request.action === "open" ? new Promise((resolve) => setTimeout(() => resolve(openAnswer()), 15_000)) : mountAnswer(),
    );
    const seen = record(openCheckout({ endpoint: ENDPOINT, display: "overlay" }));
    await vi.advanceTimersByTimeAsync(FRAME_READY_TIMEOUT_MS);
    expect(seen).toEqual([{ event: "blocked", payload: { reason: "frame_blocked", display: "overlay" } }]);
    await vi.advanceTimersByTimeAsync(5_000);
    expect(seen).toHaveLength(1);
    // Nothing leaves on its own: the shell's button is still the way on.
    expect(env.openTab_).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(continueButton());
    continueButton().click();
    await vi.advanceTimersByTimeAsync(0);
    expect(dialog()).toBeNull();
    expect(tab.location.href).toMatch(/flint_display=new_tab#mount_token=ckmt_v1\./);
    expect(seen).toHaveLength(1);
  });

  it("puts the frame back when a slow Checkout starts after the fallback showed", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    route.reply(() => frameAnswer());
    record(openCheckout({ endpoint: ENDPOINT, display: "overlay" }));
    await vi.advanceTimersByTimeAsync(FRAME_READY_TIMEOUT_MS);
    vi.useRealTimers();
    const c = framedCheckout();
    await c.handshake();
    c.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    await settle();
    expect(iframe()!.parentElement!.style.visibility).toBe("");
    expect(document.activeElement).toBe(iframe());
  });

  it("does not time out a frame that said ec.ready", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    route.reply(() => frameAnswer());
    const seen = record(openCheckout({ endpoint: ENDPOINT, display: "overlay" }));
    await vi.advanceTimersByTimeAsync(0);
    const c = framedCheckout();
    void c.handshake();
    await vi.advanceTimersByTimeAsync(FRAME_READY_TIMEOUT_MS * 2);
    expect(seen).toEqual([]);
  });

  it("fires blocked on flint.blocked and offers the next presentation, the same tab when no tab opens", async () => {
    const { seen } = await opened();
    const c = framedCheckout();
    await c.handshake();
    c.notify("flint.blocked", { reason: "wallet_unavailable", suggested_display: "new_tab" });
    await settle();
    expect(seen).toEqual([{ event: "blocked", payload: { reason: "wallet_unavailable", display: "overlay" } }]);
    expect(continueButton().parentElement!.style.display).toBe("block");

    vi.mocked(env.openTab_).mockReturnValue(null);
    continueButton().click();
    await settle();
    expect(dialog()).toBeNull();
    expect(navigate).toHaveBeenCalledWith(expect.stringMatching(/\?flint_protocol=1&flint_display=same_tab#mount_token=ckmt_v1\.t\d+$/));
    expect(seen.at(-1)).toEqual({ event: "blocked", payload: { reason: "popup_blocked", display: "new_tab" } });
  });

  it("goes on to a new tab with the open answer's token when Checkout serves no frame", async () => {
    route.reply(() => openAnswer());
    const seen = record(openCheckout({ endpoint: ENDPOINT, display: "overlay" }));
    await settle();
    expect(seen).toEqual([{ event: "blocked", payload: { reason: "frame_blocked", display: "overlay" } }]);
    expect(dialog()).toBeNull();
    expect(route.requests.map((r) => r.action)).toEqual(["open"]);
    expect(tab.location.href).toMatch(/flint_display=new_tab#mount_token=ckmt_v1\.t\d+$/);
    expect(readRecords()[0]).toMatchObject({ display: "new_tab" });
  });

  it("in a frame with no frame route and no tab, waits for the shell's button", async () => {
    vi.mocked(env.isTopLevel_).mockReturnValue(false);
    vi.mocked(env.openTab_).mockReturnValue(null);
    route.reply((request) => (request.action === "open" ? openAnswer() : mountAnswer()));
    const seen = record(openCheckout({ endpoint: ENDPOINT, display: "overlay" }));
    await settle();
    expect(seen).toEqual([{ event: "blocked", payload: { reason: "frame_blocked", display: "overlay" } }]);
    expect(continueButton()).toBeDefined();
    vi.mocked(env.openTab_).mockReturnValue(tab as unknown as Window);
    continueButton().click();
    await settle();
    expect(tab.location.href).toContain("flint_display=new_tab#mount_token=");
    expect(navigate).not.toHaveBeenCalled();
  });

  it("opens a new tab, not an overlay, from a page inside a frame", async () => {
    vi.mocked(env.isTopLevel_).mockReturnValue(false);
    route.reply(() => frameAnswer());
    openCheckout({ endpoint: ENDPOINT });
    await settle();
    expect(dialog()).toBeNull();
    expect(tab.location.href).toContain("flint_display=new_tab#mount_token=");
  });

  it("shows the shell's button when a blocked new tab waits for a click", async () => {
    vi.mocked(env.isTopLevel_).mockReturnValue(false);
    vi.mocked(env.openTab_).mockReturnValue(null);
    const seen = record(openCheckout({ endpoint: ENDPOINT }));
    await settle();
    expect(seen).toEqual([{ event: "blocked", payload: { reason: "popup_blocked", display: "new_tab" } }]);
    expect(document.activeElement).toBe(continueButton());
    closeButton().click();
    expect(dialog()).toBeNull();
    expect(seen.at(-1)).toEqual({ event: "close", payload: { checkoutSessionId: null, completed: false } });
  });

  it("closes on Escape before the route answers, and ignores the late answer", async () => {
    let answer!: () => void;
    route.reply(() => new Promise((resolve) => (answer = () => resolve(frameAnswer()))));
    const seen = record(openCheckout({ endpoint: ENDPOINT, display: "overlay" }));
    await settle();
    pressEscape();
    expect(dialog()).toBeNull();
    expect(document.activeElement).toBe(payButton);
    answer();
    await settle();
    expect(dialog()).toBeNull();
    expect(seen).toEqual([{ event: "close", payload: { checkoutSessionId: null, completed: false } }]);
  });

  it("unlocks closing when a reloaded frame says ec.ready, since an idle Checkout never says idle", async () => {
    const { seen } = await opened();
    const c = framedCheckout();
    await c.handshake();
    c.notify("flint.payment.change", { checkout_session_id: "cs_1", state: "in_flight" });
    await settle();
    expect(closeButton().style.visibility).toBe("hidden");
    await c.handshake();
    expect(closeButton().style.visibility).toBe("");
    pressEscape();
    expect(dialog()).toBeNull();
    expect(seen.at(-1)).toEqual({ event: "close", payload: { checkoutSessionId: "cs_1", completed: false } });
  });

  it("on a protocol error, unlocks closing and offers a new tab instead of a dead frame", async () => {
    const { seen } = await opened();
    const c = framedCheckout();
    await c.handshake();
    c.notify("flint.payment.change", { checkout_session_id: "cs_1", state: "in_flight" });
    await settle();
    for (let i = 0; i < 2; i++) await c.handshake();
    // A fourth ec.ready in one open fails the handshake; there is no port to answer on.
    frameMessage({ jsonrpc: "2.0", id: 99, method: "ec.ready", params: { protocol: 1 } });
    await settle();
    expect(seen.at(-1)).toEqual({ event: "error", payload: expect.objectContaining({ code: "protocol_error", retryable: false }) });
    expect(closeButton().style.visibility).toBe("");
    expect(continueButton().parentElement!.style.display).toBe("block");
    expect(document.activeElement).toBe(continueButton());
    continueButton().click();
    await settle();
    expect(dialog()).toBeNull();
    expect(tab.location.href).toContain("flint_display=new_tab#mount_token=");
  });

  it("falls back to the same tab when Checkout serves no frame and no tab opens at top level", async () => {
    vi.mocked(env.openTab_).mockReturnValue(null);
    history.replaceState(null, "", "/product?id=5#reviews");
    route.reply(() => openAnswer());
    const seen = record(openCheckout({ endpoint: ENDPOINT, display: "overlay" }));
    await settle();
    expect(seen).toEqual([{ event: "blocked", payload: { reason: "frame_blocked", display: "overlay" } }]);
    expect(dialog()).toBeNull();
    expect(navigate).toHaveBeenCalledWith(expect.stringMatching(/\?flint_protocol=1&flint_display=same_tab#mount_token=ckmt_v1\./));
    expect(readRecords()[0]).toMatchObject({ display: "same_tab", left_for: "same_tab", page_href: "https://shop.example/product?id=5#reviews" });
  });

  it("keeps auto on a new tab opened inside the click until the frame route is on", async () => {
    expect(AUTO_PREFERS_OVERLAY).toBe(false);
    route.reply(() => frameAnswer());
    openCheckout({ endpoint: ENDPOINT });
    expect(env.openTab_).toHaveBeenCalledTimes(1);
    expect(dialog()).toBeNull();
    await settle();
    expect(dialog()).toBeNull();
    expect(tab.location.href).toContain("flint_display=new_tab#mount_token=");
  });

  it("returns the live overlay on a repeat press without calling the route again", async () => {
    const { checkout } = await opened();
    expect(openCheckout({ endpoint: ENDPOINT, display: "overlay" })).toBe(checkout);
    expect(route.requests).toHaveLength(1);
    expect(document.querySelectorAll("[role=dialog]")).toHaveLength(1);
  });

  it("takes the shell down when the route fails, and on destroy without a close event", async () => {
    route.reply(() => ({ status: 503, body: { error: { code: "flint_unavailable", message: "x", retryable: true } } }));
    const seen = record(openCheckout({ endpoint: ENDPOINT, display: "overlay" }));
    expect(dialog()).not.toBeNull();
    await settle();
    expect(dialog()).toBeNull();
    expect(seen.map((s) => s.event)).toEqual(["error"]);
    expect(document.activeElement).toBe(payButton);

    const { checkout, seen: later } = await opened();
    checkout.destroy();
    expect(dialog()).toBeNull();
    expect(main.hasAttribute("inert")).toBe(false);
    expect(later).toEqual([]);
  });

  it("takes the shell down when a repeat press finds the checkout already finished", async () => {
    route.reply(() => completeAnswer());
    const seen = record(openCheckout({ endpoint: ENDPOINT, display: "overlay" }));
    await settle();
    expect(dialog()).toBeNull();
    expect(seen.map((s) => s.event)).toEqual(["complete"]);
  });
});

describe("a payment step from the frame", () => {
  const STEP = `${CHECKOUT_ORIGIN}/checkout/step/payment-returns.withflintpay.com/pendact_01ARZ3NDEKTSV4RRFFQ69G5FAV/e30.c2ln`;

  async function framed() {
    route.reply((request) => (request.action === "open" ? frameAnswer() : mountAnswer()));
    const checkout = openCheckout({ endpoint: ENDPOINT, display: "overlay" });
    const seen = record(checkout);
    await settle();
    const c = framedCheckout();
    await c.handshake();
    c.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    await settle();
    return { checkout, seen, c };
  }

  const rejected = { status: "error", messages: [{ code: "window_open_rejected_error", severity: "recoverable" }] };

  it("sends the top window to the step after answering, and remembers it left for one", async () => {
    history.replaceState(null, "", "/cart?size=m#reviews");
    const { c } = await framed();
    expect(await c.request("flint.navigate_request", { url: STEP })).toEqual({ status: "success" });
    expect(readRecords()[0]).toMatchObject({ left_for: "payment_step", page_href: "https://shop.example/cart?size=m#reviews" });
    // The answer goes first: the page leaves right after.
    expect(navigate).not.toHaveBeenCalled();
    await settle();
    expect(navigate).toHaveBeenCalledWith(STEP);
  });

  it("refuses an address that isn't a step on the frame's origin", async () => {
    const { c } = await framed();
    for (const url of [
      `https://evil.example/checkout/step/payment-returns.withflintpay.com/pendact_01ARZ3NDEKTSV4RRFFQ69G5FAV/e30.c2ln`,
      `${CHECKOUT_ORIGIN}/checkout/cs_1`,
      `${CHECKOUT_ORIGIN}/checkout/stepx/a`,
      "https://shop.example/cart",
      "javascript:alert(1)",
    ]) {
      expect(await c.request("flint.navigate_request", { url }), url).toMatchObject(rejected);
    }
    expect(await c.request("flint.navigate_request", {})).toMatchObject({ error: { code: -32602 } });
    await settle();
    expect(navigate).not.toHaveBeenCalled();
    expect(readRecords()[0]!.left_for).toBeUndefined();
  });

  it("stays when the tab can't keep its checkouts, and says it can't leave and come back", async () => {
    const { c } = await framed();
    vi.stubGlobal("sessionStorage", {
      getItem: () => { throw new DOMException("denied", "SecurityError"); },
      setItem: () => { throw new DOMException("denied", "QuotaExceededError"); },
    });
    try {
      expect(await c.request("flint.navigate_request", { url: STEP })).toMatchObject({
        status: "error",
        messages: [{ code: "not_supported_error", severity: "unrecoverable" }],
      });
      await settle();
      expect(navigate).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("refuses once the checkout ended", async () => {
    const { c } = await framed();
    c.notify("flint.expired", { checkout_session_id: "cs_1", reason: "expired" });
    await settle();
    expect(await c.request("flint.navigate_request", { url: STEP })).toMatchObject(rejected);
  });

  it("forgets the step when Back restores the page with the overlay still up", async () => {
    const { c } = await framed();
    await c.request("flint.navigate_request", { url: STEP });
    await settle();
    window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));
    expect(readRecords()[0]!.left_for).toBeUndefined();
    expect(dialog()).not.toBeNull();
  });

  it("comes back to the page: resumeCheckout reopens the overlay while the payment is open", async () => {
    history.replaceState(null, "", "/cart?size=m#reviews");
    const { c } = await framed();
    await c.request("flint.navigate_request", { url: STEP });
    await settle();
    // The top window left: this page is gone. The relay brings the buyer back with only the session's ID.
    resetRegistryForTests();
    for (const shell of shells) shell.remove_();
    history.replaceState(null, "", "/cart?checkout_session_id=cs_1");
    route.reply(() => frameAnswer());
    const resumed = resumeCheckout({ endpoint: ENDPOINT })!;
    const seen = record(resumed);
    await settle();
    expect(`${location.pathname}${location.search}${location.hash}`).toBe("/cart?size=m#reviews");
    expect(route.requests.at(-1)).toMatchObject({ action: "mount", checkout_session_id: "cs_1" });
    expect(iframe()!.src).toBe(`${FRAME_URL}?flint_protocol=1&flint_display=overlay`);
    const again = framedCheckout();
    expect((await again.handshake()).credential).toMatch(/^ckmt_v1\.t\d+$/);
    again.notify("ec.start", { checkout: { checkout_session_id: "cs_1" } });
    again.notify("ec.complete", { checkout: { checkout_session_id: "cs_1", order_id: "ord_1", completion_outcome: "paid" } });
    await settle();
    expect(seen.map((s) => s.event)).toEqual(["ready", "complete"]);
  });

  it("comes back to the page: resumeCheckout fires complete when Affirm finished the payment", async () => {
    const { c } = await framed();
    await c.request("flint.navigate_request", { url: STEP });
    await settle();
    resetRegistryForTests();
    for (const shell of shells) shell.remove_();
    history.replaceState(null, "", "/cart?checkout_session_id=cs_1");
    route.reply(() => completeAnswer());
    const resumed = resumeCheckout({ endpoint: ENDPOINT })!;
    const seen = record(resumed);
    await settle();
    expect(dialog()).toBeNull();
    expect(seen).toEqual([{ event: "complete", payload: { checkoutSessionId: "cs_1", orderId: "ord_1", outcome: "paid" } }]);
    expect(readRecords()).toEqual([]);
  });
});

describe("resumeCheckout after a payment step", () => {
  it("reopens the overlay with a fresh token", async () => {
    putRecord({
      key: "k",
      checkout_id: "h3Zk5Ugk2oQkLq3bS8kA9w",
      created_at: Date.now(),
      checkout_session_id: "cs_1",
      mount_secret: "ckms_v1.secret",
      display: "overlay",
      left_for: "payment_step",
      page_href: "https://shop.example/cart",
    });
    history.replaceState(null, "", "/cart?checkout_session_id=cs_1");
    route.reply(() => ({ ...frameAnswer(), body: { ...frameAnswer().body, mount_secret: undefined } }));
    const checkout = resumeCheckout({ endpoint: ENDPOINT })!;
    const seen = record(checkout);
    await settle();
    expect(location.search).toBe("");
    expect(iframe()!.src).toBe(`${FRAME_URL}?flint_protocol=1&flint_display=overlay`);
    const c = framedCheckout();
    expect((await c.handshake()).credential).toMatch(/^ckmt_v1\.t\d+$/);
    expect(route.requests.map((r) => r.action)).toEqual(["mount"]);
    expect(readRecords()[0]).toMatchObject({ display: "overlay" });
    expect(readRecords()[0]!.left_for).toBeUndefined();
    expect(seen).toEqual([]);
  });
});
