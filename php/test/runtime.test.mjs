import assert from "node:assert/strict";
import test from "node:test";
import { listen } from "../../scenarios/fault-server.mjs";
import { php } from "./php.mjs";
import delays from "../../scenarios/retry-delays.json" with { type: "json" };

test("server retry waits include bounded jitter within the deadline", async () => {
  assert.deepEqual(await php("retry-delays", delays), delays.map(c => c.wait));
});

test("credentials, diagnostics, models, exact JSON and downloads", async () => {
  assert.equal(await php("runtime", {}), true);
});

test("event iteration reads live data and stops without reconnecting", async t => {
  let hits = 0;
  const baseUrl = await listen(t, (req, res) => {
    hits++;
    res.writeHead(200, { "Content-Type": "text/event-stream" });
    res.write('data: {"first":true}\r\n\r\n');
    // Keep the response open until the consumer has already returned.
  });
  assert.equal(await php("stream", { baseUrl }), true);
  assert.equal(await php("stream", { baseUrl, cancel: true }), "request_cancelled");
  assert.equal(hits, 2);
});
