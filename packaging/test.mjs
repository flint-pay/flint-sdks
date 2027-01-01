// Run after both builds. Repeat --node and --tsc for other installed versions,
// and pass --bun /path/to/bun to run the same HTTP scenarios on Bun.
// --target runs one matrix job against an already built archive in releases/.
// --live also makes one unauthenticated orders read per installed package.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { sdkVersion } from "../generator/inputs.mjs";
import { packNode, packPhp } from "./pack.mjs";

const sdk = resolve(import.meta.dirname, "..");
const { values } = parseArgs({ options: {
  live: { type: "boolean" }, target: { type: "string" },
  node: { type: "string", multiple: true }, bun: { type: "string" }, tsc: { type: "string", multiple: true },
} });
const { target } = values;
if (target !== undefined) assert.ok(["node", "php", "bun", "workers"].includes(target));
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
  const nodes = !target || target === "node" ? values.node ?? [process.execPath] : [];
  for (const node of nodes) {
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
    run(node, "--input-type=commonjs", "-e", `
      const assert = require("node:assert/strict");
      const { default: Flint, FlintError } = require("@flintpay/sdk");
      assert.equal(typeof new Flint({ apiKey: null }).orders.create, "function");
      assert.equal(typeof FlintError, "function");
      assert.equal(typeof require("@flintpay/sdk/partner").PartnerApp, "function");
      assert.equal(typeof require("@flintpay/sdk/workload").workloadIdentity, "function");
    `);
    run(node, "--test", "--test-reporter=dot", "test/scenarios.test.mjs");
  }
  if (values.live && nodes.length) run(process.execPath, "--input-type=module", "-e", `
    import assert from "node:assert/strict";
    import Flint, { FlintError } from "@flintpay/sdk";
    const client = new Flint({ apiKey: null, maxRetries: 0 });
    await assert.rejects(async () => await client.orders.list(), e => e instanceof FlintError && e.status === 401);
  `);
  const bun = target === "bun" ? "bun" : values.bun;
  if (bun) {
    run(bun, "--version");
    run(bun, "test", "test/scenarios.test.mjs");
  }
  if (target && target !== "workers") return;
  const compilers = values.tsc ?? [join(modules, ".bin/tsc")];
  if (target === "workers") compilers.push("tsc");
  for (const tsc of compilers) {
    run(tsc, "--version");
    run(tsc, "--strict", "--noEmit", "--module", "NodeNext", "--target", "ES2023", "--lib", "ES2023",
      "--types", "node", "--typeRoots", join(modules, "@types"), "test/consumer.mts");
  }
  // Only the test runner needs these tools. The worker bundles the installed package.
  const installed = join(cwd, "node_modules");
  symlinkSync(join(modules, "esbuild"), join(installed, "esbuild"));
  // A pnpm .bin shim resolves relative to the consumer when symlinked.
  mkdirSync(join(installed, ".bin"), { recursive: true });
  symlinkSync(join(modules, "workerd/bin/workerd"), join(installed, ".bin/workerd"));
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
  if (values.live) run("php", "-r", String.raw`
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
  if (target) {
    const php = target === "php";
    const archive = resolve("releases", php ? "flint.zip" : "sdk.tgz");
    const expected = php ? process.env.PHP_SHA : process.env.NPM_SHA;
    if (process.env.GITHUB_ACTIONS || expected) {
      assert.equal(createHash("sha256").update(readFileSync(archive)).digest("hex"), expected, archive);
    }
    if (php) testPhp(archive);
    else testNode(archive);
  } else {
    testNode(packNode(temp));
    testPhp(packPhp(temp));
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
