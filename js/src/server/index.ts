import { type ApiConfig, DEFAULT_BASE_URL, FLINT_VERSION, type FetchLike, request } from "./api.js";
import { FlintApiError, FlintRouteError } from "./errors.js";
import { type CheckoutHandlerOptions, createCheckoutHandler } from "./handler.js";
import { JwksCache, type WebhookHandlerOptions, createWebhookHandler } from "./webhooks.js";

export { FLINT_VERSION, FlintApiError, FlintRouteError };
export type { CheckoutBuyer, CheckoutHandlerOptions, CheckoutResolution, QuickPayProductType } from "./handler.js";
export type { FlintWebhookCallback, FlintWebhookEvent, WebhookFailureCode, WebhookHandlerOptions } from "./webhooks.js";
export type { CheckoutRouteErrorCode } from "./errors.js";

interface CommonOptions {
  /** Defaults to `https://api.withflintpay.com`. */
  baseUrl?: string;
  /** Defaults to the global `fetch`. */
  fetch?: FetchLike;
}

export type CreateFlintOptions =
  | (CommonOptions & { apiKey: string; token?: never })
  | (CommonOptions & {
      /** A partner app token, or a function that returns one. Tokens last 15 minutes; caching is yours. */
      token: string | (() => string | Promise<string>);
      apiKey?: never;
    });

export type FetchHandler = (request: Request) => Promise<Response>;

export interface Flint {
  checkoutSessions: {
    /** The route `@flintpay/js` posts to. Export it for both POST and OPTIONS. */
    handler(options: CheckoutHandlerOptions): FetchHandler;
    /** Reads a checkout session as the API returns it. */
    get(checkoutSessionId: string, options?: { merchantId?: string; expand?: readonly string[] }): Promise<Record<string, unknown>>;
  };
  customers: {
    /** A link that signs the buyer in to their account, or to one subscription. */
    accountLink(
      target: { customerId: string } | { subscriptionId: string; purpose?: "subscription_manage" | "subscription_view" },
      options?: { returnUrl?: string; merchantId?: string },
    ): Promise<{ url: string; expiresAt: string }>;
  };
  webhooks: {
    /** Verifies a delivery from the raw request, then calls your callbacks. */
    handler(options: WebhookHandlerOptions): FetchHandler;
  };
  /** An answer for the checkout route, to throw from `resolve`: `flint.error(401, "unauthorized")`. */
  error(status: number, code: string, message?: string): FlintRouteError;
}

const SECRET_KEY_HINT = "Keep your Flint API key on your server";

export function createFlint(options: CreateFlintOptions): Flint {
  if (typeof (globalThis as { document?: unknown }).document !== "undefined") {
    throw new Error(
      "@flintpay/js/server runs on your server, and `document` exists here. In tests this usually means a jsdom " +
        "environment; run server tests in a node environment. In a page, import @flintpay/js instead. " +
        SECRET_KEY_HINT +
        ".",
    );
  }
  if (typeof options !== "object" || options === null) throw new TypeError("createFlint needs { apiKey } or { token }.");
  const hasKey = options.apiKey !== undefined;
  const hasToken = options.token !== undefined;
  if (hasKey === hasToken) throw new TypeError("createFlint needs exactly one of apiKey or token.");
  if (hasKey && (typeof options.apiKey !== "string" || options.apiKey === "")) {
    throw new TypeError("createFlint's apiKey must be a nonempty string.");
  }
  if (hasToken && typeof options.token !== "function" && (typeof options.token !== "string" || options.token === "")) {
    throw new TypeError("createFlint's token must be a nonempty string or a function that returns one.");
  }
  const rawBaseUrl = options.baseUrl ?? DEFAULT_BASE_URL;
  let end = rawBaseUrl.length;
  while (end > 0 && rawBaseUrl[end - 1] === "/") end--;
  const baseUrl = rawBaseUrl.slice(0, end);
  try {
    new URL(baseUrl);
  } catch {
    throw new TypeError(`createFlint's baseUrl ${JSON.stringify(baseUrl)} is not a URL.`);
  }
  const fetcher = options.fetch ?? ((input, init) => globalThis.fetch(input, init));
  const config: ApiConfig = {
    baseUrl,
    fetch: fetcher,
    credential: hasKey ? { kind: "api_key", apiKey: options.apiKey! } : { kind: "token", token: options.token! },
  };
  let jwks: JwksCache | undefined;

  return {
    checkoutSessions: {
      handler: (handlerOptions) => createCheckoutHandler(config, handlerOptions),
      get: (checkoutSessionId, getOptions) => {
        if (typeof checkoutSessionId !== "string" || checkoutSessionId === "") {
          return Promise.reject(new TypeError("checkoutSessions.get needs a checkout session ID."));
        }
        return request(config, {
          method: "GET",
          path: `/v1/checkout-sessions/${encodeURIComponent(checkoutSessionId)}`,
          query: (getOptions?.expand ?? []).map((value) => ["expand", value] as [string, string]),
          merchantId: getOptions?.merchantId,
        });
      },
    },
    customers: {
      accountLink: async (target, linkOptions) => {
        let path: string;
        const body: Record<string, unknown> = {};
        if (typeof target === "object" && target !== null && "subscriptionId" in target && typeof target.subscriptionId === "string") {
          path = `/v1/subscriptions/${encodeURIComponent(target.subscriptionId)}/access-links`;
          body["purpose"] = target.purpose ?? "subscription_manage";
        } else if (typeof target === "object" && target !== null && "customerId" in target && typeof target.customerId === "string") {
          if (config.credential.kind === "token") {
            throw new TypeError(
              "customers.accountLink({ customerId }) needs an API key: Flint's customer access links do not accept partner app tokens. With a token, pass { subscriptionId }.",
            );
          }
          path = `/v1/customers/${encodeURIComponent(target.customerId)}/access-links`;
        } else {
          throw new TypeError("customers.accountLink needs { customerId } or { subscriptionId }.");
        }
        if (linkOptions?.returnUrl) body["return_url"] = linkOptions.returnUrl;
        const data = await request(config, { method: "POST", path, body, merchantId: linkOptions?.merchantId });
        if (typeof data["url"] !== "string" || typeof data["expires_at"] !== "string") {
          throw new FlintApiError({ status: 200, code: "UNEXPECTED_RESPONSE", message: "Flint answered an access link without its url." });
        }
        return { url: data["url"], expiresAt: data["expires_at"] };
      },
    },
    webhooks: {
      handler: (webhookOptions) => {
        jwks ??= new JwksCache(`${baseUrl}/.well-known/jwks.json`, fetcher);
        return createWebhookHandler(config, jwks, webhookOptions);
      },
    },
    error: (status, code, message) => new FlintRouteError(status, code, message),
  };
}
