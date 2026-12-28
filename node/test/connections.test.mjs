import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { keyServer, listen } from "../../scenarios/fault-server.mjs";
import { checkKeyCases, expectedHeaders } from "./key-cases.mjs";
import test from "node:test";
import { setImmediate } from "node:timers/promises";
import Flint from "../dist/index.js";

const cases = JSON.parse(await readFile(new URL("../../scenarios/connections.json", import.meta.url)));

for (const { name, prime, call, server, requests, expect } of cases) {
  test(name, { timeout: 10_000 }, async t => {
    const sockets = [];
    const received = [];
    const baseUrl = await listen(t, async (req, res) => {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      sockets.push(req.socket);
      const idempotencyKey = req.headers["idempotency-key"];
      received.push({
        method: req.method, path: req.url, ...(idempotencyKey !== undefined && { idempotencyKey }),
        ...(chunks.length && { body: Buffer.concat(chunks).toString() }),
      });
      const step = received.length === 1 ? server.prime : received.length === 2 ? server.firstWrite : server.resend;
      if (step.action === "disconnect_after_body") return req.socket.destroy();
      res.writeHead(step.status, { "Content-Type": "application/json" }).end(JSON.stringify(step.json));
    });
    let writes = 0;
    const flint = new Flint({ apiKey: "fixture", baseUrl, fetch(url, init) {
      if (init.method === "POST") writes++;
      return fetch(url, init);
    } });
    const invoke = ({ method, ids = [], params, options }) => {
      const [group, action] = method.split(".");
      return flint[group][action](...ids, params, options);
    };
    await invoke(prime);
    // Give Fetch a turn to return the connection to its pool.
    await setImmediate();
    await assert.rejects(invoke(call), expect.error);
    assert.deepEqual(received, requests);
    assert.ok(sockets[0] === sockets[1], "The first write must reuse the read connection");
    assert.equal(writes, received.length - 1, "Every wire attempt must be visible to the SDK");
    assert.equal(writes, expect.writes);
  });
}

test("Node sends only accepted keys with the exact printable ASCII bytes", async t => {
  const { baseUrl, received } = await keyServer(t);
  const flint = new Flint({ apiKey: "fixture", baseUrl, maxRetries: 0 });
  await checkKeyCases(flint);
  assert.deepEqual(received, expectedHeaders.map(key => Buffer.from(key)));
});

test("a failed write reports the original padded idempotency key", async () => {
  const flint = new Flint({ apiKey: "fixture", maxRetries: 0, fetch: async () => new Response(null, { status: 503 }) });
  const idempotencyKey = " \trefund:42:1 ";
  await assert.rejects(flint.orders.create({}, { idempotencyKey }), { idempotencyKey, status: 503 });
});
