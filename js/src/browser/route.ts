// Calls to the merchant's route, and the mapping of its answers.
import { COMPLETION_OUTCOMES, type CheckoutErrorCode, type RouteAnswer, type RouteRequest } from "../contract.js";
import { looksLikeServerCredential } from "./guard.js";

export type HeadersOption = Record<string, string> | (() => Record<string, string> | Promise<Record<string, string>>);
export type CredentialsOption = "same-origin" | "include" | "omit";

export interface RouteTarget {
  endpoint: string;
  headers?: HeadersOption;
  credentials: CredentialsOption;
}

export interface CheckoutError {
  code: CheckoutErrorCode | "secret_key_in_browser";
  message: string;
  retryable: boolean;
}

export type RouteResult = { ok: true; answer: RouteAnswer } | { ok: false; error: CheckoutError };

// Whether each code is retryable: ERROR_CODES in the contract, kept small for the
// browser bundle; a test checks they agree. A route may name any code but the
// library's own three, which describe the route.
export const CODES: Record<string, 0 | 1> = {
  origin_not_allowed: 0, unauthorized: 0, invalid_request: 0, rate_limited: 1, payment_in_progress: 1,
  checkout_changed: 1, merchant_not_ready: 0, flint_unavailable: 1, checkout_unavailable: 0, internal_error: 1,
  endpoint_unreachable: 1, endpoint_error: 1, protocol_error: 0,
};
const isRouteCode = (code: unknown) => typeof code === "string" && CODES[code] !== undefined && !/^(endpoint|protocol)_/.test(code);
const BY_STATUS: Record<number, CheckoutErrorCode> = {
  400: "invalid_request",
  401: "unauthorized",
  403: "origin_not_allowed",
  404: "checkout_unavailable",
  429: "rate_limited",
  500: "internal_error",
  503: "flint_unavailable",
};

export const checkoutError = (code: CheckoutError["code"], message: string): CheckoutError =>
  ({ code, message, retryable: CODES[code] === 1 });

const failed = (code: CheckoutError["code"], message: string): RouteResult => ({ ok: false, error: checkoutError(code, message) });

export async function callRoute(target: RouteTarget, request: RouteRequest): Promise<RouteResult> {
  let headers: Record<string, string>;
  try {
    headers = typeof target.headers === "function" ? await target.headers() : { ...target.headers };
    if (Object.values(headers).some((v) => typeof v !== "string")) throw 0;
  } catch {
    return failed("endpoint_error", "The headers option failed.");
  }
  if (Object.values(headers).some(looksLikeServerCredential)) {
    return failed("secret_key_in_browser", "A header holds a server credential; nothing was sent.");
  }

  let response: Response;
  try {
    response = await fetch(target.endpoint, {
      method: "POST",
      headers: { ...headers, "content-type": "application/json" },
      credentials: target.credentials,
      body: JSON.stringify(request),
    });
  } catch {
    return failed("endpoint_unreachable", "The checkout route could not be reached.");
  }

  const json: unknown = await response.json().catch(() => undefined);
  const status = response.status;
  if (status === 200) {
    const answer = parseAnswer(json, request.action);
    return answer ? { ok: true, answer } : failed("endpoint_error", "The checkout route answered outside the contract.");
  }
  const body = (json as { error?: { code?: unknown; message?: unknown } } | undefined)?.error;
  const code = (isRouteCode(body?.code) ? body?.code : BY_STATUS[status]) as CheckoutErrorCode | undefined;
  return failed(code ?? "endpoint_error", typeof body?.message === "string" && body.message ? body.message : `The checkout route answered ${status}.`);
}

const isString = (value: unknown): value is string => typeof value === "string" && value.length > 0;
const isHttpUrl = (value: unknown): value is string => {
  try {
    return isString(value) && /^https?:$/.test(new URL(value).protocol);
  } catch {
    return false;
  }
};

/** The answer when it keeps the contract, as the route sent it. */
export function parseAnswer(json: unknown, action: RouteRequest["action"]): RouteAnswer | undefined {
  const a = (json ?? {}) as Record<string, any>;
  const m = a.mount;
  const valid = isString(a.checkout_session_id) && (a.status === "open"
    ? isString(m?.token) && isHttpUrl(m.mount_url) && (action === "mount" || isString(a.mount_secret))
      && (a.merchant_id === undefined || isString(a.merchant_id))
    : a.status === "complete"
      ? isString(a.order_id) && COMPLETION_OUTCOMES.includes(a.outcome)
      : a.status === "ended" && isString(a.reason));
  return valid ? (a as RouteAnswer) : undefined;
}
