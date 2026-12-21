import { ERROR_CODES, type RouteErrorCode } from "../contract.js";
import { isRecord } from "./encoding.js";

/** Error codes the checkout route answers, as the page library reports them. */
export type CheckoutRouteErrorCode = RouteErrorCode;

export function isRetryable(code: string, status: number): boolean {
  if (Object.hasOwn(ERROR_CODES, code)) return ERROR_CODES[code as keyof typeof ERROR_CODES].retryable;
  return status >= 500 || status === 429;
}

/**
 * An answer for the checkout route. Throw one from `resolve`, usually made with
 * `flint.error(401, "unauthorized")`, to refuse a buyer.
 */
export class FlintRouteError extends Error {
  readonly status: number;
  readonly code: string;
  readonly retryable: boolean;
  readonly retryAfter: string | undefined;

  constructor(status: number, code: string, message?: string, retryAfter?: string) {
    super(message ?? code);
    this.name = "FlintRouteError";
    this.status = status;
    this.code = code;
    this.retryable = isRetryable(code, status);
    this.retryAfter = retryAfter;
  }
}

/** A failed Flint API call, with the API's error envelope. */
export class FlintApiError extends Error {
  /** HTTP status, or 0 when Flint could not be reached. */
  readonly status: number;
  /** The API's `error.code`, such as `INVALID_REQUEST`. `NETWORK_ERROR` when Flint could not be reached. */
  readonly code: string;
  readonly param: string | undefined;
  /** `error.details[0].reason`, when the code has reasons. */
  readonly reason: string | undefined;
  readonly requestId: string | undefined;
  /** @internal Trace ID supplied by the upstream response. */
  declare traceId?: string;
  readonly retryAfter: string | undefined;
  /** The parsed `error` object as the API sent it. */
  readonly error: Record<string, unknown> | undefined;

  constructor(init: {
    status: number;
    code: string;
    message: string;
    param?: string | undefined;
    reason?: string | undefined;
    requestId?: string | undefined;
    retryAfter?: string | undefined;
    error?: Record<string, unknown> | undefined;
    cause?: unknown;
  }) {
    super(init.message, init.cause === undefined ? undefined : { cause: init.cause });
    this.name = "FlintApiError";
    this.status = init.status;
    this.code = init.code;
    this.param = init.param;
    this.reason = init.reason;
    this.requestId = init.requestId;
    this.retryAfter = init.retryAfter;
    this.error = init.error;
  }

  /** `error.details[0]`, or an empty object. */
  get detail(): Record<string, unknown> {
    const details = this.error?.["details"];
    if (Array.isArray(details) && isRecord(details[0])) return details[0];
    return {};
  }

  static fromResponse(status: number, body: unknown, headers: Headers): FlintApiError {
    const error = isRecord(body) && isRecord(body["error"]) ? body["error"] : undefined;
    const details = error?.["details"];
    const first = Array.isArray(details) && isRecord(details[0]) ? details[0] : undefined;
    const str = (value: unknown) => (typeof value === "string" ? value : undefined);
    const failure = new FlintApiError({
      status,
      code: str(error?.["code"]) ?? `HTTP_${status}`,
      message: str(error?.["message"]) ?? `Flint answered ${status}.`,
      param: str(error?.["param"]),
      reason: str(first?.["reason"]),
      requestId: str(error?.["request_id"]) ?? headers.get("x-request-id") ?? undefined,
      retryAfter: headers.get("retry-after") ?? undefined,
      error,
    });
    const traceId = str(error?.["trace_id"]) ?? headers.get("x-trace-id");
    if (traceId) failure.traceId = traceId;
    return failure;
  }
}
