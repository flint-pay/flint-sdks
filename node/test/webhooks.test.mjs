import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import Flint, { API_VERSION, FlintError } from "../dist/index.js";
import { date, endpoint, key, readError, secret, signedDelivery } from "../../scenarios/webhook-fixture.mjs";

const origin = "https://flint.invalid";
const fixtures = JSON.parse(await readFile(new URL("../../scenarios/webhooks.json", import.meta.url)));

for (const scenario of fixtures) {
  test(scenario.name, async t => {
    const now = Date.now();
    t.mock.method(Date, "now", () => now);
    const { body, headers, event, jwk } = signedDelivery(scenario, origin);
    const requests = [];
    const credentialHeaders = [];
    const flint = new Flint({
      baseUrl: origin, webhookIssuer: origin, apiKey: "test-fixture", maxRetries: 0,
      fetch: async (url, init) => {
        const parsed = new URL(url);
        requests.push(`${init.method ?? "GET"} ${parsed.pathname}`);
        credentialHeaders.push(new Headers(init.headers));
        assert.equal(parsed.origin, origin);
        if (parsed.pathname.endsWith("jwks.json")) {
          assert.equal(init.redirect, "manual");
          return Response.json({ keys: [jwk] }, { status: scenario.jwksStatus ?? 200, headers: { "Cache-Control": "max-age=60" } });
        }
        const read = scenario.readBack;
        if (read.drop) throw new Error("test-fixture");
        const error = readError(read, "test-fixture");
        return read.status === 200 ? Response.json({ data: {
          ...event, webhook_event_id: read.id ?? event.webhook_event_id, api_version: date(read.date), read_back: true,
          event_type: read.eventType ?? event.event_type, event_source: read.source ?? event.event_source,
          ...(read.omitData && { data: undefined }), ...("data" in read && { data: read.data }),
        } }, { headers: { "Flint-Version": API_VERSION } }) : new Response(error ? JSON.stringify({ error }) : null,
          { status: read.status, headers: { "Flint-Version": API_VERSION } });
      },
    });
    const options = scenario.noOptions ? {} : scenario.scheme === "hmac" ? { secret: (scenario.secrets ?? ["current"]).map(secret) }
      : { endpointId: scenario.endpointIds ?? endpoint };
    if (scenario.bothOptions) options.secret = secret("current");
    const verify = () => scenario.input === "parsed" ? flint.webhooks.verify(event, headers, options) : scenario.input === "bytes"
      ? flint.webhooks.verify(Buffer.from(body), headers, options)
      : flint.webhooks.verify(new Request(origin, { method: "POST", headers, body }), options);
    if (scenario.expect.error) {
      await assert.rejects(verify, error => {
        assert.ok(error instanceof FlintError);
        assert.equal(error.code, scenario.expect.error);
        if (scenario.expect.message) assert.equal(error.message, scenario.expect.message);
        assert.equal(error.outcome, "not_applied");
        assert.equal(error.unanswered, false);
        if (scenario.readBack?.drop) assert.equal(error.headers, null);
        else if (scenario.readBack) assert.equal(error.headers.get("Flint-Version"), API_VERSION);
        if (scenario.jwksStatus) assert.equal(error.headers.get("Cache-Control"), "max-age=60");
        if (error.code === "webhook_version_mismatch" || error.code === "webhook_read_failed") assert.deepEqual(error.error, event);
        return true;
      });
    } else {
      const accepted = await verify();
      assert.equal(accepted.event_type, scenario.expect.eventType);
      assert.equal(accepted.api_version, date(scenario.expect.date));
      assert.equal(accepted.webhook_event_id, event.webhook_event_id);
      assert.equal(accepted.event_source, event.event_source);
      assert.equal(accepted.read_back, scenario.readBack ? true : undefined);
      if (!scenario.readBack) assert.deepEqual(accepted, event);
    }
    assert.deepEqual(requests, scenario.requests);
    for (const [index, request] of requests.entries()) {
      assert.equal(credentialHeaders[index].get("authorization"), request.endsWith("jwks.json") ? null : "Bearer test-fixture");
      assert.equal(credentialHeaders[index].get("flint-version"), request.endsWith("jwks.json") ? null : API_VERSION);
    }
  });
}

test("concurrent JWT checks share a JWKS load and unknown keys are throttled", async () => {
  const delivery = signedDelivery({ scheme: "jwt" }, origin);
  let loads = 0;
  const keys = [delivery.jwk];
  const fetch = async () => {
    loads++;
    return Response.json({ keys }, { headers: { "Cache-Control": "max-age=60" } });
  };
  const client = () => new Flint({ baseUrl: origin, webhookIssuer: origin, fetch });
  const verify = (flint, item) => flint.webhooks.verify(item.body, item.headers, { endpointId: endpoint });
  await Promise.all([verify(client(), delivery), verify(client(), delivery)]);
  const rotated = key("new");
  keys.push(rotated.jwk);
  const rotatedDelivery = signedDelivery({ scheme: "jwt" }, origin, rotated);
  await assert.rejects(verify(client(), rotatedDelivery), { code: "webhook_invalid" });
  assert.equal(loads, 1);
});

test("JWKS expiry honors Cache-Control and Age, with fresh keys required after expiry", async () => {
  const delivery = signedDelivery({ scheme: "jwt" }, origin);
  let loads = 0;
  const flint = new Flint({ baseUrl: origin, webhookIssuer: origin, fetch: async () => {
    return ++loads === 1 ? Response.json({ keys: [delivery.jwk] }, { headers: { "Cache-Control": "max-age=60", Age: "60" } })
      : new Response(null, { status: 503 });
  } });
  const verify = () => flint.webhooks.verify(delivery.body, delivery.headers, { endpointId: endpoint });
  await verify();
  await assert.rejects(verify, { code: "webhook_keys_unavailable" });
  assert.equal(loads, 2);
});

test("an unknown kid stays unavailable after a failed refresh until a successful refresh", async t => {
  let now = Date.now();
  t.mock.method(Date, "now", () => now);
  const original = signedDelivery({ scheme: "jwt" }, origin);
  const rotated = signedDelivery({ scheme: "jwt" }, origin, key("rotated"));
  let loads = 0;
  const flint = new Flint({ webhookIssuer: origin, fetch: async () => {
    if (++loads === 2) return new Response(null, { status: 503 });
    const keys = loads === 1 ? [original.jwk] : [rotated.jwk];
    return Response.json({ keys }, { headers: { "Cache-Control": "max-age=3600" } });
  } });
  const verify = item => flint.webhooks.verify(item.body, item.headers, { endpointId: endpoint });
  await verify(original);
  now += 61_000;
  await assert.rejects(verify(rotated), { code: "webhook_keys_unavailable" });
  await assert.rejects(verify(rotated), { code: "webhook_keys_unavailable" });
  await verify(original);
  assert.equal(loads, 2);
  now += 61_000;
  await verify(rotated);
  await assert.rejects(verify(original), { code: "webhook_invalid" });
  assert.equal(loads, 3);
});

test("webhook read-back has at most three seconds, including retries", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { body, headers, event } = signedDelivery({ scheme: "hmac", date: "2025-01-01" }, origin);
  for (const deadlineMs of [undefined, 500]) {
    const started = Promise.withResolvers();
    const flint = new Flint({ apiKey: "fixture", baseUrl: origin, deadlineMs, fetch: async (_url, { signal }) => {
      started.resolve(signal);
      return new Promise(() => {});
    } });
    const verified = flint.webhooks.verify(body, headers, { secret: secret("current") });
    const signal = await started.promise;
    assert.equal(signal.aborted, false);
    t.mock.timers.tick(deadlineMs ?? 3_000);
    assert.equal(signal.aborted, true);
    await assert.rejects(verified, { code: "webhook_read_failed", message: "The call deadline expired.", error: event });
  }
});

test("the default JWT issuer and JWKS origin are independent of the API proxy", async () => {
  const issuer = "https://api.withflintpay.com";
  const item = signedDelivery({ scheme: "jwt" }, issuer);
  const flint = new Flint({ baseUrl: origin, fetch: async (url) => {
    assert.equal(url, issuer + "/.well-known/jwks.json");
    return Response.json({ keys: [item.jwk] });
  } });
  const event = await flint.webhooks.verify(item.body, item.headers, { endpointId: endpoint });
  assert.equal(event.webhook_event_id, item.event.webhook_event_id);
});
