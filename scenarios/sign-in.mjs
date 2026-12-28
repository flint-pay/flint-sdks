import assert from "node:assert/strict";
import { createHash, generateKeyPairSync, verify } from "node:crypto";
import test from "node:test";
import { listen } from "./fault-server.mjs";
import { date, endpoint, signedDelivery } from "./webhook-fixture.mjs";
import cases from "./sign-in.json" with { type: "json" };

const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
export const pem = privateKey.export({ format: "pem", type: "pkcs8" });
export const rsa = generateKeyPairSync("rsa", { modulusLength: 2048 }).privateKey.export({ format: "pem", type: "pkcs8" });
const requestId = "req_01KEZF7C00MPP0T9S0KH5BB4CC";
const epoch = 1_800_000_000;
const decode = part => JSON.parse(Buffer.from(part, "base64url"));
const challenge = verifier => createHash("sha256").update(verifier).digest("base64url");

export async function signInServer(t, scenario) {
  const seen = new Set(), codes = new Set(), payments = [], verifiers = [];
  let grants = 0, problem;
  const baseUrl = await listen(t, async (req, res) => {
    try {
      const headers = req.headers;
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const body = Buffer.concat(chunks).toString();
      res.setHeader("Content-Type", "application/json");
      res.setHeader("X-Request-Id", requestId);
      const reply = (status, json) => res.writeHead(status).end(JSON.stringify(json));
      assert.equal(req.method, "POST");
      if (req.url === "/v1/oauth/token") {
        assert.equal(headers.authorization, undefined);
        assert.match(headers["content-type"], /^application\/x-www-form-urlencoded/);
        const form = Object.fromEntries(new URLSearchParams(body));
        const index = grants++;
        const status = scenario.grants[index];
        assert.ok(status, "unexpected sign-in");
        const workload = scenario.source === "workload";
        if (workload) {
          assert.deepEqual(form, {
            grant_type: "urn:ietf:params:oauth:grant-type:token-exchange", subject_token_type: "urn:ietf:params:oauth:token-type:jwt",
            workload_identity_id: "wid_1", subject_token: "platform.secret.marker",
          });
        } else {
          assert.equal(form.client_id, "fpc_app");
          assert.equal(form.client_assertion_type, "urn:ietf:params:oauth:client-assertion-type:jwt-bearer");
          assert.equal(form.merchant_id, undefined);
          if (scenario.source === "assertion") {
            assert.ok(form.client_assertion === "platform.secret.marker");
          } else {
            const [header, payload, signature] = form.client_assertion.split(".");
            assert.deepEqual(decode(header), { alg: "ES256", typ: "JWT", kid: "key1" });
            assert.ok(verify("sha256", Buffer.from(header + "." + payload), { key: publicKey, dsaEncoding: "ieee-p1363" }, Buffer.from(signature, "base64url")));
            const { exp, jti, ...claims } = decode(payload);
            assert.deepEqual(claims, { iss: "fpc_app", sub: "fpc_app", aud: baseUrl });
            assert.ok(exp === epoch + 150 || scenario.calls?.some(call => exp === epoch + (call.at ?? 0) + 150));
            assert.match(jti, /^[\w-]{43}$/);
            assert.ok(!seen.has(jti), "each assertion works once");
            seen.add(jti);
          }
        }
        const token = { access_token: (workload ? "fwat_" : "fpat_") + "marker" + grants, token_type: "Bearer", expires_in: scenario.life ?? 900 };
        if (scenario.install) {
          assert.equal(form.grant_type, "authorization_code");
          assert.equal(form.redirect_uri, cases.install.params.redirect_uri);
          assert.match(form.code_verifier, /^[\w-]{43}$/);
          verifiers.push(challenge(form.code_verifier));
          if (codes.has(form.code)) return reply(400, { error: "invalid_grant", error_description: "The code was already used." });
          codes.add(form.code);
          if (form.code === "lost") return req.socket.destroy();
          return reply(200, { ...token, ...cases.install.result, refresh_token: "never-return-this", ...(form.code === "otherMerchant" && { merchant_id: "mer_b" }) });
        }
        if (!workload) assert.equal(form.grant_type, "client_credentials");
        if (status === "drop") return req.socket.destroy();
        if (status === 307) res.setHeader("Location", baseUrl + "/redirect");
        if (status >= 300) return reply(status, { error: "invalid_client", error_description: "The client assertion has expired." });
        return reply(200, { ...token, ...(workload ? { workload_identity_id: status === "wrong" ? "wid_other" : "wid_1" }
          : { mode: status === "wrong" ? "live" : form.mode }) });
      }
      const call = scenario.calls.filter(c => c.token)[payments.length];
      payments.push({ body, key: headers["idempotency-key"] });
      assert.ok(call, "unexpected payment");
      assert.equal(req.url, "/v1/orders/ord_" + (call.merchant ?? "a") + "/pay");
      const workload = scenario.source === "workload";
      assert.ok(headers.authorization === "Bearer " + (workload ? "fwat_" : "fpat_") + "marker" + call.token, "wrong credential");
      assert.equal(headers["flint-merchant-id"], workload ? undefined : "mer_" + (call.merchant ?? "a"));
      assert.equal(headers["flint-mode"], workload ? undefined : call.mode ?? "test");
      assert.equal(headers["flint-sandbox-id"], workload || call.mode === "live" ? undefined : "test_" + (call.merchant ?? "a"));
      assert.equal(headers["x-extra"], "preserved");
      assert.equal(headers["idempotency-key"], "pay:fixture");
      if (call.reply === "drop") return req.socket.destroy();
      if (call.reply === "replay") {
        assert.deepEqual(payments[1], payments[0]);
        res.setHeader("Idempotency-Replayed", "true");
      }
      if (call.reply === 401 || call.reply === 403) {
        return reply(call.reply, { error: {
          code: call.reply === 401 ? "INVALID_CREDENTIAL" : "FORBIDDEN", message: "Access denied.", request_id: requestId,
          type: "authentication", error_source: "flint", doc_url: "https://example.com", remediation: { retry: "none" },
          outcome: call.reply === 401 ? "unknown" : "not_applied",
        } });
      }
      reply(200, { data: {} });
    } catch (error) {
      problem ??= error;
      res.writeHead(400).end();
    }
  });
  return { baseUrl, verifiers, check() {
    if (problem) throw problem;
    assert.equal(grants, scenario.grants.length, "sign-in count");
    assert.equal(payments.length, scenario.calls?.filter(c => c.token).length ?? 0, "payment count");
  } };
}

export function signInTests(run) {
  test("two installs, PKCE, one-time codes, state and callback handling", async t => {
    const server = await signInServer(t, { install: true, grants: [200, 200, 200, 400] });
    const { starts, results } = await run(t, { ...cases.install, baseUrl: server.baseUrl, pem, epoch });
    server.check();
    assert.equal(new Set(starts.map(start => start.state)).size, starts.length);
    const hashes = starts.map(({ state, url, attempt }) => {
      assert.match(state, /^[\w-]{43}$/);
      assert.equal(attempt.state, state);
      assert.equal(attempt.mode, "test");
      const parsed = new URL(url);
      assert.equal(parsed.origin + parsed.pathname, server.baseUrl + "/v1/oauth/authorize");
      const code_challenge = challenge(attempt.code_verifier);
      assert.deepEqual(Object.fromEntries(parsed.searchParams), { ...cases.install.params, state, response_type: "code",
        client_id: "fpc_app", code_challenge_method: "S256", code_challenge });
      return code_challenge;
    });
    assert.equal(new Set(hashes).size, hashes.length);
    assert.deepEqual(server.verifiers, [...hashes.slice(-3), hashes.at(-1)]);
    assert.deepEqual(results, cases.install.callbacks.map(c => c.error ?? cases.install.result));
  });
  test("bound clients reject credentials and context overrides before signing in", async t => {
    const server = await signInServer(t, { grants: [] });
    await run(t, { overrides: cases.overrides, baseUrl: server.baseUrl, pem, epoch });
    server.check();
  });
  for (const scenario of cases.payments) test(scenario.name, async t => {
    const server = await signInServer(t, scenario);
    const key = {
      rsa, missing: "", badPem: "bad-secret-marker", escaped: pem.replaceAll("\n", "\\n"),
      windows: pem.replaceAll("\n", "\\r\\n"), spaces: pem.replaceAll("\n", " "),
    }[scenario.source] ?? pem;
    const results = await run(t, { ...scenario, baseUrl: server.baseUrl, pem: key, epoch, requestId });
    server.check();
    assert.deepEqual(results, scenario.calls.map(call => call.error ?? "ok"));
  });
}

export function installedWebhookTest(run) {
  test("an owner workload reads the platform's event before the app acts for the test install", async t => {
    const requests = [];
    const baseUrl = await listen(t, async (req, res) => {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const form = new URLSearchParams(Buffer.concat(chunks).toString());
      const h = req.headers;
      requests.push([req.method, req.url, h.authorization, h["flint-merchant-id"], h["flint-mode"], h["flint-sandbox-id"]]);
      res.setHeader("Content-Type", "application/json");
      if (req.url === "/.well-known/jwks.json") {
        res.setHeader("Cache-Control", "max-age=60");
        res.end(JSON.stringify({ keys: [delivery.jwk] }));
      } else if (req.url === "/v1/oauth/token") {
        const identity = form.get("workload_identity_id");
        if (identity === "wid_owner") {
          res.end(JSON.stringify({ access_token: "fwat_owner", expires_in: 900, workload_identity_id: identity, mode: "live" }));
        } else if (form.get("client_id") === "fpc_app" && form.get("mode") === "test") {
          res.end(JSON.stringify({ access_token: "fpat_install", expires_in: 900, mode: "test" }));
        } else {
          res.writeHead(401).end();
        }
      } else if (req.url === "/v1/webhook-events/whev_fixture" && h.authorization === "Bearer fwat_owner") {
        res.end(JSON.stringify({ data: { ...delivery.event, api_version: date(), data: { object: { order_id: "ord_current" } } } }));
      } else if (req.url === "/v1/orders/ord_current") {
        res.end('{"data":{}}');
      } else {
        res.writeHead(403).end();
      }
    });
    const install = { merchant_id: "mer_a", mode: "test", sandbox_id: "test_a", partner_app_install_id: "pai_1" };
    const delivery = signedDelivery({ scheme: "jwt", source: "installed_merchants", install, date: "2026-02-01" }, baseUrl);
    await run(t, { baseUrl, endpoint, delivery, pem });
    const anonymous = [undefined, undefined, undefined, undefined];
    assert.deepEqual(requests, [
      ["GET", "/.well-known/jwks.json", ...anonymous],
      ["POST", "/v1/oauth/token", ...anonymous],
      ["GET", "/v1/webhook-events/whev_fixture", "Bearer fwat_owner", undefined, undefined, undefined],
      ["POST", "/v1/oauth/token", ...anonymous],
      ["GET", "/v1/orders/ord_current", "Bearer fpat_install", "mer_a", "test", "test_a"],
    ]);
  });
}
