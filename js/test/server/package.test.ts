// Node-only checks of the server entry; src/package.test.ts covers the package as a
// whole, and the portable cases cover behavior.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { describe, expect, test } from "vitest";
import { serverBundleOptions } from "../../scripts/build.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));

describe("the server entry", () => {
  test("./server lists every runtime condition before browser", () => {
    const conditions = Object.keys(pkg.exports["./server"]);
    const browser = conditions.indexOf("browser");
    for (const name of ["workerd", "worker", "edge-light", "deno", "bun", "node"]) {
      expect(conditions.indexOf(name), name).toBeGreaterThan(-1);
      expect(conditions.indexOf(name), name).toBeLessThan(browser);
    }
    expect(conditions.at(-1)).toBe("default");
  });

  test("bundlers keep the browser target's throw", () => {
    expect(pkg.sideEffects).toEqual([pkg.exports["./server"].browser]);
  });

  test("the browser target of ./server throws on import", async () => {
    await expect(import("../../src/server/browser.js")).rejects.toThrow(/runs on your server/);
  });

  test("stays under 100 kB minified", async () => {
    const result = await build({ ...serverBundleOptions, entryPoints: ["src/server/index.ts"], minify: true, write: false });
    const size = result.outputFiles.reduce((total, file) => total + file.contents.byteLength, 0);
    expect(size).toBeLessThan(100 * 1024);
  });

  // In this repository the vectors are copies of the Go signer's; the Go tests
  // check the same files. The flint-sdks copy has no shared/ tree.
  const shared = join(root, "..", "..", "..", "shared", "webhooksigning", "testdata");
  test.runIf(existsSync(shared))("webhook vectors match the Go signer's copies", () => {
    for (const file of ["jwt_vectors.json", "hmac_vectors.json"]) {
      expect(readFileSync(join(root, "test", "vectors", file), "utf8"), file).toBe(readFileSync(join(shared, file), "utf8"));
    }
  });
});
