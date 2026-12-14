import { readFileSync } from "node:fs";
import { build } from "esbuild";
import { describe, expect, it } from "vitest";
import { bundleOptions } from "../scripts/build.mjs";
import { LIBRARY_VERSION } from "./version.js";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as Record<string, any>;

async function minifiedSize(entry: string): Promise<number> {
  const result = await build({ ...bundleOptions, entryPoints: [entry], minify: true, write: false });
  return result.outputFiles.reduce((total, file) => total + file.contents.byteLength, 0);
}

describe("the package", () => {
  it("keeps the library version equal to package.json", () => {
    expect(LIBRARY_VERSION).toBe(pkg.version);
  });

  it("is ESM only, side-effect free apart from the server guard, with no runtime dependencies and plain ranges", () => {
    expect(pkg.type).toBe("module");
    // Only the server entry's browser target has an effect: it throws on import.
    expect(pkg.sideEffects).toEqual(["./dist/server/browser.js"]);
    expect(pkg.dependencies ?? {}).toEqual({});
    expect(pkg.peerDependenciesMeta.react.optional).toBe(true);
    const ranges = { ...pkg.devDependencies, ...pkg.peerDependencies } as Record<string, string>;
    for (const range of Object.values(ranges)) expect(range).not.toMatch(/^(catalog|workspace):/);
  });

  it("keeps the browser entry, overlay included, under 25 kB minified", async () => {
    expect(await minifiedSize("src/browser/index.ts")).toBeLessThan(25_000);
  });

  it("adds little to the browser entry in the React entry", async () => {
    const browser = await minifiedSize("src/browser/index.ts");
    expect((await minifiedSize("src/react/index.ts")) - browser).toBeLessThan(1_500);
  });
});
