// A tiny runtime-neutral test registry. The same cases run under Vitest on
// Node, and from one bundle under Deno, Bun and workerd.

import { resetBuyerIpWarning } from "../src/server/buyer-ip.js";
import { runtime } from "../src/server/runtime.js";

export interface TestCase {
  name: string;
  run: () => unknown;
}

export const cases: TestCase[] = [];

export function test(name: string, run: () => unknown): void {
  cases.push({ name, run });
}

const original = { ...runtime };

export interface Captured {
  warnings: string[];
  errors: string[];
}

/** Puts the runtime seams back, silences logs and collects them. */
export function resetRuntime(): Captured {
  const captured: Captured = { warnings: [], errors: [] };
  runtime.now = original.now;
  runtime.env = () => undefined;
  runtime.warn = (message) => {
    captured.warnings.push(message);
  };
  runtime.logError = (message) => {
    captured.errors.push(message);
  };
  resetBuyerIpWarning();
  lastCaptured = captured;
  return captured;
}

let lastCaptured: Captured = { warnings: [], errors: [] };

export function captured(): Captured {
  return lastCaptured;
}

export function setNow(seconds: number): void {
  runtime.now = () => seconds * 1000;
}

export function setEnv(values: Record<string, string>): void {
  runtime.env = (name) => values[name];
}

export class AssertionError extends Error {}

export function assert(condition: unknown, message = "assertion failed"): asserts condition {
  if (!condition) throw new AssertionError(message);
}

function canonical(value: unknown): string {
  return JSON.stringify(value, (_key, inner: unknown) => {
    if (inner && typeof inner === "object" && !Array.isArray(inner)) {
      return Object.fromEntries(Object.entries(inner as Record<string, unknown>).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
    }
    return inner;
  });
}

export function equal(actual: unknown, expected: unknown, message?: string): void {
  const a = canonical(actual);
  const b = canonical(expected);
  if (a !== b) throw new AssertionError(`${message ? `${message}: ` : ""}expected ${b}, got ${a}`);
}

export async function throwsAsync(run: () => Promise<unknown>, match?: RegExp): Promise<Error> {
  try {
    await run();
  } catch (error) {
    if (match && !(error instanceof Error && match.test(error.message))) {
      throw new AssertionError(`error ${String(error)} does not match ${match}`);
    }
    return error as Error;
  }
  throw new AssertionError("expected an error");
}

export function throws(run: () => unknown, match?: RegExp): Error {
  try {
    run();
  } catch (error) {
    if (match && !(error instanceof Error && match.test(error.message))) {
      throw new AssertionError(`error ${String(error)} does not match ${match}`);
    }
    return error as Error;
  }
  throw new AssertionError("expected an error");
}

export function base64ToBytes(value: string): Uint8Array<ArrayBuffer> {
  const binary = atob(value);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}
