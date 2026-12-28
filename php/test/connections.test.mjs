import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { once } from "node:events";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { constants, createSecureServer } from "node:http2";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import scenarios from "../../scenarios/connections.json" with { type: "json" };
import { listen } from "../../scenarios/fault-server.mjs";
import { php } from "./php.mjs";

const supportsGuard = execFileSync("php", ["-r", "echo (int) defined('CURLOPT_PREREQFUNCTION');"], { encoding: "utf8" }) === "1";

function certificate(t) {
  const dir = mkdtempSync(join(tmpdir(), "flint-tls-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const cert = join(dir, "cert.pem"), key = join(dir, "key.pem");
  execFileSync("openssl", ["req", "-x509", "-newkey", "ec", "-pkeyopt", "ec_paramgen_curve:P-256",
    "-nodes", "-days", "1", "-subj", "/CN=localhost", "-addext", "subjectAltName=IP:127.0.0.1",
    "-keyout", key, "-out", cert], { stdio: "ignore" });

  return { cert, credentials: { allowHTTP1: true, key: readFileSync(key), cert: readFileSync(cert) } };
}

async function secureServer(t, credentials, handle) {
  const tls = createSecureServer(credentials, handle);
  const connections = new Set();
  tls.on("connection", socket => connections.add(socket));
  t.after(() => {
    for (const socket of connections) socket.destroy();
    tls.close();
  });
  tls.listen(0, "127.0.0.1");
  await once(tls, "listening");
  return `https://127.0.0.1:${tls.address().port}`;
}

for (const pool of [false, true]) test(`forked processes read the right orders over TLS (pool=${pool})`, async t => {
  if (!Number(execFileSync("php", ["-r", "echo (int) function_exists('pcntl_fork');"]))) return t.skip("pcntl unavailable");
  const { cert, credentials } = certificate(t);
  const readers = new Map(), keys = [];
  const baseUrl = await secureServer(t, credentials, (req, res) => {
    req.resume();
    if (req.method === "POST") {
      keys.push(req.headers["idempotency-key"]);
      return res.end('{"data":{}}');
    }
    const n = Number(req.url.split("_").at(-1));
    const socket = req.stream?.session ?? req.socket;
    if (!readers.has(socket)) readers.set(socket, []);
    readers.get(socket).push(n);
    const data = { order_id: "ord_" + n, pricing_amounts: { total_money: { amount: n * 100 } } };
    setTimeout(() => { if (!res.destroyed) res.end(JSON.stringify({ data })); }, 3);
  });
  const rounds = 6;
  assert.equal(await php("fork", { baseUrl, rounds, pool }, ["-d", `curl.cainfo=${cert}`]), true);
  const groups = [...readers.values()];
  const parents = groups.filter(reads => reads[0] === 0);
  const children = groups.filter(reads => reads[0] !== 0);
  assert.deepEqual(parents.flat(), Array(2 * (rounds + 1)).fill(0));
  if (pool) {
    // A child shutdown can close the parent's TLS connection. The next
    // parent read must still work, and consecutive reads must reuse it.
    assert.ok(parents.every(reads => reads.length % 2 === 0));
    assert.equal(children.length, rounds * 4);
    for (const reads of children) assert.deepEqual(reads, Array.from({ length: 10 }, (_, i) => reads[0] + i));
  } else {
    assert.ok(groups.every(reads => reads.length === 1), "no idle connection may survive a read when pcntl can fork");
  }
  assert.equal(new Set(children.flat()).size, rounds * 40);
  assert.ok(keys.every(Boolean));
  assert.equal(new Set(keys).size, rounds * 4, "children must generate distinct keys");
});

test("every wire attempt is visible, including HTTP/2 over TLS", { concurrency: 4 }, async t => {
  const { cert, credentials } = certificate(t);
  const faults = ["http1", "tls", ...(supportsGuard ? ["goaway", "reset", "refused", "downgrade"] : [])];
  await Promise.all(faults.flatMap(fault => scenarios.map(({ name, call, prime, server, requests, expect }) =>
    t.test(`${fault} ${name}`, async t => {
      const received = [], sockets = [], versions = [];
      const handle = async (req, res) => {
        const socket = req.socket;
        const stream = req.stream;
        stream?.on("error", () => {});
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const idempotencyKey = req.headers["idempotency-key"];
        sockets.push(stream?.session ?? socket);
        versions.push(req.httpVersionMajor);
        received.push({ method: req.method, path: req.url, ...(idempotencyKey && { idempotencyKey }),
          ...(chunks.length && { body: Buffer.concat(chunks).toString() }) });
        const step = received.length === 1 ? server.prime : received.length === 2 ? server.firstWrite : server.resend;
        if (step.action === "disconnect_after_body") {
          if (fault === "goaway") {
            const session = stream.session;
            session.goaway(constants.NGHTTP2_NO_ERROR, stream.id);
            return setImmediate(() => session.destroy());
          }
          if (fault === "refused") return stream.close(constants.NGHTTP2_REFUSED_STREAM);
          if (fault === "reset") return stream.close(constants.NGHTTP2_CANCEL);
          if (fault === "downgrade") return stream.close(constants.NGHTTP2_HTTP_1_1_REQUIRED);
          return stream ? stream.session.destroy() : socket.destroy();
        }
        res.writeHead(step.status, { "content-type": "application/json" }).end(JSON.stringify(step.json));
      };
      const baseUrl = fault === "http1" ? await listen(t, handle) : await secureServer(t, credentials, handle);
      const result = await php("call", { baseUrl, prime, call: {
        ...call, options: { ...call.options, timeoutMs: 1500 },
      } }, ["-d", `curl.cainfo=${cert}`]);
      assert.deepEqual(received, requests, JSON.stringify(result));
      assert.equal(versions[0], fault === "http1" ? 1 : 2);
      assert.ok(versions.slice(1).every(v => v === (fault === "http1" || !supportsGuard ? 1 : 2)));
      assert.equal(new Set(sockets).size, sockets.length, "writes cannot reuse connections");
      assert.equal(result.attempts.filter(method => method === "POST").length, received.length - 1);
      assert.equal(received.length - 1, expect.writes);
      for (const [field, value] of Object.entries(expect.error)) assert.equal(result.error[field], value, field);
    }))));
});

test("authentication, redirects and Expect cannot make libcurl resend", async t => {
  for (const status of [401, 407, 417, 307]) {
    let hits = 0;
    const baseUrl = await listen(t, async (req, res) => {
      hits++;
      for await (const _ of req) { /* consume the upload */ }
      assert.equal(req.headers.expect, undefined);
      res.writeHead(status, { "WWW-Authenticate": "Basic", "Proxy-Authenticate": "Basic", Location: "/other" }).end();
    });
    const result = await php("call", { baseUrl, call: { method: "request", raw: ["POST", "/future"], params: { data: "x".repeat(1_100_000) } } });
    assert.equal(result.error.outcome, "unknown");
    assert.equal(result.error.status, status);
    assert.equal(hits, 1);
  }
});

test("one byte at a time cannot extend an attempt or a call", async t => {
  for (const [options, code] of [[{ timeoutMs: 90 }, "request_timeout"], [{ deadlineMs: 90 }, "deadline_exceeded"]]) {
    let hits = 0;
    const baseUrl = await listen(t, (req, res) => {
      hits++;
      req.resume();
      res.writeHead(200);
      const timer = setInterval(() => res.write(" "), 8);
      res.on("close", () => clearInterval(timer));
    });
    const call = { ...scenarios[0].call, options: { ...options, maxRetries: 0, idempotencyKey: "pay:fixture" } };
    const result = await php("call", { baseUrl, call });
    assert.equal(hits, 1);
    assert.equal(result.error.code, code);
    assert.equal(result.error.outcome, "unknown");
    assert.equal(result.error.idempotencyKey, "pay:fixture");
    assert.ok(result.elapsed >= 65 && result.elapsed < 230, result.elapsed);
  }
});

test("a retry wait consumes the same deadline as the response", async t => {
  let hits = 0;
  const baseUrl = await listen(t, (req, res) => {
    req.resume();
    if (++hits === 1) res.writeHead(503, { "Retry-After-Ms": "90" }).end();
  });
  const call = { ...scenarios[0].call, options: { deadlineMs: 210, idempotencyKey: "pay:fixture" } };
  const result = await php("call", { baseUrl, call });
  assert.equal(hits, 2);
  assert.equal(result.error.code, "deadline_exceeded");
  assert.equal(result.error.outcome, "unknown");
  assert.ok(result.elapsed >= 180 && result.elapsed < 285, result.elapsed);
});

test("overlapping reads borrow separate handles until each body finishes", async t => {
  let pending;
  const sockets = [];
  const baseUrl = await listen(t, (req, res) => {
    sockets.push(req.socket);
    if (req.url === "/pending") {
      pending = res;
      return res.flushHeaders();
    }
    if (req.url === "/release") pending.end("pending");
    res.end(req.url.slice(1));
  });
  assert.equal(await php("overlap", { baseUrl }, ["-d", "disable_functions=pcntl_fork,pcntl_rfork"]), true);
  assert.equal(sockets.length, 4);
  assert.equal(sockets[0], sockets[1]);
  assert.notEqual(sockets[1], sockets[2]);
  assert.equal(sockets[2], sockets[3]);
});

test("proxy credentials go on the first write, even a 407 never sends it again", async t => {
  for (const status of [200, 407]) {
    const attempts = [];
    const proxy = await listen(t, async (req, res) => {
      const body = [];
      for await (const chunk of req) body.push(chunk);
      attempts.push([req.method, req.url, req.headers["proxy-authorization"], Buffer.concat(body).toString()]);
      res.writeHead(status, { "proxy-authenticate": "Basic realm=fixture" }).end('{"data":{}}');
    });
    const http_proxy = proxy.replace("http://", "http://fixture:password@");
    const call = { method: "request", raw: ["POST", "/future"], params: { item: 1 } };
    const result = await php("call", { baseUrl: "http://flint.invalid", call }, [], { http_proxy, no_proxy: "", NO_PROXY: "" });
    assert.deepEqual(attempts, [["POST", "http://flint.invalid/future", "Basic " + Buffer.from("fixture:password").toString("base64"), '{"item":1}']]);
    if (status === 407) assert.equal(result.error.status, status);
    else assert.deepEqual(result.value, { data: {} });
  }
});

test("connection errors identify the cause without disclosing the URL or credentials", async t => {
  const { credentials } = certificate(t);
  const baseUrl = await secureServer(t, credentials, () => assert.fail("untrusted connection"));
  const call = { method: "request", raw: ["POST", "/future?token=private"], params: { secret: "body-marker" } };
  for (const [url, args, reason] of [
    [baseUrl, [], /certificate/],
    [baseUrl, ["-d", "disable_functions=curl_multi_exec"], /curl_multi_exec/],
    ["http://127.0.0.1:1", [], /refused/],
  ]) {
    const { error } = await php("call", { baseUrl: url, call }, args);
    assert.equal(error.errorCode, "connection_error");
    assert.equal(error.outcome, "unknown");
    assert.match(error.message, reason);
    assert.doesNotMatch(error.message, /private|fixture|body-marker/);
  }
});
