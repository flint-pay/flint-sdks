import assert from "node:assert/strict";
import test from "node:test";
import { inspect } from "node:util";
import Flint, { FlintError } from "@flintpay/sdk";
import { PartnerApp } from "@flintpay/sdk/partner";
import { workloadIdentity } from "@flintpay/sdk/workload";
import { installedWebhookTest, pem, rsa, signInTests } from "../../scenarios/sign-in.mjs";

process.env.FLINT_API_KEY = "unrelated-merchant";
const install = { merchant_id: "mer_a", mode: "test", sandbox_id: "test_a" };
const pay = (client, merchant = "a", overrides) => client.orders.pay("ord_" + merchant, { action: "pay" },
  { idempotencyKey: "pay:fixture", ...overrides });
const failure = error => {
  assert.ok(error instanceof FlintError);
  return [error.code, error.outcome, error.retry];
};

signInTests(async (t, input) => {
  const { baseUrl, epoch, source } = input;
  let time = epoch;
  t.mock.method(Date, "now", () => time * 1000);
  t.mock.method(performance, "now", () => (time - epoch) * 1000);
  const platform = () => {
    if (source === "throws") throw new Error("secret-marker");
    return source === "junk" ? "secret-marker" : "platform.secret.marker\n";
  };
  const partner = () => new PartnerApp({ clientId: "fpc_app", baseUrl, ...(source === "assertion"
    ? { assertion: platform } : { privateKey: input.pem, keyId: "key1" }) });
  if (input.callbacks) {
    const app = partner();
    const starts = await Promise.all(input.callbacks.slice(0, -1).map(() => app.startInstall(input.params)));
    const results = [];
    for (const [i, { attempt: kind, field }] of input.callbacks.entries()) {
      const { state, attempt } = starts[i] ?? starts.at(-1);
      time = epoch + (kind === "expired" ? 3601 : 0);
      const query = new URLSearchParams({ state, ...(kind === "decline" ? { error: "access_denied" } : { code: kind === "reused" ? "success" : kind }) });
      const saved = kind === "wrong" ? starts[i + 1].attempt : kind === "missing" ? undefined
        : kind === "malformed" ? "invalid" : field ? { ...attempt, [field]: [] } : attempt;
      results.push(await app.finishInstall("?" + query, saved).catch(error => {
        assert.equal(error.unanswered, kind === "lost");
        return failure(error);
      }));
    }
    return { starts, results };
  }
  if (input.overrides) {
    const app = partner();
    assert.throws(() => app.merchant({ merchant_id: "mer_a", mode: "test" }), { code: "invalid_input" });
    const bound = app.merchant(install).with({ timeoutMs: 5000 });
    for (const options of [...input.overrides, { merchantId: undefined }]) {
      assert.throws(() => bound.with(options), { code: "invalid_input" });
      await assert.rejects(pay(bound, "a", options), { code: "invalid_input", outcome: "not_applied" });
      await assert.rejects(bound.request("GET", "/v1/orders", undefined, options), { code: "invalid_input" });
    }
    return;
  }
  const results = [];
  let app, cloud;
  for (const { at, merchant = "a", mode = "test", reply, token } of input.calls) {
    time = epoch + (at ?? 0);
    try {
      const client = ["workload", "junk", "throws"].includes(source)
        ? cloud ??= new Flint({ baseUrl, apiKey: workloadIdentity("wid_1", platform, { baseUrl }) })
        : (app ??= partner()).merchant({ merchant_id: "mer_" + merchant, mode, sandbox_id: "test_" + merchant });
      const { response } = await pay(client.with({ maxRetries: reply === "drop" ? 0 : 2, headers: { "X-Extra": "preserved" } }), merchant).withResponse();
      assert.equal(response.replayed, reply === "replay");
      results.push("ok");
    } catch (error) {
      results.push(failure(error));
      assert.equal(error.idempotencyKey, token ? "pay:fixture" : undefined);
      if (!token) assert.equal(error.unanswered, false);
      if (input.grants[0] === 401) {
        assert.equal(error.message, "Flint sign-in failed. The client assertion has expired.");
        assert.equal(error.status, 401);
        assert.equal(error.requestId, input.requestId);
        assert.equal(error.headers.get("x-request-id"), input.requestId);
        assert.equal(error.error.error, "invalid_client");
      }
    }
  }
  return results;
});

installedWebhookTest(async (t, { baseUrl, endpoint, delivery, pem }) => {
  delete process.env.FLINT_API_KEY;
  t.after(() => { process.env.FLINT_API_KEY = "unrelated-merchant"; });
  const owner = new Flint({ baseUrl, webhookIssuer: baseUrl, apiKey: workloadIdentity("wid_owner", () => "a.b.c", { baseUrl }) });
  const app = new PartnerApp({ baseUrl, clientId: "fpc_app", privateKey: pem });
  const event = await owner.webhooks.verify(delivery.body, delivery.headers, { endpointId: endpoint });
  assert.equal(event.event_source, "installed_merchants");
  await app.merchant(event.source).orders.get(event.data.object.order_id);
});

test("check the key before consent without asking a platform to sign", async () => {
  const params = { redirect_uri: "https://example.com/callback", mode: "test" };
  for (const privateKey of [rsa, "broken", "-----BEGIN PRIVATE KEY-----\nbroken\n-----END PRIVATE KEY-----"]) {
    const app = new PartnerApp({ clientId: "fpc_app", privateKey });
    await assert.rejects(app.startInstall(params), { code: "credential_error", outcome: "not_applied", unanswered: false });
  }
  let calls = 0;
  const app = new PartnerApp({ clientId: "fpc_app", assertion: () => { calls++; return "a.b.c"; } });
  await app.startInstall(params);
  assert.equal(calls, 0);
});

test("50 simultaneous calls share one sign-in without sharing merchants", async () => {
  let grants = 0;
  const app = new PartnerApp({ clientId: "fpc_app", privateKey: pem, fetch: async (url, { headers }) => {
    if (url.endsWith("/oauth/token")) {
      grants++;
      return Response.json({ mode: "test", access_token: "fpat_marker", expires_in: 900 });
    }
    assert.ok(url.endsWith("/" + headers.get("flint-merchant-id")));
    assert.equal(headers.get("flint-sandbox-id"), "test_" + url.at(-1));
    return Response.json({ data: {} });
  } });
  await Promise.all(Array.from({ length: 50 }, (_, index) => {
    const id = index % 2 ? "a" : "b";
    const ref = { ...install, merchant_id: "mer_" + id, sandbox_id: "test_" + id };
    return app.merchant(ref).orders.get(ref.merchant_id);
  }));
  assert.equal(grants, 1);
});

for (const slow of ["platform", "endpoint"]) test("other callers keep their token during a stalled " + slow + " renewal", async t => {
  let now = 0, calls = 0, grants = 0;
  t.mock.method(performance, "now", () => now);
  const started = Promise.withResolvers(), release = Promise.withResolvers();
  const pause = () => {
    started.resolve();
    return release.promise;
  };
  const source = workloadIdentity("wid_1", async () => {
    if (++calls === 2 && slow === "platform") await pause();
    return "a.b.c";
  }, { fetch: async () => {
    if (++grants === 2 && slow === "endpoint") await pause();
    return Response.json({ access_token: "marker" + grants, expires_in: 900, workload_identity_id: "wid_1" });
  } });
  assert.equal(await source(), "marker1");
  now = 600_000;
  const renewal = source();
  try {
    await started.promise;
    const nextTurn = new Promise(resolve => setImmediate(() => resolve("blocked")));
    assert.equal(await Promise.race([source(), nextTurn]), "marker1");
    now = 840_000;
    assert.equal(source(), renewal, "the final minute cannot use the old token");
  } finally {
    release.resolve();
    await renewal;
  }
  assert.equal(await source(), "marker2");
  assert.equal(calls, 2);
  assert.equal(grants, 2);
});

test("elapsed time expires a token even when the wall clock moves back", async t => {
  let wall = Date.now(), elapsed = 0, grants = 0;
  t.mock.method(Date, "now", () => wall);
  t.mock.method(performance, "now", () => elapsed);
  const source = workloadIdentity("wid_1", () => "a.b.c", { fetch: async () =>
    Response.json({ access_token: "marker" + ++grants, expires_in: 900, workload_identity_id: "wid_1" }) });
  assert.equal(await source(), "marker1");
  wall -= 600_000;
  assert.equal(await source(), "marker1");
  wall += 901_000;
  elapsed += 901_000;
  assert.equal(await source(), "marker2");
});

for (const [option, code] of [["timeoutMs", "request_timeout"], ["deadlineMs", "deadline_exceeded"]]) {
  test(option + " can expire during sign-in without sending the payment", async () => {
    const platform = Promise.withResolvers();
    let payments = 0;
    const source = workloadIdentity("wid_1", () => platform.promise, { fetch: async () =>
      Response.json({ access_token: "marker", expires_in: 900, workload_identity_id: "wid_1" }) });
    const client = new Flint({ apiKey: source, fetch: async () => { payments++; return Response.json({ data: {} }); } });
    try {
      await assert.rejects(pay(client, "a", { [option]: 10 }), { code, outcome: "not_applied", unanswered: false });
    } finally {
      platform.resolve("a.b.c");
      await source();
    }
    assert.equal(payments, 0);
  });
}

test("a hanging provider releases the next caller after ten seconds", async t => {
  const controller = new AbortController();
  t.mock.method(AbortSignal, "timeout", ms => {
    assert.equal(ms, 10_000);
    return controller.signal;
  });
  let calls = 0;
  const source = workloadIdentity("wid_1", () => {
    if (++calls === 1) {
      queueMicrotask(() => controller.abort());
      return new Promise(() => {});
    }
    return "a.b.c";
  }, { fetch: async () => Response.json({ access_token: "fwat_marker", expires_in: 300, workload_identity_id: "wid_1" }) });
  await assert.rejects(source(), { code: "credential_error", outcome: "not_applied" });
  AbortSignal.timeout.mock.restore();
  assert.ok(await source() === "fwat_marker");
  assert.equal(calls, 2);
});

test("no PEM, JWT, token or provider message in inspections, JSON or traces", async () => {
  const fetch = async (url, { body }) => {
    const cloud = new URLSearchParams(body).has("subject_token");
    return Response.json(url.endsWith("/oauth/token")
      ? { mode: "test", access_token: "secret-marker", expires_in: 900, ...(cloud && { workload_identity_id: "wid_1" }) }
      : { data: {} });
  };
  const app = new PartnerApp({ clientId: "fpc_app", privateKey: pem, fetch });
  const client = app.merchant(install);
  const source = workloadIdentity("wid_1", () => "platform.secret.marker", { fetch });
  const cloud = new Flint({ apiKey: source, fetch });
  await Promise.all([pay(client), pay(cloud)]);
  const values = [app, client, source, cloud];
  for (const code of ["secret-marker", "ENOENT"]) {
    const broken = workloadIdentity("wid_1", () => {
      throw Object.assign(new Error("platform.secret.marker"), { code, name: "secret-marker" });
    });
    const error = await pay(new Flint({ apiKey: broken, fetch })).catch(e => e);
    assert.equal(error.message, "The function that gets your platform's token failed with " + (code === "ENOENT" ? code : "Error") + ".");
    values.push(broken, error, error.stack);
  }
  const echoed = new PartnerApp({ clientId: "fpc_app", privateKey: pem, fetch: async (_url, { body }) => {
    const jwt = new URLSearchParams(body).get("client_assertion");
    return Response.json({ error: "invalid_client", error_description: "Rejected " + jwt }, { status: 401 });
  } });
  const refusal = await pay(echoed.merchant(install)).catch(error => error);
  assert.equal(refusal.code, "credential_error");
  values.push(refusal, refusal.stack);
  for (const value of values) {
    const dump = inspect(value, { depth: null, showHidden: true }) + JSON.stringify(value) + String(value);
    assert.ok(!/secret[-.]marker|-----BEGIN PRIVATE KEY|eyJhbGci/.test(dump), "credential in diagnostic output");
  }
});
