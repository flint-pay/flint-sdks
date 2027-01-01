import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { listen } from "../../scenarios/fault-server.mjs";
import { installedWebhookTest, pem, signInTests } from "../../scenarios/sign-in.mjs";
import { endpoint, signedDelivery } from "../../scenarios/webhook-fixture.mjs";
import { php } from "./php.mjs";

signInTests((t, input) => php("sign-in", input, [], { FLINT_API_KEY: "unrelated-merchant" }));
installedWebhookTest((t, input) => php("sign-in-webhook", input, privateTemp(t), { FLINT_API_KEY: "" }));

test("partner and workload clients share signing keys for compatible deliveries without signing in", async t => {
  const delivery = signedDelivery({ scheme: "jwt" }, "https://api.withflintpay.com");
  assert.equal(await php("sign-in-webhook", { delivery, endpoint, pem }, privateTemp(t), { FLINT_API_KEY: "" }), true);
});

function privateTemp(t) {
  const dir = mkdtempSync(join(tmpdir(), "flint-sign-in-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return ["-d", "sys_temp_dir=" + dir, "-d", "zend.exception_ignore_args=0"];
}

test("cache integrity, broken cache, secret dumps, traces and webhook key files", async t => {
  assert.equal(await php("sign-in-private", { pem }, privateTemp(t)), true);
});

test("a payment's own timeout or deadline can expire during sign-in", async () => {
  assert.equal(await php("sign-in", { epoch: 1_800_000_000, limits: true }), true);
});

test("cURL stops a hanging workload sign-in at the payment timeout", async t => {
  const sent = [];
  const baseUrl = await listen(t, req => {
    sent.push(req.url);
    req.resume();
  });
  const elapsed = await php("sign-in", { epoch: 1_800_000_000, stall: true, baseUrl });
  assert.deepEqual(sent, ["/v1/oauth/token"]);
  assert.ok(elapsed >= 1900 && elapsed < 3000, "sign-in took " + elapsed + " ms");
});

test("a process one minute behind reuses a shared token until its own clock moves before the start", async t => {
  const args = privateTemp(t);
  const now = 1_800_000_000;
  let grants = 0;
  const reads = [];
  const baseUrl = await listen(t, async (req, res) => {
    req.resume();
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/v1/oauth/token") {
      res.end(JSON.stringify({ access_token: "marker" + ++grants, expires_in: 900, mode: "live" }));
    } else {
      reads.push(req.headers.authorization);
      res.end('{"data":{}}');
    }
  });
  const page = times => php("sign-in-page", { baseUrl, pem, times, id: 1 }, args);
  await page([now]);
  await page([now - 60, now - 59]);
  await page([now - 59, now - 60]);
  assert.deepEqual(reads, ["Bearer marker1", "Bearer marker1", "Bearer marker1", "Bearer marker1", "Bearer marker2"]);
  assert.equal(grants, 2);
});

test("PHP processes share fresh and renewing tokens across merchants", async t => {
  const args = privateTemp(t);
  let grants = 0;
  const reads = [];
  const renewing = Promise.withResolvers(), release = Promise.withResolvers();
  const baseUrl = await listen(t, async (req, res) => {
    req.resume();
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/v1/oauth/token") {
      const token = "fpat_marker" + ++grants;
      if (grants === 2) {
        renewing.resolve();
        await release.promise;
      }
      res.end(JSON.stringify({ access_token: token, expires_in: 900, mode: "live" }));
    } else {
      reads.push({ matches: req.url === "/v1/orders/ord_" + req.headers["flint-merchant-id"]?.slice(4),
        grant: Number(req.headers.authorization?.split("marker")[1]) });
      res.end('{"data":{}}');
    }
  });
  const page = (id, at) => php("sign-in-page", { baseUrl, pem, now: 1_800_000_000 + at, id }, args);
  await page(0, 0);
  await Promise.all(Array.from({ length: 20 }, (_, i) => page(i, 599)));
  assert.equal(grants, 1);
  assert.ok(reads.every(r => r.matches && r.grant === 1));
  // A slow exchange leaves the previous token available to other processes.
  const first = page(0, 600);
  try {
    await Promise.race([renewing.promise, first.then(() => assert.fail("No renewal"))]);
    await Promise.all(Array.from({ length: 20 }, (_, i) => page(i, 601)));
    assert.ok(reads.every(r => r.matches && r.grant === 1));
  } finally {
    release.resolve();
    await first;
  }
  await page(1, 602);
  assert.equal(grants, 2);
  assert.equal(reads.length, 43);
  assert.ok(reads.slice(41).every(r => r.matches && r.grant === 2));
});
