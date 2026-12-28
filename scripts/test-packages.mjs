import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, readFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { sdkVersion } from "../generator/inputs.mjs";
import { digest } from "./contract.mjs";

const sdk = resolve(import.meta.dirname, "..");
const target = process.argv[2];
assert.ok(["node", "php", "bun", "workers"].includes(target));
const archive = resolve("releases", target === "php" ? "flint.zip" : "sdk.tgz");
const expected = target === "php" ? process.env.PHP_SHA : process.env.NPM_SHA;
if (process.env.GITHUB_ACTIONS || expected) assert.equal(digest(readFileSync(archive)), expected);
const temp = mkdtempSync(join(tmpdir(), "flint-packed-"));
function project(language, tests) {
  const cwd = join(temp, language);
  mkdirSync(join(cwd, "test"), { recursive: true });
  for (const file of tests) copyFileSync(join(sdk, language, "test", file), join(cwd, "test", file));
  return (cmd, ...args) => execFileSync(cmd, args, { cwd, stdio: "inherit" });
}

function testNode(archive) {
  const run = project("node", [
    "consumer.mts", "scenarios.test.mjs", "workerd.test.mjs", "workerd-worker.mjs", "credential-cases.mjs", "key-cases.mjs",
  ]);
  const cwd = join(temp, "node");
  writeFileSync(join(cwd, "package.json"), '{"private":true,"type":"module"}\n');
  run("npm", "install", "--offline", "--ignore-scripts", "--no-audit", "--no-fund", archive);
  const modules = join(sdk, "node/node_modules");
  const node = process.execPath;
  if (target === "node") {
    run(node, "--version");
    run(node, "--input-type=module", "-e", `
      import assert from "node:assert/strict";
      import { SDK_VERSION } from "@flintpay/sdk";
      import { PartnerApp } from "@flintpay/sdk/partner";
      import { workloadIdentity } from "@flintpay/sdk/workload";
      assert.equal(SDK_VERSION, process.argv[1]);
      assert.equal(typeof PartnerApp, "function");
      assert.equal(typeof workloadIdentity, "function");
    `, sdkVersion);
    run(node, "--test", "--test-reporter=dot", "test/scenarios.test.mjs");
  }
  if (target === "node") run(process.execPath, "--input-type=module", "-e", `
    import assert from "node:assert/strict";
    import Flint, { FlintError } from "@flintpay/sdk";
    const client = new Flint({ apiKey: null, maxRetries: 0 });
    await assert.rejects(async () => await client.orders.list(), e => e instanceof FlintError && e.status === 401);
  `);
  if (target === "bun") {
    run("bun", "--version");
    run("bun", "test", "test/scenarios.test.mjs");
  }
  if (target !== "workers") return;
  for (const tsc of [join(modules, ".bin/tsc"), "tsc"]) {
    run(tsc, "--version");
    run(tsc, "--strict", "--noEmit", "--module", "NodeNext", "--target", "ES2023", "--lib", "ES2023",
      "--types", "node", "--typeRoots", join(modules, "@types"), "test/consumer.mts");
  }
  // Only the test runner needs these tools. The worker bundles the installed package.
  for (const tool of ["esbuild", "workerd", ".bin"]) symlinkSync(join(modules, tool), join(cwd, "node_modules", tool));
  run(process.execPath, "--test", "test/workerd.test.mjs");
}

function testPhp(archive) {
  const run = project("php", ["http.test.mjs", "bootstrap.php", "call.php", "keys.php", "php.mjs"]);
  const cwd = join(temp, "php");
  const manifest = JSON.parse(execFileSync("unzip", ["-p", archive, "flint/composer.json"]));
  assert.ok(!("version" in manifest));
  // Supply the version as Packagist would, independently of the archive.
  const pkg = { ...manifest, version: sdkVersion, dist: { type: "zip", url: pathToFileURL(archive).href } };
  writeFileSync(join(cwd, "composer.json"), JSON.stringify({
    repositories: [{ type: "package", package: pkg }, { "packagist.org": false }],
    require: { "flintpay/flint": sdkVersion },
  }));
  run("composer", "install", "--no-cache", "--no-plugins", "--no-scripts", "--no-interaction", "--no-progress");
  symlinkSync("vendor/autoload.php", join(cwd, "autoload.php"));
  run("php", "-r", `require 'vendor/autoload.php'; echo PHP_VERSION, PHP_EOL;
    if (Flint\\Client::SDK_VERSION !== $argv[1]) exit(1);`, sdkVersion);
  run(process.execPath, "--test", "--test-reporter=dot", "test/http.test.mjs");
  run("php", "-r", String.raw`
    require 'vendor/autoload.php';
    try {
        Flint\Client::withoutKey()->with(maxRetries: 0)->orders->list();
    } catch (Flint\FlintException $e) {
        if ($e->status === 401) exit(0);
        throw $e;
    }
    throw new RuntimeException("Expected an unauthenticated request to fail.");
  `);
}

try {
  for (const dir of ["scenarios", "generator"]) symlinkSync(join(sdk, dir), join(temp, dir));
  if (target === "php") testPhp(archive);
  else testNode(archive);
} finally {
  rmSync(temp, { recursive: true, force: true });
}
