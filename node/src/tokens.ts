import { FlintError } from "./error.js";
import Flint, { type OAuthTokenRequest } from "./index.js";
import { bounded } from "./timing.js";

export type Awaitable<T> = T | Promise<T>;
/** Returns a JWT. Called again for every sign-in, so return a current one. */
export type GetJwt = () => Awaitable<string | null | undefined>;
export interface SignInOptions {
  baseUrl?: string;
  fetch?: typeof fetch;
}

const requestMs = 10_000;

/** Every sign-in failure happens before the API call leaves, so nothing was applied. */
export function failed(message: string, cause?: FlintError) {
  const transient = cause && (cause.status === undefined || cause.status === 429 || cause.status >= 500);
  return new FlintError(message, {
    code: "credential_error", outcome: "not_applied", retry: transient ? "same_request" : "none",
    status: cause?.status, requestId: cause?.requestId, error: cause?.error, headers: cause?.headers,
  });
}

export async function jwt(get: GetJwt, label: string) {
  let value: unknown;
  try {
    value = await bounded(async () => get(), AbortSignal.timeout(requestMs));
  } catch (error) {
    // A provider can put its token in the message, name or code.
    const code = (error as { code?: unknown } | null)?.code;
    const name = error instanceof Error ? error.constructor.name : "";
    const reason = typeof code === "string" && /^E[A-Z]+$/.test(code) ? code
      : /^[A-Za-z]+$/.test(name) ? name : "";
    throw failed(`${label} failed${reason ? ` with ${reason}` : ""}.`);
  }
  const token = typeof value === "string" ? value.trim() : "";
  if (token.length > 8192 || !/^[\w-]+\.[\w-]+\.[\w-]+$/.test(token)) throw failed(`${label} didn't return a JWT.`);
  return token;
}

export function signInClient({ baseUrl, fetch }: SignInOptions) {
  return new Flint({ apiKey: null, ...(baseUrl && { baseUrl }), ...(fetch && { fetch }), timeoutMs: requestMs, deadlineMs: requestMs });
}

/** One token at a time, shared by every request in the process. */
export function tokenSource(client: Flint, request: () => Promise<OAuthTokenRequest>): () => Awaitable<string> {
  let held: { value: string; since: number; renewAt: number; until: number } | undefined;
  let signingIn: Promise<string> | undefined;
  const signIn = async () => {
    for (let tries = 0; ; tries++) {
      try {
        const params = await request();
        // Count from before the request, so a slow answer can't stretch the token's life.
        const since = performance.now();
        const token = await client.oauth.exchangeToken(params).catch((error: FlintError) => {
          throw failed(`Flint sign-in failed. ${error.message}`, error);
        });
        const { access_token: value, expires_in } = token ?? {};
        if (typeof value !== "string" || !/^[!-~]+$/.test(value) || !Number.isInteger(expires_in) || expires_in <= 0 ||
            (params.mode ? token.mode !== params.mode || token.merchant_id : token.workload_identity_id !== params.workload_identity_id)) {
          throw failed("Flint sign-in returned no usable token for this identity.");
        }
        // Leave five minutes for a call that retries, and never hold a token over ten.
        const renew = Math.min(600, Math.max(expires_in / 2, expires_in - 300));
        held = { value, since, renewAt: since + renew * 1000, until: since + (expires_in - 60) * 1000 };
        return value;
      } catch (error) {
        const now = performance.now();
        if (held && now >= held.since && now < held.until) {
          held.renewAt = Math.min(held.until, now + 30_000);
          return held.value;
        }
        if (!(error instanceof FlintError)) throw failed("The API credential could not be loaded.");
        const { retry, status } = error;
        if (tries || retry !== "same_request" || status === 429) throw error;
      }
    }
  };
  return () => {
    const now = performance.now();
    if (held && now >= held.since) {
      if (now < held.renewAt) return held.value;
      // Other callers can keep using this token while the first caller renews it.
      if (now < held.until) {
        if (signingIn) return held.value;
        held.renewAt = Math.min(held.until, now + 30_000);
      }
    }
    return signingIn ??= signIn().finally(() => { signingIn = undefined; });
  };
}
