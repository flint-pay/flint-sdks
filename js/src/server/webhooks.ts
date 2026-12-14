import type { ApiConfig } from "./api.js";
import {
  base64Decode,
  base64UrlDecode,
  concatBytes,
  isRecord,
  sha256,
  timingSafeEqual,
  utf8,
} from "./encoding.js";
import { runtime } from "./runtime.js";

/** A webhook delivery as Flint sent it, in the API's snake_case. */
export interface FlintWebhookEvent {
  webhook_event_id: string;
  event_type: string;
  event_source: string;
  payload_version: number;
  api_version: string;
  created_at: string;
  test: boolean;
  mode?: string;
  sandbox_id?: string;
  merchant_id?: string;
  partner_app_id?: string;
  /** For a platform: which installed merchant the event concerns. */
  source?: Record<string, unknown>;
  request?: { id: string; idempotency_key?: string } | null;
  data: { object: Record<string, unknown>; previous_attributes?: Record<string, unknown> };
  [key: string]: unknown;
}

export type FlintWebhookCallback = (event: FlintWebhookEvent) => unknown;

export type WebhookFailureCode =
  | "signature_missing"
  | "signature_invalid"
  | "body_mismatch"
  | "audience_mismatch"
  | "timestamp_out_of_range";

export interface WebhookHandlerOptions {
  /** This endpoint's `webhook_endpoint_id` (or several, when one URL serves several endpoints). Required for `jwt`. */
  endpointId?: string | readonly string[];
  /** This endpoint's `whsec_` secret, or every current one during a rotation. Required for `hmac`. */
  secret?: string | readonly string[];
  /** Receives every verified event. */
  onEvent?: FlintWebhookCallback;
  onOrderPaid?: FlintWebhookCallback;
  onOrderPartiallyPaid?: FlintWebhookCallback;
  onOrderPlacedOnAccount?: FlintWebhookCallback;
  onCheckoutSessionPlaced?: FlintWebhookCallback;
  onSubscriptionCreated?: FlintWebhookCallback;
  onPaymentIntentProcessing?: FlintWebhookCallback;
  onPaymentIntentPaymentFailed?: FlintWebhookCallback;
  /** Any event type: `order.paid` is `onOrderPaid`, `checkout_session.placed` is `onCheckoutSessionPlaced`. */
  [callback: `on${string}`]: FlintWebhookCallback | undefined;
}

const JWT_TYP = "flint-webhook+jwt";
const LEEWAY_SECONDS = 60;
const MAX_LIFETIME_SECONDS = 300;
const HMAC_TOLERANCE_SECONDS = 300;
const MAX_KEY_CACHE_MS = 24 * 60 * 60 * 1000;
const DEFAULT_KEY_CACHE_MS = 5 * 60 * 1000;
const UNKNOWN_KID_REFETCH_MS = 60 * 1000;

const MESSAGES: Record<WebhookFailureCode, string> = {
  signature_missing: "The request carries no Flint signature this handler can check.",
  signature_invalid: "The signature does not verify.",
  body_mismatch:
    "The token is genuine but the body was changed, usually by a framework that parsed it. Pass the raw request to this handler.",
  audience_mismatch: "The token was issued for another webhook endpoint, or this handler has no endpointId.",
  timestamp_out_of_range: "The delivery's timestamp is outside the accepted window.",
};
const HMAC_INVALID_MESSAGE =
  "The HMAC signature does not verify: the secret is wrong, or the body was changed (often by a framework that parsed it).";

/** Maps `order.paid` to `onOrderPaid`. */
export function callbackName(eventType: string): string {
  return (
    "on" +
    eventType
      .split(/[._]/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join("")
  );
}

export class VerificationFailure extends Error {
  constructor(
    readonly code: WebhookFailureCode,
    message?: string,
  ) {
    super(message ?? MESSAGES[code]);
  }
}

class KeysUnavailable extends Error {}

/**
 * Fetches and caches Flint's JWKS for one API base URL. Keys are kept as long as
 * Cache-Control allows, never more than 24 hours after the fetch that returned
 * them; a fetch is attempted at most once a minute, and callers that arrive
 * while one runs wait for it.
 */
export class JwksCache {
  private keys = new Map<string, Promise<CryptoKey>>();
  private expiresAt = 0;
  private fetchedAt = Number.NEGATIVE_INFINITY;
  private attemptedAt = Number.NEGATIVE_INFINITY;
  private lastFailure: KeysUnavailable | undefined;
  private inflight: Promise<void> | undefined;

  constructor(
    private readonly url: string,
    private readonly fetcher: ApiConfig["fetch"],
  ) {}

  /** The key for `kid`, or undefined when the current keys lack it. Throws KeysUnavailable when no usable keys exist. */
  async key(kid: string): Promise<CryptoKey | undefined> {
    if (this.inflight) await this.inflight;
    if (runtime.now() >= this.expiresAt && this.mayFetch()) await this.refresh();
    let key = this.usable() ? this.keys.get(kid) : undefined;
    if (!key && this.mayFetch()) {
      await this.refresh();
      key = this.usable() ? this.keys.get(kid) : undefined;
    }
    if (!key && !this.usable()) {
      throw this.lastFailure ?? new KeysUnavailable(`Flint's webhook keys could not be fetched from ${this.url}.`);
    }
    return key ? await key : undefined;
  }

  /** Keys from a fetch less than 24 hours old. */
  private usable(): boolean {
    return runtime.now() - this.fetchedAt < MAX_KEY_CACHE_MS;
  }

  private mayFetch(): boolean {
    return runtime.now() - this.attemptedAt >= UNKNOWN_KID_REFETCH_MS;
  }

  private refresh(): Promise<void> {
    this.inflight ??= this.load().finally(() => {
      this.inflight = undefined;
    });
    return this.inflight;
  }

  private async load(): Promise<void> {
    const attemptedAt = runtime.now();
    this.attemptedAt = attemptedAt;
    let document: unknown;
    let cacheMs = DEFAULT_KEY_CACHE_MS;
    try {
      const response = await this.fetcher(this.url, { method: "GET", headers: { Accept: "application/json" }, redirect: "manual" });
      if (!response.ok) throw new Error(`JWKS answered ${response.status}`);
      document = await response.json();
      cacheMs = cacheLifetime(response.headers.get("cache-control"));
    } catch (cause) {
      this.lastFailure = new KeysUnavailable(`Flint's webhook keys could not be fetched from ${this.url}.`, { cause });
      if (this.usable()) {
        runtime.logError("@flintpay/js/server: refreshing Flint's webhook keys failed; using the cached keys.", cause);
      }
      return;
    }
    const keys = new Map<string, Promise<CryptoKey>>();
    const list = isRecord(document) && Array.isArray(document["keys"]) ? document["keys"] : [];
    for (const jwk of list) {
      if (!isRecord(jwk)) continue;
      const kid = jwk["kid"];
      if (typeof kid !== "string" || kid === "" || keys.has(kid)) continue;
      if (jwk["kty"] !== "EC" || jwk["crv"] !== "P-256" || typeof jwk["x"] !== "string" || typeof jwk["y"] !== "string") continue;
      if (jwk["alg"] !== undefined && jwk["alg"] !== "ES256") continue;
      if (jwk["use"] !== undefined && jwk["use"] !== "sig") continue;
      const imported = crypto.subtle.importKey(
        "jwk",
        { kty: "EC", crv: "P-256", x: jwk["x"], y: jwk["y"], ext: true },
        { name: "ECDSA", namedCurve: "P-256" },
        false,
        ["verify"],
      );
      imported.catch(() => undefined);
      keys.set(kid, imported);
    }
    this.keys = keys;
    this.fetchedAt = attemptedAt;
    this.expiresAt = attemptedAt + cacheMs;
    this.lastFailure = undefined;
  }
}

function cacheLifetime(header: string | null): number {
  if (!header) return DEFAULT_KEY_CACHE_MS;
  const directives = header.toLowerCase();
  if (/(^|,)\s*(no-store|no-cache)\s*(,|$)/.test(directives)) return 0;
  const maxAge = /(?:^|,)\s*max-age\s*=\s*"?(\d+)"?/.exec(directives);
  if (!maxAge?.[1]) return DEFAULT_KEY_CACHE_MS;
  return Math.min(Number(maxAge[1]) * 1000, MAX_KEY_CACHE_MS);
}

function decodeJsonSegment(segment: string): Record<string, unknown> | undefined {
  const bytes = base64UrlDecode(segment);
  if (!bytes) return undefined;
  try {
    const value: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    return isRecord(value) ? value : undefined;
  } catch {
    return undefined;
  }
}

function isInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value);
}

export async function verifyJwt(
  authorization: string,
  body: Uint8Array<ArrayBuffer>,
  endpointIds: readonly string[],
  issuer: string,
  keys: JwksCache,
): Promise<void> {
  if (endpointIds.length === 0) throw new VerificationFailure("audience_mismatch");
  const fields = authorization.trim().split(/\s+/);
  if (fields.length !== 2 || fields[0]?.toLowerCase() !== "bearer") throw new VerificationFailure("signature_invalid");
  const parts = fields[1]!.split(".");
  if (parts.length !== 3) throw new VerificationFailure("signature_invalid");
  const [headerPart, claimsPart, signaturePart] = parts as [string, string, string];
  const header = decodeJsonSegment(headerPart);
  if (
    !header ||
    Object.keys(header).length !== 3 ||
    header["alg"] !== "ES256" ||
    header["typ"] !== JWT_TYP ||
    typeof header["kid"] !== "string" ||
    header["kid"] === ""
  ) {
    throw new VerificationFailure("signature_invalid");
  }
  const signature = base64UrlDecode(signaturePart);
  if (!signature || signature.length !== 64) throw new VerificationFailure("signature_invalid");
  const key = await keys.key(header["kid"]);
  if (!key) throw new VerificationFailure("signature_invalid");
  const valid = await crypto.subtle.verify(
    { name: "ECDSA", hash: "SHA-256" },
    key,
    signature,
    utf8(`${headerPart}.${claimsPart}`),
  );
  if (!valid) throw new VerificationFailure("signature_invalid");
  const claims = decodeJsonSegment(claimsPart);
  if (
    !claims ||
    claims["iss"] !== issuer ||
    typeof claims["aud"] !== "string" ||
    !isInteger(claims["iat"]) ||
    !isInteger(claims["exp"]) ||
    typeof claims["jti"] !== "string" ||
    claims["jti"].trim() === "" ||
    typeof claims["body_sha256"] !== "string" ||
    "sub" in claims
  ) {
    throw new VerificationFailure("signature_invalid");
  }
  if (!endpointIds.includes(claims["aud"])) throw new VerificationFailure("audience_mismatch");
  const iat = claims["iat"];
  const exp = claims["exp"];
  if (iat <= 0 || exp <= iat || exp - iat > MAX_LIFETIME_SECONDS) throw new VerificationFailure("signature_invalid");
  const nowMs = runtime.now();
  if (iat * 1000 > nowMs + LEEWAY_SECONDS * 1000 || nowMs >= (exp + LEEWAY_SECONDS) * 1000) {
    throw new VerificationFailure("timestamp_out_of_range");
  }
  const claimed = base64UrlDecode(claims["body_sha256"]);
  if (!claimed || claimed.length !== 32) throw new VerificationFailure("signature_invalid");
  if (!timingSafeEqual(await sha256(body), claimed)) throw new VerificationFailure("body_mismatch");
}

export function hmacKeys(secrets: readonly string[]): Promise<CryptoKey>[] {
  return secrets.map((secret) => {
    const encoded = secret.startsWith("whsec_") ? secret.slice("whsec_".length) : undefined;
    const raw = encoded === undefined ? null : base64Decode(encoded);
    if (!raw || raw.length !== 32) {
      throw new TypeError("webhooks.handler secret must be the endpoint's whsec_ secret, as Flint returned it.");
    }
    return crypto.subtle.importKey("raw", raw, { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
  });
}

export async function verifyHmac(request: Request, body: Uint8Array<ArrayBuffer>, keys: Promise<CryptoKey>[]): Promise<void> {
  const id = request.headers.get("webhook-id")?.trim();
  const timestampHeader = request.headers.get("webhook-timestamp")?.trim() ?? "";
  const signatureHeader = request.headers.get("webhook-signature") ?? "";
  if (!id || !/^\d{1,12}$/.test(timestampHeader)) throw new VerificationFailure("signature_invalid", HMAC_INVALID_MESSAGE);
  const timestamp = Number(timestampHeader);
  if (Math.abs(runtime.now() / 1000 - timestamp) > HMAC_TOLERANCE_SECONDS) throw new VerificationFailure("timestamp_out_of_range");
  const signed = concatBytes(utf8(`${id}.${timestamp}.`), body);
  const signatures: Uint8Array<ArrayBuffer>[] = [];
  for (const part of signatureHeader.split(/\s+/)) {
    const comma = part.indexOf(",");
    if (comma < 0 || part.slice(0, comma) !== "v1") continue;
    const decoded = base64Decode(part.slice(comma + 1));
    if (decoded && decoded.length === 32) signatures.push(decoded);
  }
  for (const keyPromise of keys) {
    const key = await keyPromise;
    for (const signature of signatures) {
      if (await crypto.subtle.verify("HMAC", key, signature, signed)) return;
    }
  }
  throw new VerificationFailure("signature_invalid", HMAC_INVALID_MESSAGE);
}

function listOf(value: string | readonly string[] | undefined, name: string): string[] {
  if (value === undefined) return [];
  const list = typeof value === "string" ? [value] : Array.isArray(value) ? [...value] : undefined;
  if (!list || list.some((item) => typeof item !== "string" || item.trim() === "")) {
    throw new TypeError(`webhooks.handler ${name} must be a nonempty string or an array of them.`);
  }
  return list;
}

function failure(status: number, code: string, message: string): Response {
  return new Response(JSON.stringify({ error: { code, message } }), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export function createWebhookHandler(
  config: ApiConfig,
  keys: JwksCache,
  options: WebhookHandlerOptions,
): (request: Request) => Promise<Response> {
  if (!isRecord(options)) throw new TypeError("webhooks.handler needs an options object.");
  const endpointIds = listOf(options.endpointId, "endpointId");
  const secrets = listOf(options.secret, "secret");
  if (endpointIds.length === 0 && secrets.length === 0) {
    throw new TypeError(
      "webhooks.handler needs endpointId (for jwt signing, the default) or secret (for hmac). Find both on the webhook endpoint in Flint.",
    );
  }
  const hmac = secrets.length > 0 ? hmacKeys(secrets) : [];
  for (const key of hmac) key.catch(() => undefined);
  const issuer = config.baseUrl;

  return async function handleFlintWebhook(request: Request): Promise<Response> {
    if (request.method !== "POST") return failure(405, "method_not_allowed", "Flint delivers webhooks with POST.");
    const body = new Uint8Array(await request.arrayBuffer());
    const authorization = request.headers.get("authorization");
    try {
      if (authorization !== null && /^\s*bearer\s/i.test(authorization)) {
        // A token is never checked against HMAC instead, even when a secret is configured.
        await verifyJwt(authorization, body, endpointIds, issuer, keys);
      } else if (request.headers.get("webhook-signature") !== null && hmac.length > 0) {
        await verifyHmac(request, body, hmac);
      } else {
        throw new VerificationFailure("signature_missing");
      }
    } catch (error) {
      if (error instanceof VerificationFailure) return failure(403, error.code, error.message);
      if (error instanceof KeysUnavailable) {
        runtime.logError(`@flintpay/js/server: ${error.message}`, error.cause);
        return failure(503, "jwks_unavailable", "Flint's webhook keys could not be fetched; Flint will retry the delivery.");
      }
      throw error;
    }
    let event: FlintWebhookEvent;
    try {
      const parsed: unknown = JSON.parse(new TextDecoder().decode(body));
      if (!isRecord(parsed) || typeof parsed["event_type"] !== "string") throw new Error("not an event");
      event = parsed as FlintWebhookEvent;
    } catch (cause) {
      runtime.logError("@flintpay/js/server: a verified webhook body is not a Flint event.", cause);
      return failure(500, "internal_error", "The webhook body could not be read.");
    }
    const name = callbackName(event.event_type);
    const specific = Object.hasOwn(options, name) && name !== "onEvent" ? options[name as `on${string}`] : undefined;
    try {
      if (typeof specific === "function") await specific(event);
      if (typeof options.onEvent === "function") await options.onEvent(event);
    } catch (cause) {
      runtime.logError(`@flintpay/js/server: the ${name} webhook callback threw; answering 500 so Flint retries.`, cause);
      return failure(500, "internal_error", "The webhook callback failed; Flint will retry.");
    }
    return new Response(null, { status: 200 });
  };
}
