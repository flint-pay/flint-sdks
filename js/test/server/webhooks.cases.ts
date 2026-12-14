import { createFlint } from "../../src/server/index.js";
import { callbackName, hmacKeys, JwksCache, VerificationFailure, verifyHmac, verifyJwt } from "../../src/server/webhooks.js";
import { FakeFlint } from "../fake-flint.js";
import { assert, base64ToBytes, captured, equal, resetRuntime, setNow, test, throws } from "../harness.js";
import hmacVectors from "../vectors/hmac_vectors.json" with { type: "json" };
import jwtVectors from "../vectors/jwt_vectors.json" with { type: "json" };

const JWT_EXPECTED: Record<string, string | null> = {
  valid: null,
  alg_none: "signature_invalid",
  hs256_confusion: "signature_invalid",
  wrong_typ: "signature_invalid",
  wrong_aud: "audience_mismatch",
  expired: "timestamp_out_of_range",
  future_iat: "timestamp_out_of_range",
  lifetime_over_300: "signature_invalid",
  changed_body: "body_mismatch",
  unknown_kid: "signature_invalid",
};

async function failureCode(run: () => Promise<void>): Promise<string | null> {
  try {
    await run();
    return null;
  } catch (error) {
    if (error instanceof VerificationFailure) return error.code;
    throw error;
  }
}

test("the shared JWT vectors verify as the Go verifier does", async () => {
  resetRuntime();
  equal(Object.keys(JWT_EXPECTED).sort(), jwtVectors.vectors.map((vector) => vector.name).sort());
  setNow(jwtVectors.now);
  const fake = new FakeFlint();
  fake.jwks = jwtVectors.jwks;
  const keys = new JwksCache(`${fake.baseUrl}/.well-known/jwks.json`, fake.fetch);
  for (const vector of jwtVectors.vectors) {
    const code = await failureCode(() =>
      verifyJwt(vector.authorization, base64ToBytes(vector.body_base64), jwtVectors.endpoint_ids, jwtVectors.issuer, keys),
    );
    equal(code, JWT_EXPECTED[vector.name], vector.name);
    equal(code === null, vector.expected_valid, vector.name);
  }
  equal(fake.jwksFetches, 1, "an unknown kid inside the first minute does not refetch");
});

test("the shared HMAC vectors verify as the Go verifier does", async () => {
  resetRuntime();
  setNow(hmacVectors.now);
  const keys = hmacKeys([hmacVectors.secret]);
  for (const vector of hmacVectors.vectors) {
    const request = new Request("https://shop.example/webhooks", {
      method: "POST",
      headers: {
        "webhook-id": vector.webhook_id,
        "webhook-timestamp": vector.webhook_timestamp,
        "webhook-signature": vector.webhook_signature,
      },
    });
    const code = await failureCode(() => verifyHmac(request, base64ToBytes(vector.body_base64), keys));
    equal(code, vector.expected_valid ? null : (vector as { expected_error?: string }).expected_error, vector.name);
  }
});

interface Signer {
  jwks: { keys: Array<Record<string, unknown>> };
  sign(claims: Record<string, unknown>, header?: Record<string, unknown>): Promise<string>;
}

function b64url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function signer(kid = "test-kid"): Promise<Signer> {
  const pair = (await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"])) as CryptoKeyPair;
  const jwk = (await crypto.subtle.exportKey("jwk", pair.publicKey)) as Record<string, unknown>;
  return {
    jwks: { keys: [{ kty: "EC", crv: "P-256", x: jwk["x"], y: jwk["y"], kid, alg: "ES256", use: "sig" }] },
    async sign(claims, header = { alg: "ES256", kid, typ: "flint-webhook+jwt" }) {
      const input = `${b64url(new TextEncoder().encode(JSON.stringify(header)))}.${b64url(new TextEncoder().encode(JSON.stringify(claims)))}`;
      const signature = new Uint8Array(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, pair.privateKey, new TextEncoder().encode(input)));
      return `${input}.${b64url(signature)}`;
    },
  };
}

const NOW = 1_780_000_000;

async function delivery(
  s: Signer,
  event: Record<string, unknown>,
  claims: Record<string, unknown> = {},
  headers: Record<string, string> = {},
): Promise<{ body: string; headers: Record<string, string> }> {
  const body = JSON.stringify(event);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(body)));
  const token = await s.sign({
    iss: "https://api.flint.test",
    aud: "whep_mine",
    iat: NOW,
    exp: NOW + 300,
    jti: "watt_1",
    body_sha256: b64url(digest),
    ...claims,
  });
  return { body, headers: { authorization: `Bearer ${token}`, "content-type": "application/json", ...headers } };
}

function webhookRequest(d: { body: string; headers: Record<string, string> }, body = d.body): Request {
  return new Request("https://shop.example/webhooks/flint", { method: "POST", headers: d.headers, body });
}

const EVENT = {
  webhook_event_id: "whev_1",
  event_type: "order.paid",
  event_source: "merchant",
  payload_version: 2,
  api_version: "2026-09-07",
  mode: "test",
  merchant_id: "mer_1",
  created_at: "2026-12-11T18:00:00Z",
  test: false,
  request: null,
  data: { object: { order_id: "ord_1", client_reference: "user-1" } },
};

async function jwtKit(options: Record<string, unknown> = {}) {
  resetRuntime();
  setNow(NOW);
  const fake = new FakeFlint();
  const s = await signer();
  fake.jwks = s.jwks;
  const flint = createFlint({ apiKey: "flint_test_key", baseUrl: fake.baseUrl, fetch: fake.fetch });
  const seen: string[] = [];
  const handler = flint.webhooks.handler({
    endpointId: "whep_mine",
    onOrderPaid: (event) => {
      seen.push(`paid:${event.webhook_event_id}`);
    },
    onEvent: (event) => {
      seen.push(`event:${event.event_type}`);
    },
    ...options,
  });
  return { fake, s, handler, seen };
}

async function failure(response: Response): Promise<string> {
  equal(response.status, 403);
  return (JSON.parse(await response.text()) as { error: { code: string } }).error.code;
}

test("webhooks.handler needs endpointId or secret", () => {
  resetRuntime();
  const flint = createFlint({ apiKey: "flint_test_key" });
  throws(() => flint.webhooks.handler({}), /endpointId.*secret/);
  throws(() => flint.webhooks.handler({ secret: "not-a-secret" }), /whsec_/);
  throws(() => flint.webhooks.handler({ endpointId: "" }), /endpointId/);
});

test("a genuine JWT delivery calls its callback and onEvent with the event as sent", async () => {
  const { s, handler, seen } = await jwtKit();
  const d = await delivery(s, EVENT);
  const response = await handler(webhookRequest(d));
  equal(response.status, 200);
  equal(seen, ["paid:whev_1", "event:order.paid"]);
});

test("a genuine delivery for another endpoint, replayed unchanged, is refused", async () => {
  const { s, handler, seen } = await jwtKit();
  const d = await delivery(s, EVENT, { aud: "whep_someone_else" }, { "flint-webhook-endpoint-id": "whep_mine" });
  equal(await failure(await handler(webhookRequest(d))), "audience_mismatch");
  equal(seen, []);
});

test("a token is refused when no endpointId is configured, and never checked as HMAC instead", async () => {
  const { fake, s } = await jwtKit();
  const flint = createFlint({ apiKey: "flint_test_key", baseUrl: fake.baseUrl, fetch: fake.fetch });
  const secret = hmacVectors.secret;
  const handler = flint.webhooks.handler({ secret, onEvent: () => undefined });
  const d = await delivery(s, EVENT, {}, { "webhook-id": "whev_1", "webhook-timestamp": String(NOW), "webhook-signature": "v1,AAAA" });
  equal(await failure(await handler(webhookRequest(d))), "audience_mismatch");
  equal(fake.jwksFetches, 0);
});

test("a changed body under a genuine token is body_mismatch", async () => {
  const { s, handler, seen } = await jwtKit();
  const d = await delivery(s, EVENT);
  const reformatted = JSON.stringify(JSON.parse(d.body), null, 2);
  equal(await failure(await handler(webhookRequest(d, reformatted))), "body_mismatch");
  equal(seen, []);
});

test("JWT time checks allow 60 seconds of leeway", async () => {
  const { s, handler } = await jwtKit();
  setNow(NOW + 300 + 59);
  equal((await handler(webhookRequest(await delivery(s, EVENT)))).status, 200);
  setNow(NOW + 300 + 60);
  equal(await failure(await handler(webhookRequest(await delivery(s, EVENT)))), "timestamp_out_of_range");
  setNow(NOW - 61);
  equal(await failure(await handler(webhookRequest(await delivery(s, EVENT)))), "timestamp_out_of_range");
});

test("a wrong issuer, a sub claim or a forged signature is signature_invalid", async () => {
  const { s, handler } = await jwtKit();
  equal(await failure(await handler(webhookRequest(await delivery(s, EVENT, { iss: "https://api.withflintpay.com" })))), "signature_invalid");
  equal(await failure(await handler(webhookRequest(await delivery(s, EVENT, { sub: "x" })))), "signature_invalid");
  const other = await signer();
  equal(await failure(await handler(webhookRequest(await delivery(other, EVENT)))), "signature_invalid");
  const d = await delivery(s, EVENT);
  d.headers["authorization"] = "Bearer not.a.jwt";
  equal(await failure(await handler(webhookRequest(d))), "signature_invalid");
});

test("no signature at all is signature_missing", async () => {
  const { handler } = await jwtKit();
  const response = await handler(new Request("https://shop.example/webhooks/flint", { method: "POST", body: JSON.stringify(EVENT) }));
  equal(await failure(response), "signature_missing");
});

test("JWKS keys are cached per Cache-Control, at most 24 hours, and an unknown kid refetches once a minute", async () => {
  const { fake, s, handler } = await jwtKit();
  fake.jwksHeaders = { "cache-control": "max-age=999999" };
  await handler(webhookRequest(await delivery(s, EVENT)));
  await handler(webhookRequest(await delivery(s, EVENT)));
  equal(fake.jwksFetches, 1);
  const rotated = await signer("rotated-kid");
  equal(await failure(await handler(webhookRequest(await delivery(rotated, EVENT)))), "signature_invalid");
  equal(fake.jwksFetches, 1, "the first fetch was under a minute ago");
  setNow(NOW + 61);
  fake.jwks = { keys: [...s.jwks.keys, ...rotated.jwks.keys] };
  const later = async (who: Signer) => webhookRequest(await delivery(who, EVENT, { iat: NOW + 61, exp: NOW + 361 }));
  equal((await handler(await later(rotated))).status, 200);
  equal(fake.jwksFetches, 2);
  setNow(NOW + 24 * 3600 + 120);
  const day = async (who: Signer) => webhookRequest(await delivery(who, EVENT, { iat: NOW + 24 * 3600 + 120, exp: NOW + 24 * 3600 + 400 }));
  equal((await handler(await day(s))).status, 200);
  equal(fake.jwksFetches, 3, "max-age is capped at 24 hours");
});

test("concurrent deliveries share one key fetch, on a cold cache and while refreshing", async () => {
  const { fake, s, handler } = await jwtKit();
  const jwksCalls = () => fake.callsTo("GET", /jwks/).length;
  const burst = async (at: number) => {
    setNow(at);
    const requests = await Promise.all([1, 2, 3].map(() => delivery(s, EVENT, { iat: at, exp: at + 300 })));
    return (await Promise.all(requests.map((d) => handler(webhookRequest(d))))).map((response) => response.status);
  };
  equal(await burst(NOW), [200, 200, 200]);
  equal(jwksCalls(), 1);
  equal(await burst(NOW + 301), [200, 200, 200], "past max-age=300");
  equal(jwksCalls(), 2);
});

test("a failed key fetch answers 503 until the next fetch is allowed", async () => {
  const { fake, s, handler } = await jwtKit();
  const jwksCalls = () => fake.callsTo("GET", /jwks/).length;
  fake.override("GET", /jwks/, () => new Response("down", { status: 502 }));
  const first = await Promise.all([handler(webhookRequest(await delivery(s, EVENT))), handler(webhookRequest(await delivery(s, EVENT)))]);
  equal(first.map((response) => response.status), [503, 503]);
  equal(JSON.parse(await first[0]!.text()).error.code, "jwks_unavailable");
  setNow(NOW + 30);
  equal((await handler(webhookRequest(await delivery(s, EVENT)))).status, 503);
  equal(jwksCalls(), 1, "no second fetch inside the minute");
  setNow(NOW + 60);
  equal((await handler(webhookRequest(await delivery(s, EVENT)))).status, 200);
  equal(jwksCalls(), 2);
  assert(captured().errors.length >= 1);
});

test("stale keys serve while a refresh fails, but not past 24 hours from their fetch", async () => {
  const { fake, s, handler } = await jwtKit();
  const at = async (seconds: number) => {
    setNow(seconds);
    return (await handler(webhookRequest(await delivery(s, EVENT, { iat: seconds, exp: seconds + 300 })))).status;
  };
  equal(await at(NOW), 200);
  fake.override("GET", /jwks/, () => new Response("down", { status: 503 }), 10);
  equal(await at(NOW + 3600), 200, "a failed refresh keeps the cached keys");
  equal(await at(NOW + 24 * 3600 - 1), 200);
  equal(await at(NOW + 24 * 3600), 503, "keys from a fetch 24 hours old are not used");
  equal(fake.callsTo("GET", /jwks/).length, 3, "the last delivery came inside a minute of a failed fetch");
});

test("a callback that throws answers 500", async () => {
  const { s, handler } = await jwtKit({
    onOrderPaid: () => {
      throw new Error("db down");
    },
  });
  const response = await handler(webhookRequest(await delivery(s, EVENT)));
  equal(response.status, 500);
});

test("an event without a callback is acknowledged", async () => {
  const { s, handler, seen } = await jwtKit({ onEvent: undefined });
  const response = await handler(webhookRequest(await delivery(s, { ...EVENT, event_type: "subscription.created" })));
  equal(response.status, 200);
  equal(seen, []);
});

async function hmacDelivery(secret: string, body: string, id = "whev_h1", timestamp = NOW): Promise<Request> {
  const raw = base64ToBytes(secret.slice("whsec_".length));
  const key = await crypto.subtle.importKey("raw", raw, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${id}.${timestamp}.${body}`)));
  let binary = "";
  for (const byte of signature) binary += String.fromCharCode(byte);
  return new Request("https://shop.example/webhooks/flint", {
    method: "POST",
    headers: { "webhook-id": id, "webhook-timestamp": String(timestamp), "webhook-signature": `v1,${btoa(binary)}` },
    body,
  });
}

test("HMAC deliveries verify against every current secret", async () => {
  resetRuntime();
  setNow(NOW);
  const fake = new FakeFlint();
  const flint = createFlint({ apiKey: "flint_test_key", baseUrl: fake.baseUrl, fetch: fake.fetch });
  const oldSecret = "whsec_" + btoa("0123456789abcdef0123456789abcdef");
  const newSecret = hmacVectors.secret;
  const seen: string[] = [];
  const handler = flint.webhooks.handler({ secret: [oldSecret, newSecret], onCheckoutSessionPlaced: (event) => void seen.push(event.event_type) });
  const body = JSON.stringify({ ...EVENT, event_type: "checkout_session.placed" });
  equal((await handler(await hmacDelivery(oldSecret, body))).status, 200);
  equal((await handler(await hmacDelivery(newSecret, body))).status, 200);
  equal(seen, ["checkout_session.placed", "checkout_session.placed"]);
  const changed = await hmacDelivery(newSecret, body);
  const tampered = new Request(changed, { body: body.replace("ord_1", "ord_2") });
  const response = await handler(tampered);
  equal(response.status, 403);
  const error = (JSON.parse(await response.text()) as { error: { code: string; message: string } }).error;
  equal(error.code, "signature_invalid");
  assert(/secret/.test(error.message) && /body/.test(error.message), "the message names both causes");
  equal(await failure(await handler(await hmacDelivery(newSecret, body, "whev_h1", NOW - 301))), "timestamp_out_of_range");
  equal(fake.jwksFetches, 0);
});

test("callback names come from the event type", () => {
  equal(callbackName("order.paid"), "onOrderPaid");
  equal(callbackName("checkout_session.placed"), "onCheckoutSessionPlaced");
  equal(callbackName("subscription.created"), "onSubscriptionCreated");
  equal(callbackName("payment_intent.payment_failed"), "onPaymentIntentPaymentFailed");
});
