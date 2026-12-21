import {
  CHECKOUT_ID_PATTERN,
  type CompletionOutcome,
  type EndedReason,
  type Json,
  type RouteAnswer,
  type RouteMount,
} from "../contract.js";
import { type ApiConfig, callApi, dataOf, request as apiRequest } from "./api.js";
import { looksLikeIp, platformBuyerIp, warnBuyerIpUnsetOnce } from "./buyer-ip.js";
import { base64UrlEncode, isRecord, sha256, utf8 } from "./encoding.js";
import { FlintApiError, FlintRouteError } from "./errors.js";
import { runtime } from "./runtime.js";


export interface CheckoutBuyer {
  /**
   * The buyer's customer. With `items`, `subscriptionPlan` or `quickPay` it is sent as
   * `customer_id` on the order or session the kit creates. With `order`, the session takes
   * the order's own customer: set `customer_id` when you create the order. The kit then
   * reads the order first (`GET /v1/orders/{id}`, so the credential needs to read orders)
   * and answers `checkout_unavailable` for an order that belongs to another customer, or
   * to none, before it creates or replaces anything.
   */
  customerId?: string;
  /** Sent as `prefill.email`. */
  email?: string;
  /** Sent as `client_reference`. */
  reference?: string;
}

interface ResolutionFields {
  /** Omit for a guest. */
  buyer?: CheckoutBuyer;
  metadata?: Record<string, string>;
  /** Sent as `redirects.success_url`. Must be on the page's origin. */
  successUrl?: string;
  /** Sent as `payment_return_url`. Must be on the page's origin. */
  paymentReturnUrl?: string;
  expiresInSeconds?: number;
  /** Any other checkout session create field, in the API's own names. */
  session?: Record<string, unknown>;
  /** The installed merchant. Required with a partner app token. */
  merchantId?: string;
  /** Sent as `platform_fee`. Partner app tokens only. */
  platformFee?: Record<string, unknown>;
  /** Sent as `platform_fee_rule`. Partner app tokens only. */
  platformFeeRule?: Record<string, unknown>;
}

/** How a `quickPay` amount is classified for ACH debit, as the API's `product_type`. */
export type QuickPayProductType = "physical" | "digital" | "service" | "fee";
const QUICK_PAY_PRODUCT_TYPES: ReadonlySet<string> = new Set<QuickPayProductType>(["physical", "digital", "service", "fee"]);

/** What `resolve` returns: exactly one of `order`, `items`, `subscriptionPlan` or `quickPay`. */
export type CheckoutResolution = ResolutionFields &
  (
    | { order: string; items?: never; subscriptionPlan?: never; quickPay?: never }
    | { items: ReadonlyArray<{ variantId: string; quantity: number }>; order?: never; subscriptionPlan?: never; quickPay?: never }
    | {
        subscriptionPlan: string;
        subscriptionTerms?: Record<string, unknown>;
        order?: never;
        items?: never;
        quickPay?: never;
      }
    | {
        /**
         * A named amount. Take the amount from your own data, never from the request.
         * `productType` classifies it, sent as `quick_pay_item.product_type`: `physical`,
         * `digital` and `service` let the checkout offer ACH debit, which an unclassified
         * amount or a `fee` never does.
         */
        quickPay: { name: string; amountMoney: { amount: number; currency: string }; productType?: QuickPayProductType };
        order?: never;
        items?: never;
        subscriptionPlan?: never;
      }
  );

export interface CheckoutHandlerOptions {
  /**
   * Pages that may open a checkout through this route: exact origins, anchored
   * `RegExp`s for preview hosts, or a function. It is also the CORS allowlist.
   * Treat patterns as a convenience, not a defense.
   */
  pageOrigins: ReadonlyArray<string | RegExp> | ((origin: string) => boolean);
  /**
   * Decides what is bought and who buys it, from your own data. Runs on every
   * `open`. Refuse a buyer by throwing `flint.error(401, "unauthorized")` or by
   * returning a `Response`. The request's body has already been read; `body` is
   * the page's `body` option.
   */
  resolve: (request: Request, body: Json | undefined) => CheckoutResolution | Response | Promise<CheckoutResolution | Response>;
  /**
   * The buyer's IP from a source your platform guarantees. Without it, the kit
   * reads only the header Cloudflare Workers, Vercel or Fly sets on that platform.
   */
  buyerIp?: (request: Request) => string | null | undefined | Promise<string | null | undefined>;
  /** Lets a page on another site send cookies. Applies only to exact-string origins. */
  credentials?: boolean;
}

const RESERVED_SESSION_FIELDS = [
  "type",
  "surface",
  "page_origin",
  "order_id",
  "customer_id",
  "client_reference",
  "prefill",
  "metadata",
  "redirects",
  "payment_return_url",
  "replace_checkout_session_id",
  // Set from resolve's typed fields.
  "subscription_plan_id",
  "subscription_terms",
  "quick_pay_item",
  "expires_in_seconds",
  "platform_fee",
  "platform_fee_rule",
] as const;

const RESOURCE_ID = /^[A-Za-z0-9_]{1,255}$/;
/** The create warning Flint returns when it leaves ACH debit out for want of a classification. */
const ACH_PURPOSE_UNRESOLVED = "ach_transaction_purpose_unresolved";
/**
 * How long `mount` waits before each retry of an OPERATION_IN_PROGRESS answer, in
 * milliseconds. Flint answers it for a moment while the order's balance settles, such as
 * when the buyer comes back from Affirm and resumeCheckout mounts the checkout at once.
 */
export const MOUNT_BUSY_RETRY_MS = [500, 1000, 2000];
const MAX_BUSY_WAIT_MS = 2000;
const HEADER_TOKEN = /^[!#$%&'*+.^_`|~0-9a-z-]+$/;
const MAX_BODY_BYTES = 64 * 1024;

/** A mistake in the integration, not the buyer's request. Answers 500 and logs. */
class ConfigurationError extends Error {
  constructor(message: string) {
    super(`@flintpay/js/server: ${message}`);
    this.name = "ConfigurationError";
  }
}

/** The tab's secret does not open this session here. */
class NotOwnedError extends Error {}

/** Which of the kit's own Flint calls an error came from, for the server log. */
const failedCalls = new WeakMap<FlintApiError, string>();

/** Runs one of the kit's Flint calls, naming it on the error Flint answers with. */
async function labelled<T>(call: string, run: () => Promise<T>): Promise<T> {
  try {
    return await run();
  } catch (error) {
    if (error instanceof FlintApiError && !failedCalls.has(error)) failedCalls.set(error, call);
    throw error;
  }
}

/** A finished session. Outcome and order ID are Flint's, passed through as read. */
function complete(checkoutSessionId: string, session: Record<string, unknown>, outcome: string): RouteAnswer {
  const orderId = typeof session["order_id"] === "string" && session["order_id"] !== "" ? session["order_id"] : null;
  return {
    status: "complete",
    checkout_session_id: checkoutSessionId,
    order_id: orderId as string,
    outcome: outcome as CompletionOutcome,
  };
}

interface RequestContext {
  request: Request;
  origin: string;
  pageUrl: string | undefined;
  merchantId: string | undefined;
  buyerIp: string | undefined;
  /** `resolve`'s `buyer.customerId`: the session must act for this customer. */
  customerId?: string | undefined;
}

function str(value: unknown): string | undefined {
  return typeof value === "string" && value !== "" ? value : undefined;
}

function canonicalOrigin(value: string): string | undefined {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
    return url.origin === value ? value : undefined;
  } catch {
    return undefined;
  }
}

export function createCheckoutHandler(config: ApiConfig, options: CheckoutHandlerOptions): (request: Request) => Promise<Response> {
  if (!isRecord(options)) throw new TypeError("checkoutSessions.handler needs an options object.");
  if (typeof options.resolve !== "function") throw new TypeError("checkoutSessions.handler needs a resolve function.");
  const { pageOrigins } = options;
  if (typeof pageOrigins !== "function" && !Array.isArray(pageOrigins)) {
    throw new TypeError("checkoutSessions.handler needs pageOrigins: an array of origins or RegExps, or a function.");
  }
  const exactOrigins = new Set<string>();
  const patterns: RegExp[] = [];
  if (Array.isArray(pageOrigins)) {
    for (const entry of pageOrigins as ReadonlyArray<unknown>) {
      if (entry instanceof RegExp) {
        patterns.push(new RegExp(entry.source, entry.flags.replace(/[gy]/g, "")));
      } else if (typeof entry === "string" && canonicalOrigin(entry)) {
        exactOrigins.add(entry);
      } else {
        throw new TypeError(
          `pageOrigins entry ${JSON.stringify(String(entry))} is not an origin. Use the scheme, host and port only, such as "https://shop.example".`,
        );
      }
    }
  }
  const usesToken = config.credential.kind === "token";
  let achWarned = false;

  /**
   * Flint created the session but can't offer ACH debit it was asked to: the amount or
   * items have no classification (a `quickPay` without `productType`, or catalog items
   * whose products have none). The buyer sees the other methods, so say it once, where
   * the developer looks.
   */
  function warnAchUnavailable(body: unknown, quickPay: boolean): void {
    if (achWarned || !isRecord(body) || !isRecord(body["meta"])) return;
    const warnings = body["meta"]["warnings"];
    if (!Array.isArray(warnings)) return;
    const warning = warnings.find((item) => isRecord(item) && item["code"] === ACH_PURPOSE_UNRESOLVED);
    if (!warning) return;
    achWarned = true;
    const message = `@flintpay/js/server: ${ACH_PURPOSE_UNRESOLVED}: ${String(warning["message"] ?? "ACH debit is unavailable.")}`;
    runtime.warn(quickPay ? `${message} With quickPay, set productType.` : message);
  }

  function matchOrigin(origin: string | null): { allowed: boolean; exact: boolean } {
    if (!origin || !canonicalOrigin(origin)) return { allowed: false, exact: false };
    if (typeof pageOrigins === "function") return { allowed: pageOrigins(origin) === true, exact: false };
    if (exactOrigins.has(origin)) return { allowed: true, exact: true };
    return { allowed: patterns.some((pattern) => pattern.test(origin)), exact: false };
  }

  function corsHeaders(origin: string, exact: boolean, requestedHeaders?: string | null): Headers {
    const allowHeaders = new Set(["content-type"]);
    for (const name of (requestedHeaders ?? "").split(",")) {
      const token = name.trim().toLowerCase();
      if (token && HEADER_TOKEN.test(token)) allowHeaders.add(token);
    }
    const headers = new Headers({
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST",
      "Access-Control-Allow-Headers": [...allowHeaders].join(", "),
      "Access-Control-Expose-Headers": "Retry-After",
      Vary: "Origin",
    });
    if (options.credentials === true && exact) headers.set("Access-Control-Allow-Credentials", "true");
    return headers;
  }

  async function resolveBuyerIp(request: Request): Promise<string | undefined> {
    if (options.buyerIp) {
      const value = await options.buyerIp(request);
      if (value === null || value === undefined || value === "") return undefined;
      const trimmed = String(value).trim();
      if (looksLikeIp(trimmed)) return trimmed;
      runtime.warn(`@flintpay/js/server: buyerIp returned ${JSON.stringify(trimmed)}, which is not an IP address; it was not sent.`);
      return undefined;
    }
    const value = platformBuyerIp(request);
    if (value === undefined) warnBuyerIpUnsetOnce();
    return value;
  }

  /** A session acts for its order's customer: refuse one that isn't the buyer `resolve` named. */
  function checkCustomer(ctx: RequestContext, session: Record<string, unknown>): void {
    if (!ctx.customerId) return;
    const customer = str(session["customer_id"]);
    if (customer === ctx.customerId) return;
    const order = str(session["order_id"]);
    throw new ConfigurationError(
      `resolve named buyer.customerId ${ctx.customerId}, but the checkout's order${order ? ` ${order}` : ""} belongs to ${customer ? `customer ${customer}` : "no customer"}. A checkout on an order acts for the order's customer: set customer_id when you create the order, and return that order only to its buyer.`,
    );
  }

  /**
   * Before anything is written for an existing order, checks it belongs to the buyer `resolve`
   * named. The order ID may come from the buyer's request, so a mismatch is the buyer's
   * `checkout_unavailable`, not a 500: otherwise a buyer could replace, and so end, another
   * buyer's open checkout. The server log still says why.
   */
  async function checkOrderBuyer(ctx: RequestContext, orderId: string): Promise<void> {
    const refuse = (why: string): never => {
      runtime.logError(
        `@flintpay/js/server: refused to open order ${orderId} for buyer.customerId ${ctx.customerId}: ${why}. A checkout on an order acts for the order's customer: set customer_id when you create the order, and return that order only to its buyer. The route answered 404 checkout_unavailable.`,
      );
      throw new FlintRouteError(404, "checkout_unavailable", "This checkout cannot be opened.");
    };
    let order: Record<string, unknown>;
    try {
      order = await labelled("reading the order (GET /v1/orders/{id})", () =>
        apiRequest(config, { method: "GET", path: `/v1/orders/${encodeURIComponent(orderId)}`, merchantId: ctx.merchantId }),
      );
    } catch (error) {
      if (error instanceof FlintApiError && error.status === 404) return refuse("Flint has no such order");
      throw error;
    }
    const customer = str(order["customer_id"]);
    if (customer !== ctx.customerId) refuse(`it belongs to ${customer ? `customer ${customer}` : "no customer"}`);
  }

  async function mint(ctx: RequestContext, sessionId: string, mountSecret: string): Promise<RouteAnswer> {
    const call = () =>
      callApi(config, {
        method: "POST",
        path: `/v1/checkout-sessions/${encodeURIComponent(sessionId)}/mount-tokens`,
        body: ctx.pageUrl === undefined ? { mount_secret: mountSecret } : { mount_secret: mountSecret, page_url: ctx.pageUrl },
        merchantId: ctx.merchantId,
        buyerIp: ctx.buyerIp,
      });
    let result = await call();
    // A refused mint minted nothing, so asking again is safe.
    for (const delay of MOUNT_BUSY_RETRY_MS) {
      if (result.status !== 409) break;
      const busy = FlintApiError.fromResponse(result.status, result.body, result.headers);
      if (busy.code !== "OPERATION_IN_PROGRESS") break;
      const after = Number(busy.retryAfter) * 1000;
      await new Promise((resolve) => setTimeout(resolve, after > 0 ? Math.min(after, MAX_BUSY_WAIT_MS) : delay));
      result = await call();
    }
    if (result.status === 200 || result.status === 201) {
      const data = dataOf(result);
      const session = isRecord(data["checkout_session"]) ? data["checkout_session"] : {};
      checkCustomer(ctx, session);
      const id = str(session["checkout_session_id"]) ?? sessionId;
      const outcome = str(session["completion_outcome"]);
      if (outcome) return complete(id, session, outcome);
      const token = str(data["mount_token"]);
      const mountUrl = str(data["mount_url"]);
      if (!token || !mountUrl) throw new ConfigurationError("Flint answered a mount without a token or mount_url.");
      const mount: RouteMount = {
        token,
        expires_at: str(data["mount_token_expires_at"]) ?? "",
        mount_url: mountUrl,
      };
      const frameUrl = str(data["frame_url"]);
      if (frameUrl) mount.frame_url = frameUrl;
      return { status: "open", checkout_session_id: id, mount };
    }
    const error = FlintApiError.fromResponse(result.status, result.body, result.headers);
    if (result.status === 409 && error.code === "ACTION_NOT_ALLOWED" && error.reason === "terminal_status") {
      // The secret matched, so the tab owns this session: report how it ended.
      const session = await labelled("reading the checkout session (GET /v1/checkout-sessions/{id})", () =>
        apiRequest(config, {
          method: "GET",
          path: `/v1/checkout-sessions/${encodeURIComponent(sessionId)}`,
          merchantId: ctx.merchantId,
        }),
      );
      checkCustomer(ctx, session);
      const outcome = str(session["completion_outcome"]);
      if (outcome) return complete(sessionId, session, outcome);
      // Flint's own words, passed through: a newer status reaches the page unchanged.
      return { status: "ended", checkout_session_id: sessionId, reason: (str(session["status"]) ?? "expired") as EndedReason };
    }
    if (
      result.status === 404 ||
      (result.status === 400 &&
        (error.param === "mount_secret" || error.param === "checkout_session_id" || error.param === "page_url"))
    ) {
      throw new NotOwnedError();
    }
    failedCalls.set(error, "minting a mount token (POST /v1/checkout-sessions/{id}/mount-tokens)");
    throw error;
  }

  async function createSession(ctx: RequestContext, body: Record<string, unknown>, key: string): Promise<Record<string, unknown>> {
    return labelled(`creating the ${String(body["type"])} checkout session (POST /v1/checkout-sessions)`, async () => {
      const result = await callApi(config, {
        method: "POST",
        path: "/v1/checkout-sessions",
        body,
        idempotencyKey: key,
        merchantId: ctx.merchantId,
        buyerIp: ctx.buyerIp,
      });
      const data = dataOf(result);
      warnAchUnavailable(result.body, body["type"] === "quick_pay");
      return data;
    });
  }

  function buildSessionBody(ctx: RequestContext, plan: CheckoutResolution, target: Record<string, unknown>): Record<string, unknown> {
    const body: Record<string, unknown> = { ...(plan.session ?? {}), ...target, surface: "embedded", page_origin: ctx.origin };
    const buyer = plan.buyer;
    // A session on an order takes the order's customer, and its create refuses customer_id.
    if (buyer?.customerId && target["type"] !== "order") body["customer_id"] = buyer.customerId;
    if (buyer?.email) body["prefill"] = { email: buyer.email };
    if (buyer?.reference) body["client_reference"] = buyer.reference;
    if (plan.metadata) body["metadata"] = plan.metadata;
    if (plan.successUrl) body["redirects"] = { success_url: plan.successUrl };
    if (plan.paymentReturnUrl) body["payment_return_url"] = plan.paymentReturnUrl;
    if (plan.expiresInSeconds !== undefined) body["expires_in_seconds"] = plan.expiresInSeconds;
    if (plan.platformFee) body["platform_fee"] = plan.platformFee;
    if (plan.platformFeeRule) body["platform_fee_rule"] = plan.platformFeeRule;
    return body;
  }

  function currentSessionOf(error: FlintApiError): string | undefined {
    const current = error.detail["current_resource"];
    if (isRecord(current) && current["resource_type"] === "checkout_session") return str(current["resource_id"]);
    return undefined;
  }

  async function sessionForOrder(
    ctx: RequestContext,
    plan: CheckoutResolution,
    orderId: string,
    key: string,
    tab: { sessionId: string | undefined; mountSecret: string | undefined },
  ): Promise<RouteAnswer> {
    const body = buildSessionBody(ctx, plan, { type: "order", order_id: orderId });
    let created: Record<string, unknown>;
    try {
      created = await createSession(ctx, body, key);
    } catch (error) {
      if (!(error instanceof FlintApiError) || error.status !== 409 || error.code !== "ALREADY_EXISTS") throw error;
      const existing = currentSessionOf(error);
      if (!existing) throw error;
      if (tab.sessionId === existing && tab.mountSecret) {
        // A successful mint proves this tab owns the order's open session.
        try {
          const answer = await mint(ctx, existing, tab.mountSecret);
          return answer.status === "open" ? { ...answer, mount_secret: tab.mountSecret } : answer;
        } catch (mintError) {
          if (!(mintError instanceof NotOwnedError)) throw mintError;
        }
      }
      try {
        created = await createSession(
          ctx,
          { ...body, replace_checkout_session_id: existing },
          `${key}/replace/${existing}`,
        );
      } catch (replaceError) {
        if (replaceError instanceof FlintApiError && replaceError.status === 409 && replaceError.code === "ALREADY_EXISTS") {
          throw new FlintRouteError(409, "checkout_changed", "Another checkout took this order; open again.");
        }
        throw replaceError;
      }
    }
    return mintCreated(ctx, created);
  }

  async function mintCreated(ctx: RequestContext, created: Record<string, unknown>): Promise<RouteAnswer> {
    const sessionId = str(created["checkout_session_id"]);
    const mountSecret = str(created["mount_secret"]);
    if (!sessionId || !mountSecret) {
      // Another credential made this session, so its secret is withheld.
      throw new FlintRouteError(409, "checkout_changed", "This checkout was opened elsewhere; open again.");
    }
    try {
      const answer = await mint(ctx, sessionId, mountSecret);
      return answer.status === "open" ? { ...answer, mount_secret: mountSecret } : answer;
    } catch (error) {
      if (error instanceof NotOwnedError) throw new ConfigurationError("Flint refused the mount secret it just returned.");
      throw error;
    }
  }

  function validateResolution(value: unknown): CheckoutResolution {
    if (!isRecord(value)) throw new ConfigurationError("resolve must return an object or a Response.");
    const kinds = ["order", "items", "subscriptionPlan", "quickPay"].filter((name) => value[name] !== undefined);
    if (kinds.length !== 1) {
      throw new ConfigurationError("resolve must return exactly one of order, items, subscriptionPlan or quickPay.");
    }
    const plan = value as unknown as CheckoutResolution;
    if (plan.order !== undefined && !str(plan.order)) throw new ConfigurationError("resolve's order must be an order ID.");
    if (plan.items !== undefined) {
      if (!Array.isArray(plan.items) || plan.items.length === 0) throw new ConfigurationError("resolve's items must be a nonempty array.");
      for (const item of plan.items) {
        if (!isRecord(item) || !str(item["variantId"]) || !Number.isInteger(item["quantity"]) || (item["quantity"] as number) < 1) {
          throw new ConfigurationError("each of resolve's items needs a variantId and a positive integer quantity.");
        }
      }
    }
    if (plan.subscriptionPlan !== undefined && !str(plan.subscriptionPlan)) {
      throw new ConfigurationError("resolve's subscriptionPlan must be a plan ID.");
    }
    if (plan.quickPay !== undefined) {
      const quick = plan.quickPay as unknown;
      if (!isRecord(quick) || !str(quick["name"]) || !isRecord(quick["amountMoney"])) {
        throw new ConfigurationError("resolve's quickPay needs a name and amountMoney.");
      }
      const productType = quick["productType"];
      if (productType !== undefined && (typeof productType !== "string" || !QUICK_PAY_PRODUCT_TYPES.has(productType))) {
        throw new ConfigurationError("resolve's quickPay productType must be physical, digital, service or fee.");
      }
    }
    if (plan.session !== undefined) {
      if (!isRecord(plan.session)) throw new ConfigurationError("resolve's session must be an object.");
      const overridden = RESERVED_SESSION_FIELDS.filter((name) => Object.hasOwn(plan.session as object, name));
      if (overridden.length > 0) {
        throw new ConfigurationError(
          `resolve's session may not set ${overridden.join(", ")}; the kit sets those itself. Use resolve's own fields (order, items, subscriptionPlan, quickPay, buyer, metadata, successUrl, paymentReturnUrl, expiresInSeconds, platformFee, platformFeeRule) instead.`,
        );
      }
    }
    if (plan.buyer !== undefined && !isRecord(plan.buyer)) throw new ConfigurationError("resolve's buyer must be an object.");
    if (usesToken && !str(plan.merchantId)) {
      throw new ConfigurationError("resolve must return merchantId when the kit uses a partner app token.");
    }
    return plan;
  }

  async function open(ctx: RequestContext, payload: Record<string, unknown>): Promise<RouteAnswer | Response> {
    const checkoutId = payload["checkout_id"];
    if (typeof checkoutId !== "string" || !CHECKOUT_ID_PATTERN.test(checkoutId)) {
      throw new FlintRouteError(400, "invalid_request", "checkout_id must be 22 to 64 base64url characters.");
    }
    const tabSessionId = payload["checkout_session_id"];
    const tabSecret = payload["mount_secret"];
    if ((tabSessionId !== undefined && typeof tabSessionId !== "string") || (tabSecret !== undefined && typeof tabSecret !== "string")) {
      throw new FlintRouteError(400, "invalid_request", "checkout_session_id and mount_secret must be strings.");
    }
    const resolved = await options.resolve(ctx.request, payload["body"] as Json | undefined);
    if (resolved instanceof Response) return resolved;
    const plan = validateResolution(resolved);
    ctx.merchantId = usesToken ? plan.merchantId : str(plan.merchantId);
    ctx.customerId = str(plan.buyer?.customerId);
    ctx.buyerIp = await resolveBuyerIp(ctx.request);
    const key = `flint-js/v1/${base64UrlEncode(await sha256(utf8(checkoutId)))}`;
    let answer: RouteAnswer;
    if (plan.order !== undefined) {
      if (ctx.customerId) await checkOrderBuyer(ctx, plan.order);
      answer = await sessionForOrder(ctx, plan, plan.order, key, { sessionId: tabSessionId, mountSecret: tabSecret });
    } else if (plan.items !== undefined) {
      const orderBody: Record<string, unknown> = {
        line_items: plan.items.map((item) => ({ type: "variant", variant_id: item.variantId, quantity: item.quantity })),
      };
      if (plan.buyer?.customerId) orderBody["customer_id"] = plan.buyer.customerId;
      if (plan.metadata) orderBody["metadata"] = plan.metadata;
      if (plan.buyer?.reference) orderBody["client_reference"] = plan.buyer.reference;
      const order = await labelled("creating the order for resolve's items (POST /v1/orders)", () =>
        apiRequest(config, {
          method: "POST",
          path: "/v1/orders",
          body: orderBody,
          idempotencyKey: key,
          merchantId: ctx.merchantId,
          buyerIp: ctx.buyerIp,
        }),
      );
      const orderId = str(order["order_id"]);
      if (!orderId) throw new ConfigurationError("Flint created an order without an order_id.");
      answer = await sessionForOrder(ctx, plan, orderId, key, { sessionId: tabSessionId, mountSecret: tabSecret });
    } else {
      let target: Record<string, unknown>;
      if (plan.subscriptionPlan !== undefined) {
        target = { type: "subscription_plan", subscription_plan_id: plan.subscriptionPlan };
        if (plan.subscriptionTerms !== undefined) target["subscription_terms"] = plan.subscriptionTerms;
      } else {
        const quick = plan.quickPay!;
        const item: Record<string, unknown> = {
          name: quick.name,
          amount_money: { amount: quick.amountMoney.amount, currency: quick.amountMoney.currency },
        };
        if (quick.productType !== undefined) item["product_type"] = quick.productType;
        target = { type: "quick_pay", quick_pay_item: item };
      }
      answer = await mintCreated(ctx, await createSession(ctx, buildSessionBody(ctx, plan, target), key));
    }
    if (usesToken && ctx.merchantId) return { ...answer, merchant_id: ctx.merchantId } as RouteAnswer;
    return answer;
  }

  async function mountAction(ctx: RequestContext, payload: Record<string, unknown>): Promise<RouteAnswer> {
    const sessionId = payload["checkout_session_id"];
    const mountSecret = payload["mount_secret"];
    if (typeof sessionId !== "string" || typeof mountSecret !== "string" || mountSecret === "") {
      throw new FlintRouteError(400, "invalid_request", "mount needs checkout_session_id and mount_secret.");
    }
    if (usesToken) {
      const merchantId = payload["merchant_id"];
      if (typeof merchantId !== "string" || !RESOURCE_ID.test(merchantId)) {
        throw new FlintRouteError(400, "invalid_request", "mount needs the merchant_id the open answer returned.");
      }
      ctx.merchantId = merchantId;
    }
    if (!RESOURCE_ID.test(sessionId)) throw new FlintRouteError(404, "checkout_unavailable", "This checkout cannot be opened.");
    ctx.buyerIp = await resolveBuyerIp(ctx.request);
    try {
      return await mint(ctx, sessionId, mountSecret);
    } catch (error) {
      if (error instanceof NotOwnedError) throw new FlintRouteError(404, "checkout_unavailable", "This checkout cannot be opened.");
      throw error;
    }
  }

  function routeError(error: unknown): FlintRouteError {
    if (error instanceof FlintRouteError) return error;
    if (error instanceof FlintApiError) {
      if (error.status === 0 || error.status >= 500) {
        runtime.logError(`@flintpay/js/server: Flint is unavailable (${error.code}).`, error);
        return new FlintRouteError(503, "flint_unavailable", "Flint is unavailable; try again.");
      }
      if (error.status === 429) {
        return new FlintRouteError(429, "rate_limited", "Too many checkouts; try again shortly.", error.retryAfter);
      }
      if (error.code === "IDEMPOTENCY_KEY_REUSED") {
        return new FlintRouteError(409, "checkout_changed", "The cart changed; open again.");
      }
      if (error.code === "PAYMENT_IN_PROGRESS" || error.code === "PAYMENT_ATTEMPT_ACTIVE") {
        return new FlintRouteError(409, "payment_in_progress", "A payment is already running for this order.");
      }
      if (error.code === "MERCHANT_NOT_READY") {
        runtime.logError("@flintpay/js/server: the merchant cannot take payments yet.", error);
        return new FlintRouteError(409, "merchant_not_ready", "This store cannot take payments yet.");
      }
      const call = failedCalls.get(error) ?? "a request";
      const requestId = error.requestId ? ` (request ${error.requestId})` : "";
      const firewallBlock = error.status === 403 && (error.reason === "request_blocked" || error.code === "request_blocked");
      const firewallId = requestId || (error.traceId ? ` (trace ${error.traceId})` : "");
      const message = firewallBlock
        ? `Flint's firewall blocked ${call} with 403 request_blocked${firewallId}. The route answered 500 internal_error.`
        : `Flint refused ${call} with ${error.status} ${error.code}${error.param ? ` at ${error.param}` : ""}: ${error.message}${requestId}. The route answered 500 internal_error: the cause is in this route's resolve or the kit, not the buyer's request.`;
      runtime.logError(`@flintpay/js/server: ${message}`, error);
      return new FlintRouteError(500, "internal_error", "The checkout route failed; its server log has the cause.");
    }
    if (error instanceof ConfigurationError) runtime.logError(error.message);
    else runtime.logError("@flintpay/js/server: the checkout route failed.", error);
    return new FlintRouteError(500, "internal_error", "The checkout route failed; its server log has the cause.");
  }

  function json(status: number, body: unknown, headers: Headers): Response {
    headers.set("Content-Type", "application/json");
    headers.set("Cache-Control", "no-store");
    return new Response(JSON.stringify(body), { status, headers });
  }

  function errorResponse(error: FlintRouteError, headers: Headers): Response {
    if (error.retryAfter) headers.set("Retry-After", error.retryAfter);
    return json(error.status, { error: { code: error.code, message: error.message, retryable: error.retryable } }, headers);
  }

  function withHeaders(response: Response, headers: Headers): Response {
    const copy = new Response(response.body, response);
    headers.forEach((value, name) => {
      if (name === "vary") copy.headers.append("Vary", value);
      else copy.headers.set(name, value);
    });
    return copy;
  }

  return async function handleCheckoutRoute(request: Request): Promise<Response> {
    const origin = request.headers.get("origin");
    const match = matchOrigin(origin);
    if (request.method === "OPTIONS") {
      if (!match.allowed) {
        return errorResponse(new FlintRouteError(403, "origin_not_allowed", "This page's origin is not allowed."), new Headers({ Vary: "Origin" }));
      }
      const headers = corsHeaders(origin!, match.exact, request.headers.get("access-control-request-headers"));
      headers.set("Access-Control-Max-Age", "600");
      return new Response(null, { status: 204, headers });
    }
    const headers = match.allowed ? corsHeaders(origin!, match.exact) : new Headers({ Vary: "Origin" });
    if (request.method !== "POST") {
      headers.set("Allow", "POST, OPTIONS");
      return errorResponse(new FlintRouteError(405, "invalid_request", "Use POST."), headers);
    }
    if (!match.allowed) {
      return errorResponse(new FlintRouteError(403, "origin_not_allowed", "This page's origin is not allowed."), headers);
    }
    try {
      const contentType = request.headers.get("content-type") ?? "";
      if (!/^application\/json\s*(;|$)/i.test(contentType)) {
        throw new FlintRouteError(400, "invalid_request", "Send Content-Type: application/json.");
      }
      const text = await request.text();
      if (utf8(text).length > MAX_BODY_BYTES) throw new FlintRouteError(400, "invalid_request", "The request body is too large.");
      let payload: unknown;
      try {
        payload = JSON.parse(text);
      } catch {
        throw new FlintRouteError(400, "invalid_request", "The request body is not JSON.");
      }
      if (!isRecord(payload) || payload["contract"] !== 1) {
        throw new FlintRouteError(
          400,
          "invalid_request",
          "This checkout route expects requests from openCheckout in @flintpay/js (contract 1). " +
            "See https://developers.withflintpay.com/docs/guides/embedded-checkout.",
        );
      }
      let pageUrl: string | undefined;
      if (payload["page_url"] !== undefined) {
        let url: URL | undefined;
        try {
          url = typeof payload["page_url"] === "string" ? new URL(payload["page_url"]) : undefined;
        } catch {
          url = undefined;
        }
        if (!url || url.origin !== origin) {
          throw new FlintRouteError(400, "invalid_request", "page_url must be an address on the page's own origin.");
        }
        pageUrl = `${url.origin}${url.pathname}`;
      }
      const ctx: RequestContext = { request, origin: origin!, pageUrl, merchantId: undefined, buyerIp: undefined };
      let answer: RouteAnswer | Response;
      if (payload["action"] === "open") answer = await open(ctx, payload);
      else if (payload["action"] === "mount") answer = await mountAction(ctx, payload);
      else throw new FlintRouteError(400, "invalid_request", 'action must be "open" or "mount".');
      if (answer instanceof Response) return withHeaders(answer, headers);
      return json(200, answer, headers);
    } catch (error) {
      return errorResponse(routeError(error), headers);
    }
  };
}
