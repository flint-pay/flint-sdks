import { invalid } from "./error.js";

export function limit(value: number, label: string, maximum = 2_147_483_647) {
  if (!Number.isInteger(value) || value < 0 || value > maximum) {
    throw invalid(`${label} must be an integer from 0 to ${maximum}.`);
  }
  return value;
}

export function bounded<T>(start: () => Promise<T>, signal: AbortSignal): Promise<T> {
  signal.throwIfAborted();
  return new Promise((resolve, reject) => {
    const abort = () => reject(signal.reason);
    signal.addEventListener("abort", abort, { once: true });
    Promise.resolve().then(() => {
      signal.throwIfAborted();
      return start();
    }).then(resolve, reject).finally(() => signal.removeEventListener("abort", abort));
  });
}

export function delay(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    signal?.throwIfAborted();
    const abort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", abort);
      resolve();
    }, ms);
    signal?.addEventListener("abort", abort, { once: true });
  });
}

function waitHeader(headers: Headers, name: string) {
  return headers.get(name)?.trim() || undefined;
}

function minimumWait(headers: Headers | undefined) {
  if (headers) {
    const milliseconds = waitHeader(headers, "retry-after-ms");
    if (milliseconds && /^\d+$/.test(milliseconds)) return Number(milliseconds);
    const after = waitHeader(headers, "retry-after");
    if (after) {
      if (/^\d+(?:\.\d+)?$/.test(after)) return Math.ceil(Number(after) * 1000);
      const date = new Date(after);
      if (date.toUTCString() === after) return Math.max(0, date.getTime() - Date.now());
    }
  }
}

export function retryDelay(headers: Headers | undefined, attempt: number, remaining = Infinity) {
  const wait = minimumWait(headers);
  if (wait !== undefined) {
    if (!wait || wait >= remaining) return wait;
    // Leave at least half the time after the mandatory wait for the next attempt.
    const extra = Math.floor(Math.min(5_000, Math.max(500, wait / 4), (remaining - wait) / 2));
    return wait + Math.floor(Math.random() * (extra + 1));
  }
  return Math.min(8_000, 500 * 2 ** attempt) * (0.5 + Math.random() / 2);
}
