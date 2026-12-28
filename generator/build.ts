import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { read, type OpenAPI } from "./openapi.ts";
import { writeNode } from "./node.ts";
import { defaultSpec, sdkVersion } from "./inputs.mjs";
import { buildPhp } from "./php.ts";

const generator = dirname(fileURLToPath(import.meta.url));
const repo = resolve(generator, "../..");
const pkg = resolve(generator, "../node");
const { values } = parseArgs({
  options: {
    version: { type: "string" }, spec: { type: "string" }, out: { type: "string" },
    source: { type: "boolean" }, php: { type: "boolean" }, dated: { type: "boolean" },
  },
});
if (values.version && values.spec) throw new Error("Pass either --version or --spec.");
if (values.source && (values.php || !values.out)) throw new Error("Use --source with --out DIR for TypeScript.");
const current = readFileSync(values.spec ?? defaultSpec);
const version = values.version;
if (version && !/^\d{4}-\d{2}-\d{2}$/.test(version)) throw new Error("Use --version YYYY-MM-DD.");
const bytes = version && JSON.parse(current.toString())["x-flint-api-version"] !== version
  ? readFileSync(resolve(generator, "../spec", version + ".json"))
  : current;
const out = resolve(values.out ?? (version ? join(pkg, ".dates", version) : join(pkg, "dist")));
if (values.spec && !values.out) throw new Error("--spec requires --out to preserve the default package.");
if (values.php) {
  buildPhp(read(JSON.parse(bytes.toString())), values.out, values.dated || Boolean(version));
  process.exit(0);
}
if (values.dated) throw new Error("--dated requires --php.");

function generate(src: string) {
  const contract = read(JSON.parse(bytes.toString()) as OpenAPI);
  mkdirSync(src, { recursive: true });
  writeFileSync(join(src, "generated.ts"), writeNode(contract));
  writeFileSync(join(src, "version.ts"), `export const SDK_VERSION = ${JSON.stringify(sdkVersion)};\n`);
  writeFileSync(join(src, "index.ts"), [
    'export { Flint, Flint as default, API_VERSION, FlintError } from "./generated.js";',
    'export type * from "./generated.js";',
    'export { SDK_VERSION } from "./version.js";',
    "",
  ].join("\n"));
  return contract;
}
if (values.source) {
  generate(out);
  process.exit(0);
}

const hash = createHash("sha256").update(bytes);
const clientSource = join(pkg, "src");
function sourceFiles(folder: string) {
  return readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile() && /\.[cm]?tsx?$/.test(entry.name))
    .map(entry => relative(folder, join(entry.parentPath, entry.name))).sort();
}
const outputs = ["index.ts", "generated.ts", "version.ts", ...sourceFiles(clientSource)]
  .filter(file => !/\.d\.[cm]?ts$/.test(file))
  .flatMap(file => {
    const base = file.replace(/\.[cm]?tsx?$/, "");
    if (file.endsWith(".mts")) return [base + ".mjs", base + ".d.mts"];
    if (file.endsWith(".cts")) return [base + ".cjs", base + ".d.cts"];
    return [base + ".js", base + ".d.ts"];
  });
for (const folder of [generator, clientSource]) {
  for (const file of sourceFiles(folder)) {
    const contents = readFileSync(join(folder, file));
    hash.update(JSON.stringify([folder === generator ? "generator" : "client", file, contents.length])).update(contents);
  }
}
hash.update(readFileSync(join(generator, "inputs.mjs")));
hash.update(process.version);
for (const packageFile of [join(generator, "package.json"), join(pkg, "package.json")]) {
  hash.update(readFileSync(packageFile));
}
const config = join(pkg, "tsconfig.build.json");
const compiler = join(pkg, "node_modules/typescript/lib/tsc.js");
hash.update(readFileSync(config));
hash.update(readFileSync(join(pkg, "node_modules/typescript/package.json")));
const fingerprint = hash.digest("hex");
const stamp = join(out, ".inputs");
if (existsSync(stamp) && readFileSync(stamp, "utf8") === fingerprint &&
    outputs.every(file => existsSync(join(out, file)))) {
  console.log("Flint SDK output is up to date.");
} else {
  mkdirSync(dirname(out), { recursive: true });
  const temp = mkdtempSync(join(dirname(out), ".sdk-build-"));
  try {
    const src = join(temp, "src");
    cpSync(clientSource, src, { recursive: true });
    writeFileSync(join(temp, "package.json"), '{"type":"module"}\n');
    const contract = generate(src);
    writeFileSync(join(temp, "tsconfig.json"), readFileSync(config));
    const dist = join(temp, "dist");
    execFileSync(process.execPath, [compiler, "-p", temp, "--outDir", dist], { stdio: "inherit" });
    writeFileSync(join(dist, ".inputs"), fingerprint);
    const previous = join(temp, "previous");
    if (existsSync(out)) renameSync(out, previous);
    try {
      renameSync(dist, out);
    } catch (error) {
      if (existsSync(previous) && !existsSync(out)) renameSync(previous, out);
      throw error;
    }
    console.log(`Flint SDK ${contract.version}: ${contract.operations.length} operations.`);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}
