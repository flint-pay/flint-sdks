import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { build } from "esbuild";
import { keyServer } from "../../scenarios/fault-server.mjs";
import { expectedHeaders } from "./key-cases.mjs";
import { secret, signedDelivery } from "../../scenarios/webhook-fixture.mjs";

test("workerd sends only accepted ASCII keys, creates, lists, and verifies JWT and HMAC webhooks", async t => {
  const { baseUrl, received } = await keyServer(t);
  const dir = await mkdtemp(join(tmpdir(), "flint-sdk-workerd-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await build({
    entryPoints: [fileURLToPath(new URL("./workerd-worker.mjs", import.meta.url))],
    define: {
      jwtFixture: JSON.stringify(signedDelivery({ scheme: "jwt" }, "https://flint.invalid")),
      credentialFixtures: JSON.stringify({
        current: signedDelivery({ scheme: "hmac" }),
        older: signedDelivery({ scheme: "hmac", date: "2026-02-01" }),
        secret: secret("current"),
      }),
    },
    outfile: join(dir, "bundle.js"), bundle: true, format: "esm", minify: true, platform: "neutral",
  });
  // Only the wire binding leaves workerd, to check the bytes on a loopback socket.
  const config = join(dir, "config.capnp");
  await writeFile(config, `
using Workerd = import "/workerd/workerd.capnp";
const config :Workerd.Config = (services = [
  (name = "wire", external = (address = "${new URL(baseUrl).host}", http = ())),
  (name = "test", worker = (
    compatibilityDate = "2026-06-01",
    modules = [(name = "bundle.js", esModule = embed "bundle.js")],
    bindings = [(name = "wire", service = "wire")],
    globalOutbound = (name = "fixture", entrypoint = "api")
  )),
  (name = "fixture", worker = (
    compatibilityDate = "2026-06-01",
    modules = [(name = "bundle.js", esModule = embed "bundle.js")],
    globalOutbound = "fixture"
  ))
]);
`);
  const workerd = fileURLToPath(new URL("../node_modules/.bin/workerd", import.meta.url));
  await promisify(execFile)(workerd, ["test", config, "test:default"], { timeout: 20_000 });
  assert.deepEqual(received, expectedHeaders.map(key => Buffer.from(key)));
});
