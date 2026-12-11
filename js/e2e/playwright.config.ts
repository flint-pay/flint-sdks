import { defineConfig, devices } from "@playwright/test";

// The harness serves every origin through request interception, so it needs no
// server. Run `pnpm test:e2e`, which builds the package first.
export default defineConfig({
  testDir: ".",
  testMatch: "**/*.spec.ts",
  workers: 1,
  use: { trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
