import assert from "node:assert/strict";
import test from "node:test";
import { inspect } from "node:util";
import { serialize } from "node:v8";
import Flint from "../dist/index.js";
import { retryDelay } from "../dist/timing.js";
import { secret, signedDelivery } from "../../scenarios/webhook-fixture.mjs";
import { checkMissingKey } from "./credential-cases.mjs";
import delays from "../../scenarios/retry-delays.json" with { type: "json" };

test("server retry waits include bounded jitter within the deadline", t => {
  t.mock.method(Date, "now", () => 1700000000000);
  const random = t.mock.method(Math, "random");
  for (const { headers, random: sample, remaining = 60000, wait } of delays) {
    random.mock.mockImplementation(() => sample);
    assert.equal(retryDelay(new Headers(headers), 0, remaining), wait, JSON.stringify(headers));
  }
});

test("retry delays parse integer, decimal and HTTP-date forms without permissive dates", t => {
  t.mock.method(Date, "now", () => 1700000000000);
  t.mock.method(Math, "random", () => 0);
  const cases = [
    ["5", 5000], ["0.25", 250], [" 5", 5000], ["5 ", 5000],
    ["+5", 250], ["1e3", 250], ["-1", 250], ["tomorrow", 250], ["garbage", 250],
    ["Tue, 14 Nov 2023 22:13:25 GMT", 5000], ["Tue, 14 Nov 2023 22:13:15 GMT", 0],
    ["Wed, 14 Nov 2023 22:13:25 GMT", 250], ["Fri, 31 Feb 2023 22:13:25 GMT", 250], ["2023-11-14", 250],
  ];
  for (const [header, want] of cases) assert.equal(retryDelay(new Headers({ "Retry-After": header }), 0), want, header);
  assert.equal(retryDelay(undefined, 5), 4000);
});

test("a missing or blank environment key fails at call time, before dispatch", async t => {
  const prior = process.env.FLINT_API_KEY;
  t.after(() => {
    if (prior === undefined) delete process.env.FLINT_API_KEY;
    else process.env.FLINT_API_KEY = prior;
  });
  delete process.env.FLINT_API_KEY;
  await checkMissingKey({
    current: signedDelivery({ scheme: "hmac" }),
    older: signedDelivery({ scheme: "hmac", date: "2026-02-01" }),
    secret: secret("current"),
  });
  const sent = [];
  const client = new Flint({ fetch: async (_url, { headers }) => {
    sent.push(headers.get("Authorization"));
    return Response.json({ data: [] });
  } });
  for (const blank of ["", "  \t "]) {
    process.env.FLINT_API_KEY = blank;
    await assert.rejects(client.orders.list(), { code: "credential_error", outcome: "not_applied" });
  }
  assert.deepEqual(sent, []);
  process.env.FLINT_API_KEY = "configured-later";
  await client.orders.list();
  assert.deepEqual(sent, ["Bearer configured-later"]);
});

test("options, environment and one resolved credential keep retries in the same namespace", async t => {
  const value = "credential-marker";
  const prior = process.env.FLINT_API_KEY;
  process.env.FLINT_API_KEY = value;
  t.after(() => {
    if (prior === undefined) delete process.env.FLINT_API_KEY;
    else process.env.FLINT_API_KEY = prior;
  });
  let loaded = 0;
  let requests = [];
  const fetch = async (_url, { headers }) => {
    requests.push(headers.get("authorization"));
    if (requests.length === 1) return new Response(null, { status: 502, headers: { "Retry-After": "0" } });
    return Response.json({ data: {} });
  };
  for (const value of [undefined, "", "  "]) assert.throws(() => new Flint({ apiKey: value }), { code: "invalid_input" });
  assert.throws(() => new Flint(undefined), { code: "invalid_input" });
  assert.throws(() => new Flint(null), { code: "invalid_input" });
  t.mock.method(globalThis, "fetch", fetch);
  await new Flint().orders.list();
  assert.deepEqual(requests, [`Bearer ${value}`, `Bearer ${value}`]);
  requests = [];
  await new Flint({ apiKey: null, fetch }).orders.list();
  assert.deepEqual(requests, [null, null]);
  requests = [];
  await new Flint({ apiKey: () => `call-${++loaded}`, fetch, maxRetries: 0 })
    .orders.list(undefined, { maxRetries: 1 });
  assert.equal(loaded, 1);
  assert.deepEqual(requests, ["Bearer call-1", "Bearer call-1"]);
});

test("undefined options preserve scoped defaults, except that an explicit undefined token fails", async () => {
  const sent = [];
  const client = new Flint({ apiKey: "fallback", fetch: async (_url, { headers }) => {
    sent.push(headers);
    return Response.json({ data: {} });
  } }).with({
    merchantId: "merchant", sandboxId: "sandbox", mode: "test", token: "scoped",
    headers: { "x-trace": "fixture" }, idempotencyKey: "saved",
  });
  assert.throws(() => client.with({ token: undefined }), { code: "invalid_input" });
  await assert.rejects(client.orders.list(undefined, { token: undefined }), { code: "invalid_input" });
  await assert.rejects(client.request("GET", "/v1/orders", undefined, { token: undefined }), { code: "invalid_input" });
  assert.equal(sent.length, 0);
  const scoped = client.with({ merchantId: undefined, headers: undefined, mode: undefined });
  await scoped.orders.create({}, { sandboxId: undefined, idempotencyKey: undefined, headers: undefined });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].get("Authorization"), "Bearer scoped");
  assert.equal(sent[0].get("Flint-Merchant-Id"), "merchant");
  assert.equal(sent[0].get("Flint-Mode"), "test");
  assert.equal(sent[0].get("Flint-Sandbox-Id"), "sandbox");
  assert.equal(sent[0].get("Idempotency-Key"), "saved");
  assert.equal(sent[0].get("X-Trace"), "fixture");
});

test("raw JSON stays intact across known and unknown routes, including lists", async () => {
  const body = { data: [{ order_id: "ord_fixture" }], next_page_token: "more", meta: { extra: true }, future: 1 };
  const client = new Flint({ apiKey: "fixture", fetch: async () => Response.json(body) });
  for (const path of ["/v1/orders", "/v1/future", "/v1/invoices/inv_fixture/pdf", "/v1/webhook-events/stream"]) {
    assert.deepEqual(await client.request("GET", path), body);
  }
  assert.deepEqual(await client.request("POST", "/v1/oauth/revoke", { token: "fixture" }), body);
});

test("Flint errors show guidance while preserving the raw payload privately", async () => {
  const credential = "private-credential-fixture";
  const body = "private-body-fixture";
  const marker = "private-header-fixture";
  const diagnosticId = "req_01KWM6WAHG3N9Q8T2V5XRZ7C4A";
  const fetch = async () => Response.json({ error: {
    type: "validation_error", code: "INVALID_REQUEST", message: "Check the note.",
    param: "buyer_note", request_id: diagnosticId, error_source: "caller",
    doc_url: "https://developers.withflintpay.com/docs/errors#invalid_request",
    remediation: { retry: "none", next_steps: "Send a shorter note." },
    details: [{ message: body }],
  } }, { status: 400, headers: { "X-Private": marker } });
  const flint = new Flint({ apiKey: credential, maxRetries: 0, fetch });
  const verify = err => {
    for (const output of [err.message, inspect(err), JSON.stringify(err), err.stack, serialize(err)]) {
      assert.ok(!output.includes(credential));
      assert.ok(!output.includes(body));
      assert.ok(!output.includes(marker));
    }
    return true;
  };
  await assert.rejects(flint.orders.create({ buyer_note: body }), err => {
    assert.equal(err.error.details[0].message, body);
    assert.equal(err.details, err.error.details);
    assert.equal(err.message, "Check the note.");
    assert.equal(err.headers.get("x-private"), marker);
    assert.equal(err.unanswered, false);
    assert.throws(() => { err.headers = null; }, TypeError);
    assert.throws(() => { err.unanswered = true; }, TypeError);
    for (const detail of ["INVALID_REQUEST", "buyer_note", diagnosticId, "Send a shorter note."]) {
      assert.ok(inspect(err).includes(detail));
    }
    return verify(err);
  });
  const offline = new Flint({
    apiKey: credential, maxRetries: 0, fetch: async () => { throw new Error(`${credential} ${body}`); },
  });
  await assert.rejects(offline.orders.create({ buyer_note: body }), err => {
    assert.deepEqual(err.details, []);
    return verify(err);
  });
});

test("invalid request budgets fail locally and GET retry defaults to three attempts", async () => {
  let sent = 0;
  const flint = new Flint({ apiKey: "fixture", maxRetries: 0, fetch: async () => {
    sent++;
    return new Response(null, { status: 503, headers: { "Retry-After": "0" } });
  } });
  for (const budget of [-1, NaN, Infinity, 0.5, 2 ** 31]) {
    for (const option of ["maxRetries", "timeoutMs", "deadlineMs"]) {
      await assert.rejects(flint.orders.list(undefined, { [option]: budget }), { code: "invalid_input" });
    }
  }
  assert.equal(sent, 0);
  const defaults = new Flint({ apiKey: "fixture", fetch: async () => {
    sent++;
    return new Response(null, { status: 503, headers: { "Retry-After": "0" } });
  } });
  await assert.rejects(defaults.orders.list(), { code: "http_error", outcome: "not_applied" });
  assert.equal(sent, 3);
});

test("stream metadata and iteration share one request and early exit cancels the stream", async () => {
  let requests = 0;
  let cancelled = false;
  const bytes = new TextEncoder().encode('id: whev_one\r\nevent: order.paid\r\ndata: {"note":"é"}\r\n\r\n');
  const flint = new Flint({ apiKey: "fixture", fetch: async () => {
    requests++;
    return new Response(new ReadableStream({
      start(controller) {
        for (const byte of bytes) controller.enqueue(Uint8Array.of(byte));
      },
      cancel() { cancelled = true; },
    }), { headers: { "Content-Type": "text/event-stream; charset=utf-8", "X-Request-Id": "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D" } });
  } });
  const stream = flint.webhookEvents.stream();
  assert.equal(requests, 0);
  const { response } = await stream.withResponse();
  assert.equal(response.requestId, "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D");
  for await (const event of stream) {
    assert.deepEqual(event, { id: "whev_one", event: "order.paid", data: { note: "é" } });
    break;
  }
  for await (const event of stream) assert.fail(`Unexpected event ${event}`);
  assert.equal(requests, 1);
  assert.equal(cancelled, true);
});

test("the call deadline is capped at an hour and is checked after loading credentials", async () => {
  let sent = 0;
  const fetch = async () => { sent++; return Response.json({ data: {} }); };
  const flint = new Flint({ fetch, apiKey: () => {
    const until = performance.now() + 30;
    while (performance.now() < until) { /* Simulate a synchronous credential supplier. */ }
    return "fixture";
  } });
  await assert.rejects(flint.orders.pay("ord_fixture", { action: "pay" }, {
    deadlineMs: 3_600_001, idempotencyKey: "pay:fixture",
  }), { code: "invalid_input", outcome: "not_applied" });
  await assert.rejects(flint.orders.pay("ord_fixture", { action: "pay" }, {
    deadlineMs: 15, idempotencyKey: "pay:fixture",
  }), { code: "deadline_exceeded", outcome: "not_applied" });
  assert.equal(sent, 0);
  await flint.orders.list(undefined, { deadlineMs: 3_600_000 });
  assert.equal(sent, 1);
});

test("with does not propagate a raw API date", async () => {
  const dates = [];
  const flint = new Flint({ apiKey: "fixture", fetch: async (_url, { headers }) => {
    dates.push(headers.get("Flint-Version"));
    return Response.json({ data: [] });
  } }).with({ apiVersion: "2026-02-01" });
  await flint.orders.list();
  await flint.orders.list(undefined, { apiVersion: "2026-02-01" });
  await flint.request("GET", "/v1/orders", undefined, { apiVersion: "2026-09-07" });
  assert.deepEqual(dates, [flint.apiVersion, flint.apiVersion, "2026-09-07"]);
});

test("a gateway error cannot expose an invalid request ID", async () => {
  const privateMarker = "echoed credential marker";
  const flint = new Flint({ apiKey: "fixture", fetch: async () => Response.json({ error: {
    code: "INVALID_REQUEST", request_id: privateMarker,
  } }, { status: 400, headers: { "X-Request-Id": privateMarker } }) });
  await assert.rejects(flint.orders.create({ line_items: [] }), error => {
    assert.equal(error.code, "http_error");
    assert.equal(error.requestId, undefined);
    assert.ok(!inspect(error).includes(privateMarker));
    assert.ok(!JSON.stringify(error).includes(privateMarker));
    return true;
  });
});

test("only the API firewall's 403 can omit the origin request ID", async () => {
  const block = {
    code: "FORBIDDEN", type: "authorization_error", error_source: "caller", message: "Request blocked.",
    doc_url: "https://developers.withflintpay.com/docs/errors#forbidden", remediation: { retry: "none" },
    details: [{ code: "FORBIDDEN", reason: "request_blocked" }],
  };
  for (const [status, error, answered] of [
    [403, block, true], [403, { ...block, details: [] }, false], [502, block, false],
    [403, { ...block, doc_url: "" }, false], [403, { ...block, error_source: 1 }, false],
    [403, { ...block, type: null }, false], [403, { ...block, request_id: "invalid" }, false],
  ]) {
    const client = new Flint({ apiKey: "fixture", maxRetries: 0, fetch: async () => Response.json({ error }, { status }) });
    await assert.rejects(client.orders.create({}), {
      code: answered ? "FORBIDDEN" : "http_error", unanswered: !answered,
    });
  }
});

test("recognizes its errors from another bundled copy of the SDK", async () => {
  const { FlintError } = await import("../dist/index.js");
  const copy = await import("../dist/error.js?copy");
  assert.notEqual(copy.FlintError, FlintError);
  const error = new copy.FlintError("Refused.", { code: "ACTION_NOT_ALLOWED", outcome: "unknown", retry: "none" });
  assert.ok(error instanceof FlintError && error instanceof Error);
  class AppError extends FlintError {}
  assert.ok(!(error instanceof AppError));
  assert.ok(new AppError("Refused.", { code: "x", outcome: "unknown", retry: "none" }) instanceof FlintError);
  for (const value of [new Error("x"), { code: "x" }, null, undefined, "x"]) assert.ok(!(value instanceof FlintError));
  assert.ok(!inspect(error).includes("brand") && !inspect(error).includes("Symbol("));
  assert.deepEqual(Object.keys(error), Object.keys(new FlintError("Refused.", { code: "x", outcome: "unknown", retry: "none" })));
});
