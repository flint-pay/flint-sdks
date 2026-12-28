import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { build } from "esbuild";
import { operations } from "../dist/generated.js";

async function countSource(folder, include = () => true) {
  const entries = await readdir(folder, { withFileTypes: true });
  let count = 0;
  for (const entry of entries) {
    const path = resolve(folder, entry.name);
    if (entry.isDirectory() && entry.name !== "node_modules") count += await countSource(path, include);
    if (entry.isFile() && include(entry.name) && /\.(ts|mjs|php)$/.test(entry.name)) {
      const source = await readFile(path, "utf8");
      count += source.split("\n").filter(line =>
        line.trim() !== "" && !(path.endsWith(".php") && /^\s*(?:\/\/|\/\*|\*)/.test(line))).length;
    }
  }
  return count;
}

async function bundleSize(entry) {
  const { outputFiles, metafile } = await build({
    entryPoints: [fileURLToPath(new URL(entry, import.meta.url))],
    bundle: true, metafile: true, minify: true, platform: "neutral", format: "esm", write: false,
  });
  for (const path of Object.keys(metafile.inputs)) {
    assert.doesNotMatch(path, /\/(partner|workload|tokens)\.js$/, "The main entry must not load sign-in");
  }
  const bytes = outputFiles[0].contents;
  return { minified: bytes.byteLength, gzipped: gzipSync(bytes).byteLength };
}

const packageJson = JSON.parse(await readFile(new URL("../package.json", import.meta.url)));
// client.js includes the whole hand-written runtime. The public entry adds
// the generated bindings, operation table and webhook metadata.
const client = await bundleSize("../dist/client.js");
const full = await bundleSize("../dist/index.js");
const count = Object.values(operations).reduce((total, group) => total + Object.keys(group).length, 0);
console.log(`Full bundle (${count} operations): ${full.minified} minified bytes, ${full.gzipped} gzipped bytes`);
const php = fileURLToPath(new URL("../../php/", import.meta.url));
const node = fileURLToPath(new URL("../src/", import.meta.url));
const phpSignIn = name => ["PartnerApp.php", "WorkloadIdentity.php", "TokenSource.php"].includes(name);
const nodeSignIn = name => ["partner.ts", "workload.ts", "tokens.ts"].includes(name);
const phpCode = await countSource(resolve(php, "src"), name => !phpSignIn(name)) +
  (await readFile(resolve(php, "autoload.php"), "utf8")).split("\n").filter(line => line.trim()).length;
const limits = [
  ["PHP sign-in code lines", await countSource(resolve(php, "src"), phpSignIn), 270],
  ["Node sign-in nonblank lines", await countSource(node, nodeSignIn), 250],
  ["PHP client code lines", phpCode, 1_500],
  ["Generator nonblank lines", await countSource(fileURLToPath(new URL("../../generator/", import.meta.url))), 3_000],
  ["Client nonblank lines", await countSource(node, name => !nodeSignIn(name)), 1_500],
  ["Client minified bytes", client.minified, 26_000],
  ["Client gzipped bytes", client.gzipped, 10_000],
  // Adding 20 and 40 operations measured 147 and 140 minified bytes each. The limits stay above
  // that so that ordinary API growth doesn't fail here.
  ["Generated minified bytes per operation", (full.minified - client.minified) / count, 160],
  ["Generated gzipped bytes per operation", (full.gzipped - client.gzipped) / count, 25],
  ["Runtime dependencies", Object.keys({ ...packageJson.dependencies, ...packageJson.optionalDependencies, ...packageJson.peerDependencies }).length, 0],
];
for (const [label, actual, max] of limits) console.log(`${label}: ${Number(actual.toFixed(2))} / ${max}`);
for (const [label, actual, max] of limits) assert.ok(actual <= max, `${label} exceeds ${max}`);
