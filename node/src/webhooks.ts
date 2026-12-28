import { FlintError } from "./error.js";
import { bounded } from "./timing.js";
import { userAgent } from "./wire.js";

export type HeadersLike = Headers | Record<string, string | string[] | undefined>;
export type WebhookVerifyOptions = { endpointId: string | string[] } | { secret: string | string[] };
export type EventChanges = {
  known: ReadonlySet<string>;
  releases: Readonly<Record<string, readonly string[]>>;
};

type EventIdentity = {
  webhook_event_id: string;
  event_type: string;
  event_source?: string;
  api_version: string;
  data?: { object?: unknown };
};
type Jwk = JsonWebKey & { kid?: string };
type KeyCache = {
  keys?: Map<string, CryptoKey>;
  expires: number;
  lastFetch: number;
  refreshFailed?: boolean;
  fetching?: Promise<Map<string, CryptoKey>>;
};

const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true });
const caches = new WeakMap<typeof fetch, Map<string, KeyCache>>();
const base64url = /^[A-Za-z0-9_-]+$/;
const base64 = /^[A-Za-z0-9+/]+={0,2}$/;

export class Webhooks<Event> {
  constructor(
    private readonly issuer: string,
    private readonly date: string,
    private readonly fetch: typeof globalThis.fetch,
    readonly changes: EventChanges,
    private readonly readEvent: (id: string) => Promise<{ event: unknown; headers: Headers }>,
  ) {}

  /** Verify the raw delivery. Handle unrecognized event types in a default branch. */
  verify(request: Request, options: WebhookVerifyOptions): Promise<Event>;
  verify(body: string | Uint8Array, headers: HeadersLike, options: WebhookVerifyOptions): Promise<Event>;
  async verify(input: Request | string | Uint8Array, headersOrOptions: HeadersLike | WebhookVerifyOptions, opts?: WebhookVerifyOptions) {
    let event: EventIdentity;
    try {
      const headers = opts === undefined ? (input as Request).headers : headersOrOptions as HeadersLike;
      const options = opts ?? headersOrOptions as WebhookVerifyOptions;
      const raw = opts === undefined ? new Uint8Array(await (input as Request).arrayBuffer()) : input;
      if (!(typeof raw === "string" || raw instanceof Uint8Array)) throw invalidWebhook();
      const body = typeof raw === "string" ? encoder.encode(raw) : new Uint8Array(raw);
      const get = (name: string) => header(headers, name);
      const id = get("webhook-id");
      if (!id?.startsWith("whev_") || id.length <= 5 || /[\s,]/.test(id)) throw invalidWebhook();
      if (("secret" in options) === ("endpointId" in options)) throw invalidWebhook();
      if ("secret" in options) await verifyHmac(body, id, get("webhook-timestamp"), get("webhook-signature"), [options.secret].flat());
      else await this.#verifyJwt(body, get, [options.endpointId].flat());
      const parsed: unknown = JSON.parse(decoder.decode(body));
      if (!isEvent(parsed) || parsed.webhook_event_id !== id) throw invalidWebhook();
      event = parsed;
    } catch (error) {
      if (error instanceof FlintError) throw error;
      throw invalidWebhook();
    }
    let responseHeaders: Headers | undefined;
    if (!this.changes.known.has(event.event_type) || this.#samePayload(event)) {
      if (hasObject(event)) return event as Event;
    } else {
      let current: unknown;
      try {
        ({ event: current, headers: responseHeaders } = await this.readEvent(event.webhook_event_id));
      } catch (error) {
        const message = error instanceof FlintError && error.code === "credential_error"
          ? error.message : "The verified event could not be read from Flint.";
        throw webhookError("webhook_read_failed", message, event, error instanceof FlintError ? error.headers : null);
      }
      if (isEvent(current) && current.webhook_event_id === event.webhook_event_id &&
          current.event_type === event.event_type && event.event_source && current.event_source === event.event_source &&
          this.#samePayload(current) && hasObject(current)) {
        return current as Event;
      }
    }
    throw webhookError("webhook_version_mismatch", "The verified event is unavailable in this SDK's shape.", event, responseHeaders);
  }

  #samePayload(event: EventIdentity) {
    if (event.api_version === this.date) return true;
    if (!Object.hasOwn(this.changes.releases, event.api_version)) return false;
    const [first, last] = [event.api_version, this.date].sort();
    return !Object.entries(this.changes.releases).some(([date, types]) =>
      date > first && date <= last && types.includes(event.event_type),
    );
  }

  async #verifyJwt(body: Uint8Array, get: (name: string) => string | undefined, endpointIds: string[]) {
    const token = /^Bearer ([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/i.exec(get("authorization") ?? "");
    if (!token) throw invalidWebhook();
    const [, header, payload, signature] = token;
    const jwtHeader = JSON.parse(decoder.decode(decode(header, true)));
    if (jwtHeader.alg !== "ES256" || jwtHeader.typ !== "flint-webhook+jwt" ||
        typeof jwtHeader.kid !== "string" || !jwtHeader.kid || jwtHeader.crit !== undefined ||
        jwtHeader.b64 !== undefined) throw invalidWebhook();
    const signatureBytes = decode(signature, true);
    if (signatureBytes.length !== 64) throw invalidWebhook();
    const key = await getKey(this.fetch, this.issuer, jwtHeader.kid);
    if (!key || !await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, signatureBytes, encoder.encode(`${header}.${payload}`))) {
      throw invalidWebhook();
    }
    const { iss, aud, iat, exp, jti, sub, nbf, body_sha256: hash } = JSON.parse(decoder.decode(decode(payload, true)));
    const now = Math.floor(Date.now() / 1000);
    const endpoint = get("flint-webhook-endpoint-id") ?? get("x-flint-webhook-endpoint-id");
    if (iss !== this.issuer || typeof aud !== "string" || !aud || !endpointIds.includes(aud) || endpoint !== aud ||
        !Number.isSafeInteger(iat) || iat <= 0 || iat > now + 60 || get("webhook-timestamp") !== String(iat) ||
        !Number.isSafeInteger(exp) || exp <= now - 60 || exp <= iat || exp - iat > 300 ||
        (nbf !== undefined && (!Number.isSafeInteger(nbf) || nbf > now + 60)) ||
        typeof jti !== "string" || !jti.startsWith("watt_") || sub !== undefined ||
        typeof hash !== "string" || hash.length !== 43) throw invalidWebhook();
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", body as Uint8Array<ArrayBuffer>));
    const actual = btoa(String.fromCharCode(...digest)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
    let difference = 0;
    for (let i = 0; i < actual.length; i++) difference |= actual.charCodeAt(i) ^ hash.charCodeAt(i);
    if (difference !== 0) throw invalidWebhook();
  }
}

function hasObject(event: EventIdentity) {
  const value = event.data?.object;
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isEvent(value: unknown): value is EventIdentity {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const { webhook_event_id, event_type, api_version } = value as Partial<EventIdentity>;
  return typeof webhook_event_id === "string" && webhook_event_id.startsWith("whev_") &&
    typeof event_type === "string" && event_type.length > 0 &&
    typeof api_version === "string" && /^\d{4}-\d{2}-\d{2}$/.test(api_version);
}

function header(headers: HeadersLike, name: string): string | undefined {
  if (typeof headers.get === "function") return headers.get(name) ?? undefined;
  const values = Object.entries(headers).filter(([key]) => key.toLowerCase() === name).flatMap(([, value]) => value ?? []);
  if (!values.length) return;
  if (name === "webhook-signature") return values.join(" ");
  if (values.length !== 1) throw invalidWebhook();
  return values[0];
}

function decode(encoded: string, url = false) {
  if (!(url ? base64url : base64).test(encoded)) throw invalidWebhook();
  const buffer = atob(url ? encoded.replaceAll("-", "+").replaceAll("_", "/") : encoded);
  return Uint8Array.from(buffer, character => character.charCodeAt(0));
}

async function verifyHmac(body: Uint8Array, id: string, at: string | undefined, signatures: string | undefined, secrets: string[]) {
  if (!at || !/^\d+$/.test(at) || !Number.isSafeInteger(Number(at)) || Math.abs(Math.floor(Date.now() / 1000) - Number(at)) > 300) {
    throw invalidWebhook();
  }
  const candidates = (signatures ?? "").split(/\s+/).flatMap(part => {
    if (!part.startsWith("v1,")) return [];
    try {
      const signature = decode(part.slice(3));
      return signature.length === 32 ? [signature] : [];
    } catch {
      return [];
    }
  });
  const prefix = encoder.encode(`${id}.${at}.`);
  const message = new Uint8Array(prefix.length + body.length);
  message.set(prefix);
  message.set(body, prefix.length);
  for (const secret of secrets) {
    if (typeof secret !== "string" || !secret.startsWith("whsec_")) throw invalidWebhook();
    const key = await crypto.subtle.importKey("raw", decode(secret.slice(6)), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    for (const candidate of candidates) {
      if (await crypto.subtle.verify("HMAC", key, candidate, message)) return;
    }
  }
  throw invalidWebhook();
}

async function getKey(fetch: typeof globalThis.fetch, origin: string, kid: string) {
  let cacheByOrigin = caches.get(fetch);
  if (!cacheByOrigin) {
    cacheByOrigin = new Map();
    caches.set(fetch, cacheByOrigin);
  }
  let cache = cacheByOrigin.get(origin);
  if (!cache) {
    cache = { expires: 0, lastFetch: -Infinity };
    cacheByOrigin.set(origin, cache);
  }
  const now = Date.now();
  if (cache.keys?.has(kid) && now < cache.expires) return cache.keys.get(kid);
  if (cache.fetching) return (await cache.fetching).get(kid);
  if (!cache.keys?.has(kid) && now - cache.lastFetch < 60_000) {
    if (cache.keys && !cache.refreshFailed) return undefined;
    throw unavailable();
  }
  cache.lastFetch = now;
  cache.fetching = refresh(fetch, origin, cache).finally(() => { cache.fetching = undefined; });
  return (await cache.fetching).get(kid);
}

async function refresh(fetch: typeof globalThis.fetch, origin: string, cache: KeyCache) {
  const signal = AbortSignal.timeout(3_000);
  let headers: Headers | undefined;
  try {
    return await bounded(async () => {
      const response = await fetch(`${origin}/.well-known/jwks.json`, {
        signal, redirect: "manual", credentials: "omit", headers: { "User-Agent": userAgent },
      });
      headers = response.headers;
      if (!response.ok) throw unavailable();
      const { keys } = await response.json() as { keys: Jwk[] };
      const next = new Map<string, CryptoKey>();
      const seen = new Set<string>();
      for (const jwk of keys) {
        const { kid, kty, crv, alg, use } = jwk;
        if (!kid || kty !== "EC" || crv !== "P-256" || (alg && alg !== "ES256") || (use && use !== "sig")) continue;
        if (seen.has(kid)) throw unavailable();
        seen.add(kid);
        const key = await crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"])
          .catch(() => undefined);
        if (key) next.set(kid, key);
      }
      signal.throwIfAborted();
      const control = response.headers.get("Cache-Control") ?? "";
      const maxAge = /(?:^|,)\s*max-age=(\d+)/i.exec(control);
      const age = Number(response.headers.get("Age"));
      const seconds = /(?:^|,)\s*(?:no-cache|no-store)(?:\s*,|\s*$)/i.test(control) ? 0
        : Math.max(0, Math.min(Number(maxAge?.[1] ?? 0), 86_400) - (Number.isFinite(age) ? Math.max(0, age) : 0));
      cache.keys = next;
      cache.refreshFailed = false;
      cache.expires = Date.now() + seconds * 1_000;
      return next;
    }, signal);
  } catch {
    cache.refreshFailed = true;
    throw unavailable(headers);
  }
}

function webhookError(code: string, message: string, error?: unknown, headers?: Headers | null) {
  return new FlintError(message, { code, outcome: "not_applied", retry: "none", error, headers });
}

function invalidWebhook() {
  return webhookError("webhook_invalid", "The webhook delivery could not be verified.");
}

function unavailable(headers?: Headers) {
  return webhookError("webhook_keys_unavailable", "Flint's webhook signing keys could not be loaded.", undefined, headers);
}
