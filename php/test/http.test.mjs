import assert from "node:assert/strict";
import test from "node:test";
import { gzipSync } from "node:zlib";
import { keyServer, listen } from "../../scenarios/fault-server.mjs";
import scenarios from "../../scenarios/http.json" with { type: "json" };
import cases from "../../scenarios/keys.json" with { type: "json" };
import { sdkVersion } from "../../generator/inputs.mjs";
import { date } from "../../scenarios/webhook-fixture.mjs";
import { php } from "./php.mjs";

test("printable key bytes and local rejections", async t => {
  const { baseUrl, received } = await keyServer(t);
  assert.equal(await php("keys", { baseUrl, cases }), cases.length);
  assert.deepEqual(received, cases.filter(c => c.header).map(c => Buffer.from(c.header)));
});

test("HTTP scenarios", { concurrency: 6 }, async t => {
  await Promise.all(scenarios.map(({ name, call, server, requests, expect }) => t.test(name, async t => {
    const captured = [];
    const handler = async (req, res) => {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      captured.push({ method: req.method, path: req.url, headers: req.headers,
        origin: "http://" + req.headers.host, body: Buffer.concat(chunks).toString(), at: performance.now() });
      const step = server[captured.length - 1];
      if (!step || step.action === "disconnect") return req.socket.destroy();
      if (step.action === "hang") return;
      const headers = { ...step.headers };
      for (const [key, value] of Object.entries(headers)) {
        if (value === "$httpDateIn5Seconds") headers[key] = new Date(Date.now() + 5000).toUTCString();
        if (value.startsWith("http://other.invalid")) headers[key] = value.replace("http://other.invalid", other);
      }
      if (step.action === "cut_body") headers["Content-Length"] = "200";
      if ("json" in step) headers["Content-Type"] = "application/json";
      res.writeHead(step.status, headers);
      if (step.action === "cut_body") return res.end('{"data":', () => req.socket.destroy());
      for (const chunk of step.chunks ?? []) res.write(chunk);
      res.end("json" in step ? JSON.stringify(step.json) : step.text);
    };
    const baseUrl = await listen(t, handler);
    const other = requests.some(r => r.origin) && await listen(t, handler);
    // On PHP the key option is absent on "none" methods. Use the raw escape
    // hatch to exercise the shared rule for a supplied key on those routes.
    if (call.method === "oauth.revokeToken" && call.options?.idempotencyKey) call.raw = ["POST", "/v1/oauth/revoke"];
    const actual = await php("call", { baseUrl, call });
    assert.equal(captured.length, requests.length, JSON.stringify(actual));
    assert.deepEqual(actual.attempts, captured.map(c => c.method));
    if (call.credential) assert.equal(actual.loads, 1);
    const substitutions = {
      $date: date(), $agent: `flint-php/${sdkVersion}`, $customAgent: `store/1 flint-php/${sdkVersion}`,
    };
    for (const [index, expected] of requests.entries()) {
      const hit = captured[index];
      assert.equal(hit.path, expected.path);
      assert.equal(hit.method, expected.method);
      assert.equal(hit.origin, expected.origin ? other : baseUrl);
      for (const [key, value] of Object.entries(expected.headers)) {
        const sent = hit.headers[key] ?? null;
        if (value === "$generated" && !substitutions.$generated) {
          assert.match(sent, /^[0-9a-f-]{36}$/);
          substitutions.$generated = sent;
        }
        assert.equal(sent, substitutions[value] ?? value, key);
      }
      if ("json" in expected) {
        assert.deepEqual(JSON.parse(hit.body), expected.json);
        assert.equal(hit.headers["content-type"], "application/json");
      } else {
        assert.equal(hit.body, expected.text ?? "");
        if ("text" in expected) assert.equal(hit.headers["content-type"], "application/x-www-form-urlencoded");
      }
    }
    if (expect.minWaitMs !== undefined) assert.ok(captured[1].at - captured[0].at >= expect.minWaitMs);
    if (expect.items) assert.deepEqual(actual.items, expect.items);
    if (actual.signatureError) {
      assert.equal(name, "required caller key is never generated");
      assert.equal(expect.error.code, "invalid_input");
      return;
    }
    if (expect.error) assert.ok(actual.error, JSON.stringify(actual));
    else {
      assert.equal(actual.error, undefined, JSON.stringify(actual.error));
      const expected = typeof expect.value === "string" ? expect.value.replace("$baseUrl", baseUrl) : expect.value;
      assert.deepEqual(actual.value, expect.undefined ? null : expected);
    }
    for (const section of ["error", "response"]) {
      for (const [key, value] of Object.entries(expect[section] ?? {})) {
        if (key === "headers" && value !== null) {
          assert.partialDeepStrictEqual(actual[section].headers, value);
          continue;
        }
        assert.deepEqual(actual[section][key], substitutions[value] ?? value, key);
      }
    }
  })));
});

test("a bodyless write sends a zero length and accepts a compressed success", async t => {
  let hits = 0;
  const baseUrl = await listen(t, (req, res) => {
    hits++;
    assert.equal(req.method, "POST");
    assert.equal(req.headers["content-length"], "0");
    assert.match(req.headers["accept-encoding"], /gzip/);
    res.writeHead(201, { "content-encoding": "gzip", "content-type": "application/json" });
    res.end(gzipSync('{"data":{"customer_id":"cus_created"}}'));
  });
  const result = await php("call", { baseUrl, call: { method: "customers.create" } });
  assert.deepEqual(result.value, { customer_id: "cus_created" });
  assert.equal(hits, 1);
});
