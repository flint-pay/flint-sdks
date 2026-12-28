import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { appendFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { packNode, prepareComposer } from "../packaging/pack.mjs";
import { candidate, digest } from "./contract.mjs";

const output = resolve(process.argv[2] ?? "releases");
const release = candidate(process.env.GITHUB_EVENT_NAME === "push");
const temp = mkdtempSync(join(tmpdir(), "sdk-check-"));
const run = (cmd, ...args) => execFileSync(cmd, args, { stdio: "inherit" });

function scan(root) {
  // These PEM parsers contain the literal header they recognize.
  const reviewed = {
    "node/dist/partner.js": "4def889e23d6e43b049bd3534f697dbfbb77504d0ee7827aa096e574f1a6e28c",
    "php/src/PartnerApp.php": "fb833ef8ebdb4c56a48c69e971a4e6fb9da357551f5886029d3fba7282b8593d",
  };
  const result = spawnSync("python3", ["scripts/scan-public-artifacts.py", root], { encoding: "utf8" });
  assert.ok([0, 1].includes(result.status), result.stderr);
  const { findings, files_scanned } = JSON.parse(result.stdout);
  assert.equal(result.status, Number(findings.length > 0));
  assert.ok(files_scanned > 0);
  for (const [file, kind] of findings) {
    assert.equal(kind, "private key", file);
    assert.ok(Object.hasOwn(reviewed, file), "Unexpected private key in " + file);
    assert.equal(digest(readFileSync(join(root, file))), reviewed[file],
      "Review the changed file " + file + " before updating the reviewed lists in scripts/build.mjs and scripts/sdk-release/scan.mjs.");
  }
  for (const file of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (file.isDirectory()) continue;
    assert.ok(file.isFile());
    const body = readFileSync(join(file.parentPath, file.name), "utf8");
    assert.ok(!/\/(?:home|Users|root)\/|\.(?:internal|ts\.net)\b|\b(?:issue|PR) #\d+/i.test(body), file.name);
  }
  console.log("Scanned", files_scanned, "package files");
}

try {
  for (const lang of ["node", "php"]) {
    const out = join(temp, lang);
    run("node", "generator/build.ts", lang === "node" ? "--source" : "--php", "--out", out);
    run("diff", "-qr", lang + "/generated", out);
  }
  prepareComposer(".");
  run("git", "diff", "--exit-code", "HEAD", "--", ".gitattributes", "composer.json", "LICENSE");
  for (const lang of ["node", "php"]) {
    run("npm", "--prefix", lang, "test");
    run("npm", "--prefix", lang, "run", "typecheck");
  }
  run("git", "diff", "--exit-code", "HEAD", "--", "node", "php");
  mkdirSync(output, { recursive: true });
  const npm = join(output, "sdk.tgz");
  const php = join(output, "flint.zip");
  renameSync(packNode(output), npm);
  run("git", "archive", "--format=zip", "--prefix=flint/", "--output=" + php, "HEAD");
  const root = join(temp, "packages");
  mkdirSync(join(root, "node"), { recursive: true });
  run("tar", "-xzf", npm, "--strip-components=1", "-C", join(root, "node"));
  const expected = ["LICENSE", "composer.json", "php/README.md", "php/autoload.php", "php/phpstan.neon"];
  for (const dir of ["php/generated", "php/src"]) {
    for (const file of readdirSync(dir, { recursive: true })) if (file.endsWith(".php")) expected.push(dir + "/" + file);
  }
  const paths = execFileSync("unzip", ["-Z1", php], { encoding: "utf8" }).trim().split("\n").filter(p => !p.endsWith("/"));
  assert.deepEqual(paths.sort(), expected.map(p => "flint/" + p).sort());
  run("unzip", "-q", php, "-d", temp);
  for (const path of expected) assert.ok(readFileSync(path).equals(readFileSync(join(temp, "flint", path))), path);
  for (const file of ["php", "LICENSE", "composer.json"]) renameSync(join(temp, "flint", file), join(root, file));
  scan(root);
  for (const [key, path] of Object.entries({ npm, php })) {
    const hash = digest(readFileSync(path));
    console.log(key, release.version, hash);
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, key + "=" + hash + "\n");
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
