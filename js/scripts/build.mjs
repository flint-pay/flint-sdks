#!/usr/bin/env node
// One bundler pass to ESM per target, then declarations from tsc.
import { execFileSync } from "node:child_process";
import { rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// Each browser entry is `dist/<name>.js`. Entries share chunks, so one page holds one
// copy of the library's state whichever entries it imports.
export const entries = {
  index: "src/browser/index.ts",
  react: "src/react/index.ts",
};

// Shared by the build and the size test. Private members end in `_`, so the
// bundler can shorten them; nothing public may end that way.
export const bundleOptions = {
  absWorkingDir: root,
  bundle: true,
  format: "esm",
  platform: "neutral",
  target: "es2022",
  external: ["react"],
  mangleProps: /[^_]_$/,
};

export const buildOptions = {
  ...bundleOptions,
  entryPoints: entries,
  splitting: true,
  outdir: "dist",
  chunkNames: "chunks/[name]-[hash]",
  legalComments: "none",
};

// The server kit runs on Node, Deno, Bun and workerd. It gets no property mangling
// (its objects are the API's wire shapes) and no shared chunks with the browser
// entries; `dist/server/browser.js` is what the `browser` condition resolves to.
export const serverEntries = {
  "server/index": "src/server/index.ts",
  "server/browser": "src/server/browser.ts",
};

export const serverBundleOptions = {
  absWorkingDir: root,
  bundle: true,
  format: "esm",
  platform: "neutral",
  target: "es2022",
};

export const serverBuildOptions = {
  ...serverBundleOptions,
  entryPoints: serverEntries,
  outdir: "dist",
  sourcemap: true,
  legalComments: "none",
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  rmSync(join(root, "dist"), { recursive: true, force: true });
  await Promise.all([build(buildOptions), build(serverBuildOptions)]);
  execFileSync(process.execPath, [join(root, "node_modules/typescript/bin/tsc"), "-p", "tsconfig.build.json"], {
    cwd: root,
    stdio: "inherit",
  });
}
