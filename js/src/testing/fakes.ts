// Fakes for the browser tests: a route served from a handler, a tab the page opened,
// and Checkout's side of the protocol over that tab.
import { vi } from "vitest";
import type { RouteRequest } from "../contract.js";

export const CHECKOUT_ORIGIN = "https://checkout.flint.test";
export const MOUNT_URL = `${CHECKOUT_ORIGIN}/checkout/mount/ckmp_v1.path`;
export const FRAME_URL = `${CHECKOUT_ORIGIN}/checkout/frame/ckmp_v1.path`;

export type RouteReply = { status: number; body: unknown; headers?: Record<string, string> } | "unreachable";

export interface FakeRoute {
  requests: RouteRequest[];
  headers: Record<string, string>[];
  reply: (fn: (request: RouteRequest) => RouteReply | Promise<RouteReply>) => void;
}

export function fakeRoute(): FakeRoute {
  let handler: (request: RouteRequest) => RouteReply | Promise<RouteReply> = () => ({ status: 500, body: {} });
  const route: FakeRoute = {
    requests: [],
    headers: [],
    reply: (fn) => {
      handler = fn;
    },
  };
  vi.stubGlobal("fetch", vi.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
    const request = JSON.parse(String(init?.body)) as RouteRequest;
    route.requests.push(request);
    route.headers.push({ ...(init?.headers as Record<string, string>) });
    const reply = await handler(request);
    if (reply === "unreachable") throw new TypeError("Failed to fetch");
    return new Response(JSON.stringify(reply.body), {
      status: reply.status,
      headers: { "content-type": "application/json", ...reply.headers },
    });
  }));
  return route;
}

let tokens = 0;
export function openAnswer(overrides: Record<string, unknown> = {}) {
  tokens += 1;
  return {
    status: 200,
    body: {
      status: "open",
      checkout_session_id: "cs_1",
      mount_secret: "ckms_v1.secret",
      mount: { token: `ckmt_v1.t${tokens}`, expires_at: "2026-12-11T18:02:00Z", mount_url: MOUNT_URL },
      ...overrides,
    },
  } as const;
}

/** An open answer whose mint carries a `frame_url`, as once the frame route serves. */
export function frameAnswer(overrides: Record<string, unknown> = {}) {
  const answer = openAnswer(overrides);
  const body = answer.body as Record<string, any>;
  return { status: 200, body: { ...body, mount: { ...body.mount, frame_url: FRAME_URL } } };
}

export function mountAnswer(overrides: Record<string, unknown> = {}) {
  const answer = openAnswer(overrides);
  const { mount_secret: _secret, ...body } = answer.body as Record<string, unknown>;
  return { status: 200, body };
}

export const completeAnswer = (outcome = "paid") => ({
  status: 200,
  body: { status: "complete", checkout_session_id: "cs_1", order_id: "ord_1", outcome },
});

export const endedAnswer = (reason = "expired") => ({
  status: 200,
  body: { status: "ended", checkout_session_id: "cs_1", reason },
});

export class FakeTab {
  closed = false;
  location = { href: "about:blank" };
  postMessage = vi.fn();
  focus = vi.fn();
  close(): void {
    this.closed = true;
  }
}

/** Dispatches a window message as if `source` sent it from `origin`. */
export function windowMessage(data: unknown, source: unknown, origin = CHECKOUT_ORIGIN): void {
  const event = new MessageEvent("message", { data, origin });
  Object.defineProperty(event, "source", { value: source });
  window.dispatchEvent(event);
}

/** Checkout's end of the channel: runs the handshake and sends messages over the port. */
export class FakeCheckout {
  port: MessagePort | undefined;
  received: unknown[] = [];
  private nextId = 1;
  private waiting = new Map<number, (result: unknown) => void>();

  /** `tab` is the window the page opened: a FakeTab, or a frame's window with a spied postMessage. */
  constructor(private readonly tab: Pick<FakeTab, "postMessage">) {}

  /** Steps 1 to 4 of the handshake. Resolves with the page's second answer. */
  async handshake(origin = CHECKOUT_ORIGIN): Promise<Record<string, unknown>> {
    const id = this.nextId++;
    const calls = this.tab.postMessage.mock.calls.length;
    windowMessage({ jsonrpc: "2.0", id, method: "ec.ready", params: { protocol: 1, delegate: [], auth: { type: "flint_mount_token" } } }, this.tab, origin);
    const call = this.tab.postMessage.mock.calls[calls];
    if (!call) throw new Error("the page did not answer ec.ready");
    const [message, targetOrigin, transfer] = call as [{ id: number; result: { upgrade: { port: MessagePort } } }, string, MessagePort[]];
    if (targetOrigin !== origin || message.id !== id || transfer[0] !== message.result.upgrade.port) {
      throw new Error("bad upgrade answer");
    }
    this.port?.close();
    this.port = message.result.upgrade.port;
    this.port.onmessage = (event: MessageEvent) => {
      this.received.push(event.data);
      const data = event.data as { id?: number; result?: unknown; error?: unknown };
      if (data.id !== undefined) this.waiting.get(data.id)?.(data.result ?? { error: data.error });
    };
    return (await this.request("ec.ready", { protocol: 1, delegate: [], auth: { type: "flint_mount_token" } })) as Record<string, unknown>;
  }

  request(method: string, params: unknown): Promise<unknown> {
    const id = this.nextId++;
    return new Promise((resolve) => {
      this.waiting.set(id, resolve);
      this.port?.postMessage({ jsonrpc: "2.0", id, method, params });
    });
  }

  notify(method: string, params: unknown): void {
    this.port?.postMessage({ jsonrpc: "2.0", method, params });
  }

  close(): void {
    this.port?.close();
  }
}

/** Lets pending promises, microtasks and port messages run. */
export async function settle(times = 5): Promise<void> {
  for (let i = 0; i < times; i++) await new Promise((resolve) => setTimeout(resolve, 0));
}
