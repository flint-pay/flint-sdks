import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  constants, copyFileSync, cpSync, lstatSync, mkdirSync, mkdtempSync, readFileSync,
  readdirSync, rmSync, writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const readJSON = (path) => JSON.parse(readFileSync(path, "utf8"));
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

// Hash the sorted paths, executable bits and SHA-256 digests of all regular files.
// No archive timestamps, permissions beyond the executable bit, or absolute paths enter it.
function treeHash(directory) {
  const files = [];
  function visit(path) {
    const status = lstatSync(join(directory, path));
    if (status.isDirectory()) {
      for (const name of readdirSync(join(directory, path)).sort()) {
        visit(path ? `${path}/${name}` : name);
      }
    } else if (status.isFile() && path) {
      files.push([path, Boolean(status.mode & 0o100), sha256(readFileSync(join(directory, path)))]);
    } else {
      throw new Error(`Expected a source directory with regular files: ${path || directory}`);
    }
  }
  visit("");
  assert.ok(files.length, "Vendored source is empty");
  return sha256(JSON.stringify(files));
}

async function prepare(tag, destination, requireMainSource) {
  const source = join(root, "js");
  const lock = readJSON(join(root, "sdk.lock.json")).js;
  assert.match(lock.revision, /^[0-9a-f]{40}$/, "Pin a full Flint commit in sdk.lock.json");
  if (requireMainSource) {
    assert.equal(lock.onMain, true, "Re-vendor from merged Flint main before publishing");
  }
  const hash = treeHash(source);
  assert.equal(hash, lock.sha256, "Vendored js/ tree differs from sdk.lock.json");
  console.log(`Verified js/ SHA-256 ${hash} (Flint ${lock.revision})`);
  const pkg = readJSON(join(source, "package.json"));
  const commit = execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).trim();
  assert.equal(pkg.name, "@flintpay/js");
  assert.equal(tag, `js-v${pkg.version}`, "Tag must match @flintpay/js version");

  const temp = mkdtempSync(join(tmpdir(), "flint-js-release-"));
  const project = join(temp, "source");
  const consumer = join(temp, "consumer");
  const output = join(temp, "archive");
  const run = (command, args, cwd) => execFileSync(command, args, { cwd, stdio: "inherit" });
  const scan = (dir) => run("python3", [join(root, "scripts/scan-public-artifacts.py"), dir], root);
  try {
    cpSync(source, project, { recursive: true, preserveTimestamps: true });
    assert.equal(treeHash(project), hash, "Vendored source changed during preparation");
    scan(project);
    mkdirSync(output);
    run("npm", ["ci", "--ignore-scripts", "--no-audit", "--no-fund"], project);
    run("npm", ["run", "build"], project);
    run("npm", ["run", "typecheck"], project);
    run("npm", ["test"], project);
    run("npm", ["run", "test:workerd"], project);
    run("npm", ["pack", "--ignore-scripts", "--pack-destination", output], project);
    const archiveName = `flintpay-js-${pkg.version}.tgz`;
    const archive = join(output, archiveName);
    const digest = sha256(readFileSync(archive));

    mkdirSync(consumer);
    writeFileSync(join(consumer, "package.json"), '{"private":true,"type":"module"}\n');
    const reactVersion = readJSON(join(project, "package-lock.json")).packages["node_modules/react"].version;
    run("npm", ["install", "--ignore-scripts", "--no-audit", "--no-fund", archive, `react@${reactVersion}`], consumer);
    run(process.execPath, ["--input-type=module", "-e", `
      import assert from "node:assert/strict";
      import { openCheckout, resumeCheckout } from "@flintpay/js";
      import { useResumeCheckout } from "@flintpay/js/react";
      import { createFlint } from "@flintpay/js/server";
      for (const entry of [openCheckout, resumeCheckout, useResumeCheckout, createFlint]) {
        assert.equal(typeof entry, "function");
      }
    `], consumer);

    // Node prefers the node condition, so use a browser bundle to exercise the browser export.
    const { build } = createRequire(join(project, "package.json"))("esbuild");
    const browserBundle = join(consumer, "browser.mjs");
    await build({
      stdin: { contents: 'import "@flintpay/js/server";', resolveDir: consumer },
      bundle: true,
      platform: "browser",
      format: "esm",
      outfile: browserBundle,
    });
    await assert.rejects(import(pathToFileURL(browserBundle)), /runs on your server/);

    assert.equal(sha256(readFileSync(archive)), digest, "Packed archive changed during its consumer tests");
    const plan = {
      package: pkg.name,
      version: pkg.version,
      tag,
      npmTag: pkg.version.includes("-") ? "next" : "latest",
      commit,
      sourceRevision: lock.revision,
      sourceSha256: lock.sha256,
      archive: archiveName,
      sha256: digest,
    };
    writeFileSync(join(output, "publication-plan.json"), JSON.stringify(plan, null, 2) + "\n");
    scan(output);
    mkdirSync(destination, { recursive: true });
    const prepared = join(destination, archiveName);
    copyFileSync(archive, prepared, constants.COPYFILE_EXCL);
    copyFileSync(join(output, "publication-plan.json"), join(destination, "publication-plan.json"), constants.COPYFILE_EXCL);
    console.log(`Prepared ${prepared} (SHA-256 ${digest})`);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

const [command, ...args] = process.argv.slice(2);
if (command === "hash" && args.length === 1) {
  console.log(treeHash(resolve(args[0])));
} else if (command === "prepare" && (args.length === 2 || (args.length === 3 && args[2] === "--require-main-source"))) {
  await prepare(args[0], resolve(args[1]), args[2] === "--require-main-source");
} else {
  throw new Error("Usage: release-flint-js.mjs hash <directory> | prepare <js-vVERSION> <output-directory> [--require-main-source]");
}
