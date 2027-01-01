import type { ErrorDetail } from "./generated.js";

export interface FlintErrorFields {
  code: string;
  /** After a write is sent, only Flint can confirm that nothing was applied. */
  outcome: "not_applied" | "unknown";
  unanswered?: boolean;
  headers?: Headers | null;
  retry: "same_request" | "after_refresh" | "none";
  status?: number;
  requestId?: string;
  idempotencyKey?: string;
  param?: string;
  nextSteps?: string;
  error?: unknown;
}

export interface FlintError extends Omit<FlintErrorFields, "error" | "unanswered" | "headers"> {}

export class FlintError extends Error {
  /** A sent write still has no readable answer from Flint. */
  declare readonly unanswered: boolean;
  readonly #headers: Headers | null;
  readonly #error: unknown;

  constructor(message: string, { error, headers = null, unanswered = false, ...fields }: FlintErrorFields) {
    super(message);
    this.name = "FlintError";
    Object.assign(this, fields);
    Object.defineProperty(this, "unanswered", { value: unanswered, enumerable: true });
    // Server data can echo input. Keep it out of Error inspection and JSON.
    this.#headers = headers;
    this.#error = error;
  }

  /** The last response's headers, or null if no response arrived. */
  get headers() { return this.#headers; }

  /** Flint's error object, or the verified original event on a webhook read or version failure. */
  get error() { return this.#error; }

  /** The facts in Flint's error, such as `details[0]?.reason`. Empty if there are none. */
  get details(): ErrorDetail[] {
    const details = (this.#error as { details?: unknown } | undefined)?.details;
    return Array.isArray(details) ? details : [];
  }
}

export function invalid(message: string) {
  return new FlintError(message, { code: "invalid_input", outcome: "not_applied", retry: "none" });
}
