import { defineConfig } from "vitest/config";

// Browser tests opt in with `// @vitest-environment jsdom`; everything else runs in Node.
// The server kit's cases live in test/ so the same files run on Deno, Bun and workerd.
export default defineConfig({
  test: {
    include: ["src/**/*.test.ts", "src/**/*.test.tsx", "test/**/*.test.ts"],
    environment: "node",
    environmentOptions: { jsdom: { url: "https://shop.example/cart" } },
    restoreMocks: true,
    unstubGlobals: true,
  },
});
