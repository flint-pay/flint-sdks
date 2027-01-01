import { FlintError, invalid, type FlintErrorFields } from "./error.js";
import { streamEvents } from "./events.js";
import { bounded, delay, limit, retryDelay } from "./timing.js";
import type { Events, FlintOptions, Page, RawRequestOptions, RequestOptions, ResponseInfo, Result } from "./types.js";
import { encodeParams, findOperation, operation, pathFromArgs, userAgent, type Operation, type Table } from "./wire.js";
import { Webhooks, type EventChanges } from "./webhooks.js";

export { operation };
const invoke = Symbol("invoke");
const defaultOrigin = "https://api.withflintpay.com";
const maxDeadlineMs = 60 * 60 * 1000;
const managed = ["authorization", "flint-version", "idempotency-key"];
const merchants = new WeakSet<object>();

/** @internal Only the partner entry point binds a client to an install. */
export function bindMerchant<T extends object>(client: T): T {
  merchants.add(client);
  return client;
}

type Reply = { data: unknown; response: ResponseInfo };
type Prepared = {
  op: Operation;
  url: URL;
  body: string | undefined;
  options: RawRequestOptions;
  headers: Headers;
  key: string | undefined;
  safeRetry: boolean;
  retries: number;
  timeout: number;
  deadline: number;
  budget: number;
};
type ServerError = {
  code: string;
  type?: string;
  doc_url?: string;
  error_source?: string;
  request_id?: string;
  message?: string;
  param?: string;
  outcome?: unknown;
  remediation?: { retry?: FlintErrorFields["retry"]; next_steps?: string };
};

function result(reply: Promise<Reply>): Result<unknown> {
  const value = reply.then(r => r.data) as Result<unknown>;
  value.withResponse = () => {
    // The derived promise and the metadata promise share one HTTP request.
    value.catch(() => {});
    return reply;
  };
  return value;
}

export function bind(proto: object, table: Table) {
  for (const [resource, ops] of Object.entries(table)) {
    Object.defineProperty(proto, resource, {
      get(this: Client<unknown>) {
        const value = Object.fromEntries(Object.entries(ops).map(([name, op]) => [
          name, (...args: unknown[]) => this[invoke](op, args),
        ]));
        Object.defineProperty(this, resource, { value, enumerable: true });
        return value;
      },
    });
  }
}

export class Client<Event> {
  readonly baseUrl: string;
  readonly apiVersion: string;
  readonly webhooks: Webhooks<Event>;
  readonly #settings: FlintOptions;
  readonly #defaults: RequestOptions;
  readonly #operations: Table;

  constructor(
    options: FlintOptions | string,
    apiVersion: string,
    operations: Table,
    eventChanges: EventChanges,
    defaults: RequestOptions = {},
  ) {
    if (options == null) throw invalid("Omit the argument to use FLINT_API_KEY.");
    const settings = typeof options === "string" ? { apiKey: options } : { ...options };
    if (Object.hasOwn(settings, "apiKey") && settings.apiKey !== null &&
        typeof settings.apiKey !== "function" && !usableToken(settings.apiKey)) {
      throw invalid("Pass a nonempty API key, null, or a function that provides a key.");
    }
    try {
      const base = new URL(settings.baseUrl ?? defaultOrigin);
      if (!["http:", "https:"].includes(base.protocol) || base.username || base.password || base.search || base.hash) {
        throw invalid("baseUrl must be an HTTP URL without credentials, a query, or a fragment.");
      }
      this.baseUrl = base.href.replace(/\/+$/, "");
    } catch {
      throw invalid("baseUrl must be an HTTP URL without credentials, a query, or a fragment.");
    }
    this.apiVersion = apiVersion;
    this.#settings = settings;
    this.#defaults = defaults;
    this.#operations = operations;
    this.webhooks = new Webhooks<Event>(
      webhookIssuer(settings.webhookIssuer), apiVersion, settings.fetch ?? globalThis.fetch, eventChanges,
      async id => {
        // Leave room for the JWKS fetch and the handler in Flint's ten-second window.
        const deadlineMs = Math.min(3_000, defaults.deadlineMs ?? settings.deadlineMs ?? Infinity);
        const { data, response } = await this.request<{ data?: unknown }>(
          "GET", `/v1/webhook-events/${encodeURIComponent(id)}`, undefined, { deadlineMs },
        ).withResponse();
        return { event: data?.data, headers: response.headers };
      },
    );
  }

  with(options: RequestOptions): this {
    const { apiVersion: _apiVersion, ...defaults } = options as RawRequestOptions;
    const client = new Client<Event>(
      this.#settings, this.apiVersion, this.#operations, this.webhooks.changes,
      mergeOptions(this.#defaults, defaults, merchants.has(this)),
    );
    Object.setPrototypeOf(client, Object.getPrototypeOf(this));
    return (merchants.has(this) ? bindMerchant(client) : client) as this;
  }

  /** Return the entire parsed response body. A redirect raises FlintError. */
  request<T = unknown>(method: string, path: string, params?: object, options: RawRequestOptions = {}): Result<T> {
    return result((async () => {
      const started = performance.now();
      let call: Prepared;
      try {
        if (!path.startsWith("/") || path.startsWith("//") || /[\\#]/.test(path) || /[\x00-\x20]/.test(path)) {
          throw invalid("Use an API path starting with one slash, without a fragment.");
        }
        const url = new URL(this.baseUrl + path);
        const basePath = new URL(this.baseUrl).pathname.replace(/\/$/, "");
        if (!url.pathname.startsWith(basePath + "/")) throw invalid("The API path must stay within baseUrl.");
        const pathname = url.pathname.slice(basePath.length).replace(/%[\da-f]{2}/gi, token => {
          const value = String.fromCharCode(Number.parseInt(token.slice(1), 16));
          return /[\w.~\-]/.test(value) ? value : token;
        });
        const verb = method.toUpperCase();
        if (!/^[A-Z]+$/.test(verb) || ["CONNECT", "TRACE", "TRACK"].includes(verb)) throw invalid("Invalid HTTP method.");
        const known = findOperation(this.#operations, verb, pathname);
        const op = known ? { ...known, path, raw: true } : {
          method: verb, path, raw: true, allowEmpty: true,
          body: verb === "GET" || verb === "HEAD" || verb === "DELETE" ? undefined : "json" as const,
        };
        call = this.#prepare(op, url, params, options, started, !known, options.apiVersion);
      } catch (error) {
        throw local(error);
      }
      return this.#send(call);
    })()) as Result<T>;
  }

  [invoke](op: Operation, args: unknown[]): unknown {
    const prepare = (started: number) => {
      try {
        const { path, used } = pathFromArgs(op, args);
        const url = new URL(this.baseUrl + path);
        if (op.result === "url") {
          encodeParams(op, url, args[used]);
          return url.href;
        }
        return this.#prepare(op, url, args[used], (args[used + 1] ?? {}) as RequestOptions, started);
      } catch (error) {
        throw local(error);
      }
    };
    if (op.result === "url") return prepare(performance.now());
    if (op.result === "events") {
      const client = this;
      const open = async () => {
        const call = prepare(performance.now()) as Prepared;
        const reply = await client.#send(call);
        return {
          data: streamEvents(reply.data as ReadableStream<Uint8Array>, reply.response, call.options.signal),
          response: reply.response,
        };
      };
      let opened: ReturnType<typeof open> | undefined;
      const withResponse = () => opened ??= open();
      const events: Events = {
        withResponse,
        async *[Symbol.asyncIterator]() {
          yield* (await withResponse()).data;
        },
      };
      return events;
    }
    let call: Prepared;
    const pending = (async () => {
      call = prepare(performance.now()) as Prepared;
      return this.#send(call);
    })();
    const value = result(pending);
    if (op.result === "page") {
      const client = this;
      return Object.assign(value, {
        async *[Symbol.asyncIterator]() {
          let reply = await value.withResponse();
          const url = new URL(call.url);
          const seen = new Set([url.searchParams.get("page_token")]);
          while (true) {
            const page = reply.data as Page<unknown, unknown>;
            const data = page?.data;
            const items = op.pageItems ? (data as Record<string, unknown> | undefined)?.[op.pageItems] : data;
            if (!Array.isArray(items)) throw pageError("The response has no page items.", reply.response);
            yield* items;
            const next = page.next_page_token;
            if (next === undefined || next === null || next === "") return;
            if (typeof next !== "string" || seen.has(next)) throw pageError("Flint returned an invalid or repeated page token.", reply.response);
            seen.add(next);
            url.searchParams.set("page_token", next);
            reply = await client.#send({ ...call, url, deadline: performance.now() + call.budget });
          }
        },
      });
    }
    return value;
  }

  #prepare(op: Operation, url: URL, params: unknown, given: RequestOptions, start: number, unknown = false, apiDate = this.apiVersion): Prepared {
    const options = mergeOptions(this.#defaults, given, merchants.has(this));
    if (options.signal?.aborted) throw unsent("request_cancelled", "The call was cancelled before sending.");
    const headers = new Headers(options.headers);
    if (managed.some(name => headers.has(name))) throw invalid("Use the request options for credentials, API version, and idempotency.");
    const body = encodeParams(op, url, params);
    if (body !== undefined) headers.set("Content-Type", op.body === "form" ? "application/x-www-form-urlencoded" : "application/json");
    headers.set("Accept", op.result === "blob" ? "application/pdf" : op.result === "events" ? "text/event-stream" : "application/json");
    headers.set("Flint-Version", apiDate);
    const agent = headers.get("User-Agent");
    headers.set("User-Agent", agent ? `${agent} ${userAgent}` : userAgent);
    for (const [name, value] of [
      ["Flint-Merchant-Id", options.merchantId], ["Flint-Mode", options.mode], ["Flint-Sandbox-Id", options.sandboxId],
    ] as const) {
      if (value !== undefined) headers.set(name, value);
    }
    let key = options.idempotencyKey;
    if (op.key === "required" && key === undefined) throw invalid("Save an idempotencyKey for this business action before sending.");
    if (op.key === "optional" && key === undefined) key = crypto.randomUUID();
    if (key !== undefined) headers.set("Idempotency-Key", keyHeader(key));
    const read = isRead(op);
    const safeRetry = op.method === "GET" || Boolean(key && (op.key || (unknown && given.idempotencyKey && given.maxRetries !== undefined)));
    const retries = limit(options.maxRetries ?? this.#settings.maxRetries ?? 2, "maxRetries");
    const timeout = limit(options.timeoutMs ?? this.#settings.timeoutMs ?? (read ? 30_000 : 150_000), "timeoutMs");
    const budget = limit(options.deadlineMs ?? this.#settings.deadlineMs ?? (read ? 60_000 : 300_000), "deadlineMs", maxDeadlineMs);
    return { op, url, body, options, headers, key, safeRetry, retries, timeout, deadline: start + budget, budget };
  }

  #credential(call: Prepared) {
    if (call.op.anonymous) return null;
    const source = call.options.token ?? this.#settings.apiKey;
    if (source !== undefined) return source;
    const process = (globalThis as { process?: { env?: Record<string, string> } }).process;
    const key = process?.env?.FLINT_API_KEY;
    if (!usableToken(key)) {
      throw unsent("credential_error", "Set FLINT_API_KEY on the server or pass apiKey. For calls that need no credential, pass apiKey: null.");
    }
    return key;
  }

  async #send(call: Prepared): Promise<Reply> {
    const read = isRead(call.op);
    const userSignal = call.options.signal;
    const dispatch = this.#settings.fetch ?? globalThis.fetch;
    const source = this.#credential(call);
    let uncertain = false;
    let unanswered = false;
    let failure: FlintError | undefined;
    let credentialsReady = false;
    for (let attempt = 0; ; attempt++) {
      if (userSignal?.aborted) throw interrupted("request_cancelled", failure);
      const remaining = call.deadline - performance.now();
      if (remaining <= 0) throw interrupted("deadline_exceeded", failure);
      const controller = new AbortController();
      const deadline = remaining <= call.timeout;
      const timer = setTimeout(() => controller.abort(), Math.min(call.timeout, remaining));
      if (call.timeout === 0) controller.abort();
      const signal = userSignal ? AbortSignal.any([userSignal, controller.signal]) : controller.signal;
      let meta: ResponseInfo | undefined;
      let lastHeaders: Headers | undefined;
      // A download can get a second answer after Flint's redirect.
      const send: typeof dispatch = async (url, init) => {
        const response = await dispatch(url, init);
        lastHeaders = response.headers;
        return response;
      };
      let inFlight = false;
      let credentialFailed = false;
      try {
        const reply = await bounded(async () => {
          if (!credentialsReady && source !== null) {
            try {
              const token = typeof source === "function" ? await source() : source;
              if (!usableToken(token)) throw invalid("The API key provider must return a nonempty credential.");
              call.headers.set("Authorization", `Bearer ${token}`);
            } catch (error) {
              credentialFailed = true;
              throw error;
            }
            // Resolve once so a retry cannot cross an idempotency namespace.
            credentialsReady = true;
          }
          signal.throwIfAborted();
          if (performance.now() >= call.deadline) throw new ReplyFailure("deadline_exceeded");
          inFlight = true;
          const response = await send(call.url.href, {
            method: call.op.method, headers: new Headers(call.headers), body: call.body,
            signal, redirect: "manual", credentials: "omit",
          });
          meta = responseInfo(response, call.key);
          return await readReply(call, response, meta, send, signal);
        }, signal);
        return reply;
      } catch (error) {
        if (credentialFailed && error instanceof FlintError && error.code === "credential_error" && error.outcome === "not_applied") throw error;
        const code = userSignal?.aborted ? "request_cancelled"
          : controller.signal.aborted ? deadline ? "deadline_exceeded" : "request_timeout"
          : credentialFailed ? "credential_error"
          : error instanceof ReplyFailure ? error.code : "connection_error";
        const envelope = error instanceof ReplyFailure ? error.envelope : undefined;
        if (!read && inFlight) {
          // A later refusal cannot settle an earlier attempt still in flight.
          uncertain = envelope?.outcome !== "not_applied" || (uncertain && !meta?.replayed);
          unanswered = uncertain && (unanswered || !envelope);
        }
        const advice = envelope ? retryAdvice(envelope.remediation?.retry)
          : inFlight && (!meta || retryProxyResponse(meta.status) ||
            (meta.status >= 200 && meta.status < 300 && code !== "unexpected_content_type") || code === "download_error") ? "same_request" : "none";
        const retry = !envelope && (!call.safeRetry || userSignal?.aborted) ? "none" : advice;
        failure = new FlintError(safeMessage(call, envelope?.message) || failureMessage(code, meta), {
          code, outcome: uncertain ? "unknown" : "not_applied", retry, status: meta?.status,
          unanswered, headers: lastHeaders ?? failure?.headers,
          requestId: envelope?.request_id ?? meta?.requestId, idempotencyKey: inFlight ? call.key : failure?.idempotencyKey,
          param: stringField(envelope?.param),
          nextSteps: stringField(envelope?.remediation?.next_steps),
          error: error instanceof ReplyFailure ? error.payload : undefined,
        });
      } finally {
        clearTimeout(timer);
      }
      if (!call.safeRetry || failure.retry !== "same_request" || attempt >= call.retries || controller.signal.aborted && deadline) throw failure;
      const left = call.deadline - performance.now();
      const wait = retryDelay(lastHeaders, attempt, left);
      if (wait >= left) throw failure;
      try {
        await delay(wait, userSignal);
      } catch {
        throw interrupted("request_cancelled", failure);
      }
    }
  }
}

function usableToken(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "" && !/[\r\n\x00]/.test(value);
}

function keyHeader(key: string) {
  const trimmed = typeof key === "string" ? key.replace(/^[ \t]+|[ \t]+$/g, "") : "";
  if (!trimmed || trimmed.length > 255 || /[^\x20-\x7E]/.test(trimmed)) {
    throw invalid("idempotencyKey must contain 1 to 255 printable ASCII characters. Encode other text first with encodeURIComponent.");
  }
  return trimmed;
}

function mergeOptions(base: RequestOptions, given: RequestOptions, bound: boolean): RequestOptions {
  if (bound) {
    given = { ...given };
    const headers = new Headers(given.headers);
    if (["token", "merchantId", "mode", "sandboxId"].some(key => Object.hasOwn(given, key)) ||
        ["authorization", "flint-merchant-id", "flint-mode", "flint-sandbox-id"].some(key => headers.has(key))) {
      throw invalid("A merchant client's credential, merchant, mode and sandbox are fixed.");
    }
    given.headers = headers;
  }
  if (Object.hasOwn(given, "token") && !usableToken(given.token)) throw invalid("token must be a nonempty credential.");
  const overrides = Object.fromEntries(Object.entries(given).filter(([, value]) => value !== undefined));
  if (!base.headers || !given.headers) return { ...base, ...overrides };
  const headers = new Headers(base.headers);
  new Headers(given.headers).forEach((value, key) => headers.set(key, value));
  return { ...base, ...overrides, headers };
}

function isRead(op: Operation) {
  return op.method === "GET" || op.method === "HEAD";
}

function rawResult(op: Operation, response: Response): Operation["result"] {
  if (response.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() === "application/json") return "json";
  return op.result === "blob" || op.result === "events" || op.result === "void" ? op.result : "json";
}

function responseInfo(response: Response, key: string | undefined): ResponseInfo {
  return {
    status: response.status,
    headers: response.headers,
    requestId: requestId(response.headers.get("X-Request-Id")),
    warnings: [],
    apiVersion: response.headers.get("Flint-Version") ?? undefined,
    replayed: response.headers.get("Idempotency-Replayed") === "true",
    idempotencyKey: key,
  };
}

class ReplyFailure extends Error {
  constructor(readonly code: string, readonly envelope?: ServerError, readonly payload: unknown = envelope) {
    super(code);
  }
}

function webhookIssuer(value = defaultOrigin) {
  const url = URL.parse(value);
  if (!url || !["http:", "https:"].includes(url.protocol) || url.href !== url.origin + "/") {
    throw invalid("webhookIssuer must be an HTTP origin.");
  }
  return url.origin;
}

function stringField(value: unknown) {
  return typeof value === "string" ? value : undefined;
}

function requestId(value: unknown) {
  return typeof value === "string" && /^req_[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(value) ? value : undefined;
}

// The API firewall answers before the origin assigns a request ID. Only
// that specific refusal may omit it. A proxy status alone is inconclusive.
function firewallBlock(status: number, error: ServerError & { details?: unknown }) {
  return status === 403 && error.code === "FORBIDDEN" && error.request_id === undefined &&
    error.type === "authorization_error" && error.remediation?.retry === "none" &&
    Array.isArray(error.details) && error.details.some(detail =>
      detail?.code === "FORBIDDEN" && detail.reason === "request_blocked");
}

function errorEnvelope(value: unknown, status: number): ServerError | undefined {
  const error = (value as { error?: ServerError } | null)?.error;
  if (!error || typeof error.code !== "string" || !/^[A-Z][A-Z0-9_]*$/.test(error.code) ||
      !stringField(error.type) || typeof error.message !== "string" ||
      !stringField(error.error_source) || !stringField(error.doc_url) ||
      (!requestId(error.request_id) && !firewallBlock(status, error)) ||
      typeof error.remediation?.retry !== "string") return;
  return error;
}

// The contract specifies when to retry a proxy response without a Flint
// envelope. Its status never tells us whether a write took effect.
function retryProxyResponse(status: number) {
  return status === 429 || status === 500 || (status >= 502 && status <= 504);
}

function retryAdvice(value: unknown): FlintErrorFields["retry"] {
  return value === "same_request" || value === "after_refresh" ? value : "none";
}

async function readReply(call: Prepared, response: Response, meta: ResponseInfo, fetch: typeof globalThis.fetch, signal: AbortSignal): Promise<Reply> {
  const kind = call.op.raw ? rawResult(call.op, response) : call.op.result;
  if (kind === "download" && response.status === 307) {
    const location = response.headers.get("Location");
    let url: URL;
    try {
      if (!location) throw new Error();
      url = new URL(location, call.url);
      if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) throw new Error();
    } catch {
      throw new ReplyFailure("invalid_redirect");
    }
    await cancelBody(response);
    const download = await fetch(url.href, { method: "GET", redirect: "manual", credentials: "omit", signal });
    if (!download.ok) {
      await cancelBody(download);
      throw new ReplyFailure("download_error");
    }
    return { data: await download.blob(), response: meta };
  }
  if (response.ok) {
    if (kind === "void" || call.op.method === "HEAD" || (call.op.allowEmpty && [204, 205].includes(response.status))) {
      await cancelBody(response);
      return { data: undefined, response: meta };
    }
    if (kind === "blob") return { data: await response.blob(), response: meta };
    if (kind === "events") {
      if (response.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "text/event-stream") {
        await cancelBody(response);
        throw new ReplyFailure("unexpected_content_type");
      }
      if (!response.body) throw new ReplyFailure("unreadable_response");
      return { data: response.body, response: meta };
    }
  }
  if (response.status >= 300 && response.status < 400) {
    await cancelBody(response);
    throw new ReplyFailure("unexpected_redirect");
  }
  let json: unknown;
  try {
    json = await response.json();
  } catch {
    throw new ReplyFailure(response.ok ? "unreadable_response" : "http_error");
  }
  if (!response.ok) {
    const error = errorEnvelope(json, response.status);
    if (!error && call.op.body === "form") {
      const oauth = json as { error?: unknown; error_description?: unknown } | null;
      if (typeof oauth?.error === "string" && /^[a-z][a-z0-9_]*$/.test(oauth.error)) {
        throw new ReplyFailure(oauth.error, { code: oauth.error, message: stringField(oauth.error_description) }, oauth);
      }
    }
    throw new ReplyFailure(error?.code ?? "http_error", error);
  }
  const envelope = json as {
    data?: unknown; next_page_token?: string; meta?: { warnings?: ResponseInfo["warnings"] };
  } | null;
  if (Array.isArray(envelope?.meta?.warnings)) meta.warnings = envelope.meta.warnings;
  if (kind === "page") {
    return { data: { data: envelope?.data, ...(envelope?.next_page_token !== undefined && { next_page_token: envelope.next_page_token }) }, response: meta };
  }
  return { data: kind === "json" ? json : envelope?.data, response: meta };
}

async function cancelBody(response: Response) {
  await response.body?.cancel().catch(() => {});
}

function safeMessage(call: Prepared, message?: string) {
  const bearer = call.headers.get("Authorization")?.slice(7);
  if (!message || (bearer && message.includes(bearer))) return;
  if (call.op.body === "form") {
    for (const [name, value] of new URLSearchParams(call.body)) {
      if (value && /token$|secret$|^client_assertion$|^code(_verifier)?$/.test(name) && message.includes(value)) return;
    }
  }
  return message;
}

function failureMessage(code: string, meta?: ResponseInfo) {
  if (code === "request_cancelled") return "The call was cancelled.";
  if (code === "deadline_exceeded") return "The call deadline expired.";
  if (code === "request_timeout") return "The request attempt timed out.";
  if (code === "credential_error") return "The API credential could not be loaded.";
  if (code === "unreadable_response") return "Flint returned an unreadable response.";
  return meta ? `The Flint request failed with HTTP ${meta.status}.` : "The Flint request did not get a response.";
}

function unsent(code: string, message: string) {
  return new FlintError(message, { code, outcome: "not_applied", retry: "none" });
}

function interrupted(code: string, previous?: FlintError) {
  return new FlintError(failureMessage(code), {
    code, outcome: previous?.outcome ?? "not_applied", retry: "none",
    unanswered: previous?.unanswered, headers: previous?.headers,
    idempotencyKey: previous?.idempotencyKey, status: previous?.status, requestId: previous?.requestId,
  });
}

function local(error: unknown) {
  return error instanceof FlintError ? error : invalid("The request could not be encoded.");
}

function pageError(message: string, { idempotencyKey, headers }: ResponseInfo) {
  return new FlintError(message, { code: "invalid_page", outcome: "not_applied", retry: "none", idempotencyKey, headers });
}
