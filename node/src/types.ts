import type { ResponseWarning } from "./generated.js";

export type Open<Known, Primitive> = Known | (Primitive & {});
export type Previous<T> = { [K in keyof T]?: T[K] | null };
export type NoParams = Record<string, never>;

export interface FlintOptions {
  /** Omit to use FLINT_API_KEY. Use null for calls without a credential. */
  apiKey?: string | (() => string | Promise<string>) | null;
  baseUrl?: string;
  webhookIssuer?: string;
  maxRetries?: number;
  timeoutMs?: number;
  deadlineMs?: number;
  fetch?: typeof fetch;
}

export interface UnkeyedOptions {
  token?: string;
  merchantId?: string;
  mode?: "test" | "live";
  sandboxId?: string;
  maxRetries?: number;
  timeoutMs?: number;
  deadlineMs?: number;
  signal?: AbortSignal;
  headers?: RequestInit["headers"];
}

export interface RequestOptions extends UnkeyedOptions {
  /**
   * Save one key per business action and reuse it for the same request.
   *
   * Use 1 to 255 printable ASCII characters after trimming leading and trailing spaces and tabs,
   * and encode other text with `encodeURIComponent(id)` before the first request.
   * If another client already sent a key with other characters, retry with that client and the original key.
   */
  idempotencyKey?: string;
}

export interface KeyedOptions extends RequestOptions {
  idempotencyKey: string;
}

export interface RawRequestOptions extends RequestOptions {
  apiVersion?: string;
}

export interface ResponseInfo {
  status: number;
  headers: Headers;
  warnings: ResponseWarning[];
  requestId: string | undefined;
  /** The served API date. A replay can retain a previously recorded shape. */
  apiVersion: string | undefined;
  /** If true and the served date differs from API_VERSION, read the resource by ID. */
  replayed: boolean;
  idempotencyKey: string | undefined;
}

export interface Result<T> extends Promise<T> {
  withResponse(): Promise<{ data: T; response: ResponseInfo }>;
}

export interface Page<T, Data = T[]> {
  data: Data;
  next_page_token?: string;
}

export interface List<T, Data = T[]> extends Result<Page<T, Data>>, AsyncIterable<T> {}

export interface ServerEvent {
  id?: string;
  event: string;
  data: unknown;
}

export interface Events extends AsyncIterable<ServerEvent> {
  withResponse(): Promise<{ data: AsyncIterable<ServerEvent>; response: ResponseInfo }>;
}
