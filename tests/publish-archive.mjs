import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { publishArgs } from "../scripts/release.mjs";

test("npm publish reads the tested local archive without GitHub access", t => {
  const cwd = mkdtempSync(join(tmpdir(), "publish-check-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  mkdirSync(join(cwd, "releases"));
  const archive = "releases/sdk.tgz";
  copyFileSync(archive, join(cwd, archive));
  const result = execFileSync("npm", [...publishArgs("latest"), "--dry-run", "--offline", "--json"], {
    cwd, encoding: "utf8",
    env: { PATH: process.env.PATH, HOME: cwd, GIT_ALLOW_PROTOCOL: "file", npm_config_update_notifier: "false" },
  });
  const pkg = JSON.parse(readFileSync("node/package.json"));
  const output = JSON.parse(result);
  const packed = output[pkg.name] ?? output;
  assert.equal(packed.name, "@flintpay/sdk");
  assert.equal(packed.version, pkg.version);
  assert.equal(packed.integrity, "sha512-" + createHash("sha512").update(readFileSync(archive)).digest("base64"));
});
