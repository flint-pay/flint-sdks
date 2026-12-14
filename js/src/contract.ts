// The route contract between the page and the merchant's server, version 1.
// Shared by the browser entry and the server kit; other languages implement it
// from the published description.

export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

export const ROUTE_CONTRACT_VERSION = 1;

export type CompletionOutcome = "paid" | "partially_paid" | "placed_on_account" | "processing";
export const COMPLETION_OUTCOMES: readonly CompletionOutcome[] = ["paid", "partially_paid", "placed_on_account", "processing"];

/** The session's status when it ended without payment. */
export type EndedReason = "expired" | "closed" | "invalidated";

export interface RouteOpenRequest {
  contract: 1;
  action: "open";
  checkout_id: string;
  page_url: string;
  body?: Json;
  /** Sent on a repeat press, with `mount_secret`. */
  checkout_session_id?: string;
  mount_secret?: string;
}

export interface RouteMountRequest {
  contract: 1;
  action: "mount";
  checkout_session_id: string;
  mount_secret: string;
  page_url: string;
  /** Echoes the `open` answer's `merchant_id` when it had one. Opaque to the page. */
  merchant_id?: string;
}

export type RouteRequest = RouteOpenRequest | RouteMountRequest;

export interface RouteMount {
  token: string;
  expires_at: string;
  mount_url: string;
  frame_url?: string;
}

export interface RouteOpenAnswer {
  status: "open";
  checkout_session_id: string;
  /** Present on the `open` action's answer only. */
  mount_secret?: string;
  /**
   * Under a platform's partner token, the merchant the checkout belongs to. The page
   * stores it with the checkout and sends it back on every `mount`.
   */
  merchant_id?: string;
  mount: RouteMount;
}

export interface RouteCompleteAnswer {
  status: "complete";
  checkout_session_id: string;
  order_id: string;
  outcome: CompletionOutcome;
}

export interface RouteEndedAnswer {
  status: "ended";
  checkout_session_id: string;
  reason: EndedReason;
}

export type RouteAnswer = RouteOpenAnswer | RouteCompleteAnswer | RouteEndedAnswer;

/** Codes a route answers with, and the HTTP status that carries each. */
export type RouteErrorCode =
  | "origin_not_allowed"
  | "unauthorized"
  | "invalid_request"
  | "rate_limited"
  | "payment_in_progress"
  | "checkout_changed"
  | "merchant_not_ready"
  | "flint_unavailable"
  | "checkout_unavailable"
  | "internal_error";

/** Codes the library reports on its `error` event. */
export type CheckoutErrorCode = RouteErrorCode | "endpoint_unreachable" | "endpoint_error" | "protocol_error";

export const ERROR_CODES: Readonly<Record<CheckoutErrorCode, { status?: number; retryable: boolean }>> = {
  endpoint_unreachable: { retryable: true },
  endpoint_error: { retryable: true },
  origin_not_allowed: { status: 403, retryable: false },
  unauthorized: { status: 401, retryable: false },
  invalid_request: { status: 400, retryable: false },
  rate_limited: { status: 429, retryable: true },
  payment_in_progress: { status: 409, retryable: true },
  checkout_changed: { status: 409, retryable: true },
  merchant_not_ready: { status: 409, retryable: false },
  flint_unavailable: { status: 503, retryable: true },
  checkout_unavailable: { status: 404, retryable: false },
  protocol_error: { retryable: false },
  internal_error: { status: 500, retryable: true },
};

export interface RouteErrorBody {
  error: { code: RouteErrorCode; message: string; retryable: boolean };
}

/** The checkout ID the page sends: 22 to 64 base64url characters. */
export const CHECKOUT_ID_PATTERN = /^[A-Za-z0-9_-]{22,64}$/;
