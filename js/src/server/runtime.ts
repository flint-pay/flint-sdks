// Runtime seams. Nothing here is exported from the package entry; the tests
// replace these to control the clock, environment variables and warnings.

interface DenoLike {
  env?: { get?(name: string): string | undefined };
}

function readEnv(name: string): string | undefined {
  const globals = globalThis as { process?: { env?: Record<string, string | undefined> }; Deno?: DenoLike };
  try {
    const value = globals.process?.env?.[name];
    if (value !== undefined) return value;
  } catch {
    // Some runtimes expose a process shim that throws on access.
  }
  try {
    return globals.Deno?.env?.get?.(name);
  } catch {
    // Deno without --allow-env throws; treat the variable as unset.
    return undefined;
  }
}

export const runtime = {
  now: (): number => Date.now(),
  env: readEnv,
  warn: (message: string): void => {
    console.warn(message);
  },
  logError: (message: string, cause?: unknown): void => {
    if (cause === undefined) console.error(message);
    else console.error(message, cause);
  },
};
