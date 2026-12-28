import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const childScript = fileURLToPath(new URL("./replay-child.mjs", import.meta.url));
const cases = [
  {
    call: "orders.pay", path: "/v1/orders/ord_fixture/pay", ids: ["ord_fixture"],
    params: { action: "pay" }, key: "pay:order:fixture",
    result: { order_payment_attempt: { order_payment_attempt_id: "opat_fixture", status: "succeeded" } },
  },
  {
    call: "refunds.create", path: "/v1/refunds", ids: [],
    params: { refund_type: "full", order_id: "ord_fixture" }, key: "refund:order:fixture",
    result: { refund_id: "ref_fixture", status: "succeeded" },
  },
];

for (const { path, result, ...command } of cases) {
  test(`${command.call} replays one committed effect after the calling process dies`, { timeout: 15_000 }, async t => {
    const directory = await mkdtemp(join(tmpdir(), "flint-sdk-replay-"));
    t.after(() => rm(directory, { recursive: true, force: true }));
    const journal = join(directory, "command.json");
    await writeFile(journal, JSON.stringify(command));

    const records = new Map();
    const effects = [];
    const captures = [];
    const committed = Promise.withResolvers();
    const requests = [];
    const server = createServer((req, res) => {
      const handled = (async () => {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const body = Buffer.concat(chunks).toString("utf8");
        const key = req.headers["idempotency-key"];
        captures.push({ key, body, method: req.method, path: req.url });
        if (req.method !== "POST" || req.url !== path || key !== command.key) {
          res.writeHead(400).end();
          throw new Error("Expected the saved command to reach the fault server.");
        }
        const prior = records.get(key);
        if (prior) {
          if (prior.body !== body) {
            res.writeHead(409).end();
            throw new Error("A replay changed the saved command.");
          }
          res.writeHead(200, { "content-type": "application/json", "idempotency-replayed": "true" }).end(prior.reply);
          return;
        }
        effects.push(result);
        records.set(key, { body, reply: JSON.stringify({ data: result }) });
        // The business state is committed. Leave this response pending so the
        // caller can die before seeing either headers or body.
        committed.resolve();
      })();
      handled.catch(committed.reject);
      requests.push(handled);
    });
    t.after(() => {
      server.closeAllConnections();
      if (server.listening) return new Promise(resolve => server.close(resolve));
    });
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    const baseUrl = `http://127.0.0.1:${server.address().port}`;

    const run = () => {
      const child = spawn(process.execPath, [childScript, journal, baseUrl], { stdio: ["ignore", "pipe", "pipe"] });
      t.after(() => { child.kill("SIGKILL"); });
      let stdout = "";
      let stderr = "";
      child.stdout.on("data", chunk => { stdout += chunk; });
      child.stderr.on("data", chunk => { stderr += chunk; });
      const exited = once(child, "close").then(([code, signal]) => ({ code, signal, stdout, stderr }));
      return { child, exited };
    };
    const first = run();
    await Promise.race([
      committed.promise,
      first.exited.then(({ stderr }) => { throw new Error(`Caller exited before commit. ${stderr}`); }),
    ]);
    assert.equal(first.child.kill("SIGKILL"), true);
    const killed = await first.exited;
    assert.equal(killed.signal, "SIGKILL");
    assert.equal(killed.stdout, "");
    const second = await run().exited;
    assert.equal(second.code, 0, second.stderr);
    assert.deepEqual(JSON.parse(second.stdout), { data: result, replayed: true, key: command.key });
    await Promise.all(requests);
    assert.equal(captures.length, 2);
    assert.deepEqual(captures[1], captures[0]);
    assert.deepEqual(JSON.parse(captures[0].body), command.params);
    assert.equal(records.size, 1);
    assert.deepEqual(effects, [result]);
  });
}
