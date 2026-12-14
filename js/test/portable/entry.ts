// Runs every portable case in order and reports, for Deno, Bun and workerd.
import { cases } from "../server/all.js";

export interface PortableResult {
  passed: number;
  failed: number;
  failures: Array<{ name: string; error: string }>;
}

export async function run(): Promise<PortableResult> {
  const result: PortableResult = { passed: 0, failed: 0, failures: [] };
  for (const item of cases) {
    try {
      await item.run();
      result.passed += 1;
    } catch (error) {
      result.failed += 1;
      result.failures.push({ name: item.name, error: error instanceof Error ? `${error.message}\n${error.stack ?? ""}` : String(error) });
    }
  }
  return result;
}
