import { FlintApiError } from "./errors.js";

/** The API version this kit was built against, sent as `Flint-Version`. */
export const FLINT_VERSION = "2026-09-07";
export const DEFAULT_BASE_URL = "https://api.withflintpay.com";

export type FetchLike = (input: Request | string | URL, init?: RequestInit) => Promise<Response>;

export interface ApiConfig {
  baseUrl: string;
  fetch: FetchLike;
  credential: { kind: "api_key"; apiKey: string } | { kind: "token"; token: string | (() => string | Promise<string>) };
}

export interface ApiCall {
  method: "GET" | "POST";
  path: string;
  query?: Array<[string, string]>;
  body?: unknown;
  idempotencyKey?: string;
  merchantId?: string | undefined;
  buyerIp?: string | undefined;
}

export interface ApiResult {
  status: number;
  body: unknown;
  headers: Headers;
}

async function bearer(config: ApiConfig): Promise<string> {
  if (config.credential.kind === "api_key") return config.credential.apiKey;
  const { token } = config.credential;
  const value = typeof token === "function" ? await token() : token;
  if (typeof value !== "string" || value === "") {
    throw new TypeError("The partner app token function returned no token.");
  }
  return value;
}

/** Sends one API request. Throws FlintApiError with status 0 when Flint cannot be reached. */
export async function callApi(config: ApiConfig, call: ApiCall): Promise<ApiResult> {
  const url = new URL(config.baseUrl + call.path);
  for (const [name, value] of call.query ?? []) url.searchParams.append(name, value);
  const headers = new Headers({
    Accept: "application/json",
    Authorization: `Bearer ${await bearer(config)}`,
    "Flint-Version": FLINT_VERSION,
  });
  if (call.body !== undefined) headers.set("Content-Type", "application/json");
  if (call.idempotencyKey) headers.set("Idempotency-Key", call.idempotencyKey);
  if (call.merchantId) headers.set("Flint-Merchant-Id", call.merchantId);
  if (call.buyerIp) headers.set("Flint-Buyer-Ip-Address", call.buyerIp);
  let response: Response;
  try {
    response = await config.fetch(url.toString(), {
      method: call.method,
      headers,
      body: call.body === undefined ? undefined : JSON.stringify(call.body),
      redirect: "manual",
    });
  } catch (cause) {
    throw new FlintApiError({ status: 0, code: "NETWORK_ERROR", message: "Flint could not be reached.", cause });
  }
  const text = await response.text();
  let body: unknown = null;
  if (text !== "") {
    try {
      body = JSON.parse(text);
    } catch {
      body = null;
    }
  }
  return { status: response.status, body, headers: response.headers };
}

/** Returns `data` from a 2xx answer, or throws FlintApiError. */
export function dataOf(result: ApiResult): Record<string, unknown> {
  if (result.status >= 200 && result.status < 300) {
    const body = result.body as { data?: unknown } | null;
    if (body && typeof body === "object" && body.data && typeof body.data === "object") {
      return body.data as Record<string, unknown>;
    }
    throw new FlintApiError({
      status: result.status,
      code: "UNEXPECTED_RESPONSE",
      message: "Flint answered without a data object.",
    });
  }
  throw FlintApiError.fromResponse(result.status, result.body, result.headers);
}

export async function request(config: ApiConfig, call: ApiCall): Promise<Record<string, unknown>> {
  return dataOf(await callApi(config, call));
}
