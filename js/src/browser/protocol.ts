// The page's side of the page to checkout protocol, version 1: JSON-RPC 2.0 over
// postMessage, upgraded to a MessagePort after Checkout's first `ec.ready`.
// Internal names end in `_` so the bundle can shorten them.
import { COMPLETION_OUTCOMES, type CompletionOutcome } from "../contract.js";
import { LIBRARY_NAME, LIBRARY_VERSION } from "../version.js";

/** A reloaded document repeats `ec.ready`; this many repeats without Checkout rendering (`ec.start`) in between is a
    failure. A buyer reloading a checkout that renders each time never reaches it. */
export const MAX_READY_REPEATS = 3;

export interface ProtocolMessage {
  type: string;
  code: string;
  content?: string;
  severity?: "recoverable" | "unrecoverable";
}

/** An error result with one message. */
export const errorAnswer = (code: string, recoverable: boolean, content?: string) => ({
  status: "error" as const,
  messages: [{ type: "error", code, content, severity: recoverable ? "recoverable" as const : "unrecoverable" as const }],
});

export type AuthAnswer = { status: "success"; credential: string } | { status: "error"; messages: ProtocolMessage[] };

export interface ReadyAnswer {
  status: "success";
  locale: string;
  display: "overlay" | "new_tab";
  credential?: string;
}

export interface ChannelHandlers {
  start_(checkoutSessionId: string): void;
  payment_(inFlight: boolean): void;
  complete_(checkout: { checkoutSessionId: string; orderId: string; outcome: CompletionOutcome }, redirectUrl?: string): void;
  error_(messages: ProtocolMessage[], continueUrl?: string): void;
  auth_(): Promise<AuthAnswer>;
  expired_(checkoutSessionId: string, reason: string): void;
  closeRequest_(): void;
  blocked_(reason: string): void;
  /**
   * Checkout asks the page to send its own window to a payment step, an address on
   * Checkout's origin under `/checkout/step/`. `going` when it goes; `refused` when this
   * checkout can't leave that way (only a frame does); `unsupported` when the page could
   * leave but couldn't reopen the checkout on return (its storage is blocked).
   */
  navigate_(url: string): "going" | "refused" | "unsupported";
  protocolError_(message: string): void;
  /**
   * What the second `ec.ready` answer carries besides protocol and library, or an error
   * result when a frame's mount token could not be had.
   */
  ready_(): Promise<ReadyAnswer | Extract<AuthAnswer, { status: "error" }>>;
}

export interface Channel {
  /** True once Checkout has said `ec.ready` from the window this page opened. */
  established_(): boolean;
  detach_(): void;
  /** Tells Checkout the page is closing it. */
  sendClose_(): void;
}

type Rpc = { jsonrpc: "2.0"; id?: string | number; method: string; params?: unknown };
type Bag = Record<string, unknown>;

const RPC = "2.0";
const obj = (value: unknown): Bag | undefined =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as Bag) : undefined;
const str = (value: unknown): string | undefined => (typeof value === "string" && value ? value : undefined);

/** The path every payment step's Checkout address starts with. */
const STEP_PATH = "/checkout/step/";

/** Whether `url` is a payment step's Checkout address on `origin`. */
export function isStepAddress(url: string, origin: string): boolean {
  try {
    const address = new URL(url);
    return address.origin === origin && address.pathname.startsWith(STEP_PATH)
      && !address.username && !address.password;
  } catch {
    return false;
  }
}

function asRpc(data: unknown): Rpc | undefined {
  const m = obj(data) as Rpc | undefined;
  return m && m.jsonrpc === RPC && typeof m.method === "string"
    && (m.id === undefined || typeof m.id === "string" || typeof m.id === "number")
    ? m
    : undefined;
}

export function connect(target: Window, origin: string, h: ChannelHandlers): Channel {
  let port: MessagePort | undefined;
  let readies = 0;
  // `ec.ready`s since Checkout last rendered: restarts that never got the buyer a checkout.
  let unrendered = 0;
  // Whether this document (the port its `ec.ready` opened) has said `ec.start`. Checkout can say it again from the
  // same document (React running an effect twice, a part of the page mounting again); `ready` fires once per document.
  let started = false;
  let attached = true;

  const closePort = () => {
    if (port) {
      port.onmessage = null;
      port.close();
      port = undefined;
    }
  };
  const detach = () => {
    if (!attached) return;
    attached = false;
    window.removeEventListener("message", onWindowMessage);
    closePort();
  };
  const send = (message: Bag) => port?.postMessage({ jsonrpc: RPC, ...message });

  function onWindowMessage(event: MessageEvent): void {
    // Only the window this page opened, from the origin it opened.
    if (event.source !== target || event.origin !== origin) return;
    const m = asRpc(event.data);
    if (m?.method !== "ec.ready" || m.id === undefined) return;
    readies++;
    if (++unrendered > MAX_READY_REPEATS) {
      detach();
      h.protocolError_("Checkout restarted too many times.");
      return;
    }
    const channel = new MessageChannel();
    closePort();
    started = false;
    port = channel.port1;
    port.onmessage = (e) => {
      const message = asRpc(e.data);
      if (message) void handle(message);
    };
    target.postMessage({ jsonrpc: RPC, id: m.id, result: { status: "success", upgrade: { port: channel.port2 } } }, origin, [channel.port2]);
  }

  async function handle(m: Rpc): Promise<void> {
    const p = obj(m.params) ?? {};
    const id = m.id;
    const reply = (result: unknown) => void (id !== undefined && send({ id, result }));
    const fail = (code: number, message: string) => void (id !== undefined && send({ id, error: { code, message } }));
    const invalid = () => fail(-32602, "Invalid params");
    switch (m.method) {
      case "ec.ready": {
        const answer = await h.ready_();
        if (answer.status === "error") return reply(answer);
        reply({
          status: "success",
          protocol: 1,
          locale: answer.locale,
          display: answer.display,
          library: { name: LIBRARY_NAME, version: LIBRARY_VERSION },
          ...(answer.credential ? { credential: answer.credential } : {}),
        });
        return;
      }
      case "ec.start": {
        const session = str(obj(p.checkout)?.checkout_session_id);
        if (!session) return invalid();
        unrendered = 0;
        if (started) return;
        started = true;
        return h.start_(session);
      }
      case "flint.payment.change":
        return p.state === "in_flight" || p.state === "idle" ? h.payment_(p.state === "in_flight") : invalid();
      case "ec.complete": {
        const c = obj(p.checkout);
        const session = str(c?.checkout_session_id);
        const orderId = str(c?.order_id);
        const outcome = c?.completion_outcome as CompletionOutcome;
        if (!session || !orderId || !COMPLETION_OUTCOMES.includes(outcome)) return invalid();
        return h.complete_({ checkoutSessionId: session, orderId, outcome }, str(p.redirect_url));
      }
      case "ec.error": {
        const e = obj(p.error);
        const messages = (Array.isArray(e?.messages) ? e.messages : [])
          .filter((x): x is ProtocolMessage => !!str(obj(x)?.code));
        return h.error_(messages, str(e?.continue_url));
      }
      case "ec.auth": {
        if (id === undefined) return;
        let answer: AuthAnswer;
        try {
          answer = await h.auth_();
        } catch {
          answer = errorAnswer("internal_error", true);
        }
        reply(answer);
        return;
      }
      case "flint.expired": {
        const session = str(p.checkout_session_id);
        return session ? h.expired_(session, str(p.reason) ?? "expired") : undefined;
      }
      case "flint.close_request":
        return h.closeRequest_();
      case "flint.blocked":
        return h.blocked_(str(p.reason) ?? "blocked");
      case "flint.navigate_request": {
        // Only a payment step's Checkout address, on the origin this page opened: the
        // relay behind it sends the buyer to the provider and back to this page.
        const url = str(p.url);
        if (!url) return invalid();
        const outcome = isStepAddress(url, origin) ? h.navigate_(url) : "refused";
        reply(outcome === "going" ? { status: "success" }
          // Asking again can't help: Checkout offers another way to pay.
          : outcome === "unsupported" ? errorAnswer("not_supported_error", false)
          : errorAnswer("window_open_rejected_error", true));
        return;
      }
      default:
        fail(-32601, "Method not found");
    }
  }

  window.addEventListener("message", onWindowMessage);
  return {
    established_: () => readies > 0,
    detach_: detach,
    sendClose_: () => send({ method: "flint.close" }),
  };
}
