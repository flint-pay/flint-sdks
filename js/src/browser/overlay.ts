// The overlay shell: one fixed frame over the page that Checkout lays itself out in,
// with the page behind it locked and inert, focus held inside, and a close control.
// Styles are set through the CSSOM, never a <style> element or style attribute, so a
// page whose CSP limits styles needs no new entry. Internal names end in `_`.

/** @internal */
export const FRAME_READY_TIMEOUT_MS = 10_000;

export interface Shell {
  /** Puts Checkout's frame in the shell and returns its window. */
  frame_(src: string): Window;
  /** Checkout can take input: hide the fallback and move focus into it. */
  started_(): void;
  /** Checkout cannot continue here: hide the frame and offer a new tab. */
  fallback_(): void;
  /**
   * While a payment is in flight the close control would do nothing, so it goes, and its
   * corner belongs to the frame: a bank's challenge there puts its own cancel in it.
   */
  busy_(inFlight: boolean): void;
  /** Takes the shell away and gives the page back its scroll, input and focus. */
  remove_(): void;
}

const TOP = "2147483647";

// Open shells, topmost last. The page is locked when the first opens and given back
// when the last goes; a shell under another is inert and ignores Escape.
const stack: HTMLElement[] = [];
let restorePage: (() => void) | undefined;

function lockPage(): () => void {
  const html = document.documentElement;
  const body = document.body;
  const saved: [string, string, string] = [html.style.overflow, body.style.overflow, body.style.paddingRight];
  const gutter = innerWidth - html.clientWidth;
  html.style.overflow = body.style.overflow = "hidden";
  if (gutter > 0) body.style.paddingRight = `calc(${getComputedStyle(body).paddingRight} + ${gutter}px)`;
  const inerted = [...body.children].filter((child) => !child.hasAttribute("inert"));
  for (const child of inerted) child.setAttribute("inert", "");
  return () => {
    for (const child of inerted) child.removeAttribute("inert");
    [html.style.overflow, body.style.overflow, body.style.paddingRight] = saved;
  };
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, css: string, parent?: HTMLElement): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.style.cssText = css;
  parent?.append(node);
  return node;
}

// Fills the viewport, measured in dynamic viewport units so a phone's toolbars never
// cover it. Browsers without them keep the first declaration.
const FILL = "position:fixed;top:0;left:0;width:100vw;width:100dvw;height:100vh;height:100dvh;margin:0;padding:0;border:0;";
// Inside the phone's safe areas when the page draws under them (`viewport-fit=cover`).
const SAFE = "top:env(safe-area-inset-top,0px);right:env(safe-area-inset-right,0px);bottom:env(safe-area-inset-bottom,0px);left:env(safe-area-inset-left,0px);";
const BUTTON = "font:500 16px/1.25 system-ui,sans-serif;cursor:pointer;";

export function openShell(onClose: () => void, onContinue: () => void): Shell {
  const opener = document.activeElement as HTMLElement | null;
  const root = el("div",
    `${FILL}z-index:${TOP};overscroll-behavior:contain;background:rgba(15,23,42,.55);color-scheme:normal;`);
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", "Checkout");
  root.setAttribute("aria-busy", "true");
  root.tabIndex = -1;

  // Tab past either end comes back around. Checkout's frame is another origin, so its
  // last field hands focus to the end sentinel and the first to the start one.
  const sentinel = () => {
    const s = el("div", "position:fixed;width:1px;height:1px;overflow:hidden;", root);
    s.tabIndex = 0;
    return s;
  };
  const start = sentinel();
  const close = el("button",
    `${BUTTON}position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);right:calc(env(safe-area-inset-right,0px) + 12px);`
      + "z-index:2;width:44px;height:44px;padding:0;border:0;border-radius:22px;background:rgba(15,23,42,.72);color:#fff;font-size:24px;line-height:44px;",
    root);
  close.type = "button";
  close.setAttribute("aria-label", "Close checkout");
  close.textContent = "×";
  // Until Checkout starts or the fallback shows: under the frame, which covers it once Checkout draws.
  const loading = el("p",
    "position:absolute;top:50%;left:16px;right:16px;margin:0;transform:translateY(-50%);text-align:center;color:#fff;font:500 16px/1.5 system-ui,sans-serif;",
    root);
  loading.setAttribute("role", "status");
  loading.textContent = "Loading checkout…";
  // An absolutely placed iframe keeps its 300 by 150 default size, so a box takes the insets.
  const box = el("div", `position:absolute;${SAFE}z-index:1;`, root);
  const frame = el("iframe", "display:block;width:100%;height:100%;border:0;background:transparent;", box);
  frame.title = "Checkout";
  // What Checkout uses in the frame: wallets (payment), test mode's copy buttons (clipboard-write) and "stores near
  // me" for pickup (geolocation). Each still asks the buyer, and the page's own Permissions-Policy can withhold it.
  frame.setAttribute("allow", "payment; clipboard-write; geolocation");
  const panel = el("div",
    "position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1;box-sizing:border-box;width:min(360px,calc(100% - 32px));"
      + "padding:24px;border-radius:12px;background:#fff;color:#0f172a;text-align:center;font:400 16px/1.5 system-ui,sans-serif;display:none;",
    root);
  el("p", "margin:0 0 16px;", panel).textContent = "Checkout can't open in this window.";
  const proceed = el("button",
    `${BUTTON}width:100%;min-height:44px;padding:10px 16px;border:0;border-radius:8px;background:#0f172a;color:#fff;`, panel);
  proceed.type = "button";
  proceed.textContent = "Continue in a new tab";
  const end = sentinel();

  close.onclick = onClose;
  proceed.onclick = onContinue;
  // What takes focus inside the shell: the frame, or the fallback's button when it shows.
  const content = () => (panel.style.display === "none" ? frame : proceed);
  const closeShown = () => close.style.visibility !== "hidden";
  start.onfocus = () => content().focus();
  end.onfocus = () => (closeShown() ? close : content()).focus();
  const onKey = (event: KeyboardEvent) => {
    if (event.key === "Escape" && stack.at(-1) === root) {
      event.preventDefault();
      onClose();
    }
  };
  document.addEventListener("keydown", onKey, true);

  // The rest of the page: no scrolling and no input until the last shell goes. A shell
  // the page removed itself (a framework replacing the body) no longer counts.
  for (let i = stack.length - 1; i >= 0; i--) if (!stack[i]!.isConnected) stack.splice(i, 1);
  if (!stack.length) {
    restorePage?.();
    restorePage = lockPage();
  }
  stack.at(-1)?.setAttribute("inert", "");
  stack.push(root);
  const body = document.body;
  body.append(root);
  root.focus({ preventScroll: true });

  let removed = false;
  return {
    frame_(src) {
      frame.src = src;
      return frame.contentWindow as Window;
    },
    started_() {
      root.removeAttribute("aria-busy");
      loading.remove();
      panel.style.display = "none";
      box.style.visibility = "";
      const active = document.activeElement;
      if (active === root || active === body || active === proceed) frame.focus();
    },
    fallback_() {
      root.removeAttribute("aria-busy");
      loading.remove();
      box.style.visibility = "hidden";
      panel.style.display = "block";
      proceed.focus();
    },
    busy_(inFlight) {
      // Hidden, not just disabled: out of sight, out of hit-testing, out of the tab order and
      // the accessibility tree. The dialog keeps its label and the frame stays reachable.
      if (inFlight === !closeShown()) return;
      close.style.visibility = inFlight ? "hidden" : "";
      if (inFlight && document.activeElement === close) content().focus();
    },
    remove_() {
      if (removed) return;
      removed = true;
      document.removeEventListener("keydown", onKey, true);
      root.remove();
      const at = stack.indexOf(root);
      if (at >= 0) stack.splice(at, 1);
      if (!stack.length) {
        restorePage?.();
        restorePage = undefined;
      } else if (at === stack.length) {
        stack.at(-1)!.removeAttribute("inert");
      }
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    },
  };
}
