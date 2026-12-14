// An in-memory stand-in for the parts of Flint's API the server kit calls,
// following plans/client-layer-spec.md. It records every call.

export interface RecordedCall {
  method: string;
  path: string;
  query: string;
  headers: Record<string, string>;
  body: any;
}

export interface FakeSession {
  checkout_session_id: string;
  status: string;
  surface: string;
  type: string;
  order_id: string | null;
  /** The order's customer, which the session acts for. */
  customer_id?: string | null;
  page_origin: string | null;
  completion_outcome: string | null;
  merchant: string;
  mount_secret: string;
  creator: string;
  request: Record<string, unknown>;
}

type Override = { method: string; path: RegExp; respond: (call: RecordedCall) => Response | Promise<Response>; times: number };

function jsonResponse(status: number, body: unknown, headers?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...headers } });
}

export function apiError(
  status: number,
  code: string,
  extra: { param?: string; details?: Array<Record<string, unknown>>; headers?: Record<string, string> } = {},
): Response {
  return jsonResponse(
    status,
    {
      error: {
        type: "request_error",
        code,
        message: `${code} from the fake`,
        ...(extra.param ? { param: extra.param } : {}),
        request_id: "req_fake",
        details: extra.details ?? [],
      },
    },
    extra.headers,
  );
}

function canonical(value: unknown): string {
  return JSON.stringify(value, (_key, inner: unknown) =>
    inner && typeof inner === "object" && !Array.isArray(inner)
      ? Object.fromEntries(Object.entries(inner as Record<string, unknown>).sort(([a], [b]) => (a < b ? -1 : 1)))
      : inner,
  );
}

export class FakeFlint {
  readonly baseUrl = "https://api.flint.test";
  calls: RecordedCall[] = [];
  orders = new Map<string, { order_id: string; merchant: string; body: Record<string, unknown> }>();
  sessions = new Map<string, FakeSession>();
  jwks: unknown = { keys: [] };
  jwksHeaders: Record<string, string> = { "cache-control": "public, max-age=300" };
  jwksFetches = 0;
  frameEnabled = true;
  /** Answer an order session that asks for ACH debit with the API's ach_transaction_purpose_unresolved warning. */
  achUnresolvedForOrders = false;
  private idempotency = new Map<string, { fingerprint: string; status: number; sessionId?: string; orderId?: string; creator: string }>();
  private overrides: Override[] = [];
  private counter = 0;

  /** Answers the next `times` matching calls with `respond` instead of the fake's own logic. */
  override(method: string, path: RegExp, respond: Override["respond"], times = 1): void {
    this.overrides.push({ method, path, respond, times });
  }

  callsTo(method: string, path: RegExp): RecordedCall[] {
    return this.calls.filter((call) => call.method === method && path.test(call.path));
  }

  openSessionsFor(orderId: string): FakeSession[] {
    return [...this.sessions.values()].filter((s) => s.order_id === orderId && s.status === "open");
  }

  private id(prefix: string): string {
    this.counter += 1;
    return `${prefix}_${String(this.counter).padStart(4, "0")}`;
  }

  /** Creates a session as another server credential would, outside the kit. */
  seedSession(init: Partial<FakeSession> & { order_id: string | null }): FakeSession {
    const session: FakeSession = {
      checkout_session_id: this.id("cs"),
      status: "open",
      surface: "embedded",
      type: "order",
      completion_outcome: null,
      page_origin: "https://shop.example",
      merchant: "mer_self",
      mount_secret: `ckms_v1.${this.id("secret")}`,
      creator: "other",
      request: {},
      ...init,
    };
    this.sessions.set(session.checkout_session_id, session);
    return session;
  }

  seedOrder(merchant = "mer_self", customerId?: string): string {
    const orderId = this.id("ord");
    this.orders.set(orderId, { order_id: orderId, merchant, body: customerId ? { customer_id: customerId } : {} });
    return orderId;
  }

  view(session: FakeSession): Record<string, unknown> {
    return {
      checkout_session_id: session.checkout_session_id,
      status: session.status,
      surface: session.surface,
      type: session.type,
      order_id: session.order_id,
      ...(session.customer_id ? { customer_id: session.customer_id } : {}),
      page_origin: session.page_origin,
      completion_outcome: session.completion_outcome,
    };
  }

  readonly fetch = async (input: Request | string | URL, init?: RequestInit): Promise<Response> => {
    const request = new Request(input, init);
    const url = new URL(request.url);
    const headers: Record<string, string> = {};
    request.headers.forEach((value, name) => {
      headers[name] = value;
    });
    const text = await request.text();
    const call: RecordedCall = {
      method: request.method,
      path: url.pathname,
      query: url.search,
      headers,
      body: text ? JSON.parse(text) : undefined,
    };
    this.calls.push(call);
    for (const override of this.overrides) {
      if (override.times > 0 && override.method === call.method && override.path.test(call.path)) {
        override.times -= 1;
        return override.respond(call);
      }
    }
    if (url.origin !== this.baseUrl) throw new TypeError(`fake: unexpected host ${url.origin}`);
    return this.route(call);
  };

  private merchantOf(call: RecordedCall): string {
    return call.headers["flint-merchant-id"] ?? "mer_self";
  }

  private route(call: RecordedCall): Response {
    const { method, path } = call;
    if (method === "GET" && path === "/.well-known/jwks.json") {
      this.jwksFetches += 1;
      return jsonResponse(200, this.jwks, this.jwksHeaders);
    }
    if (method === "POST" && path === "/v1/orders") return this.createOrder(call);
    const orderRead = /^\/v1\/orders\/([^/]+)$/.exec(path);
    if (method === "GET" && orderRead) {
      const order = this.orders.get(decodeURIComponent(orderRead[1]!));
      if (!order || order.merchant !== this.merchantOf(call)) return apiError(404, "RESOURCE_NOT_FOUND");
      const customer = order.body["customer_id"];
      return jsonResponse(200, { data: { order_id: order.order_id, ...(typeof customer === "string" ? { customer_id: customer } : {}) }, request_id: "req_fake" });
    }
    if (method === "POST" && path === "/v1/checkout-sessions") return this.createSession(call);
    let match = /^\/v1\/checkout-sessions\/([^/]+)\/mount-tokens$/.exec(path);
    if (method === "POST" && match) return this.mint(call, decodeURIComponent(match[1]!));
    match = /^\/v1\/checkout-sessions\/([^/]+)$/.exec(path);
    if (method === "GET" && match) {
      const session = this.sessions.get(decodeURIComponent(match[1]!));
      if (!session || session.merchant !== this.merchantOf(call)) return apiError(404, "RESOURCE_NOT_FOUND");
      return jsonResponse(200, { data: this.view(session), request_id: "req_fake" });
    }
    match = /^\/v1\/(customers|subscriptions)\/([^/]+)\/access-links$/.exec(path);
    if (method === "POST" && match) {
      return jsonResponse(201, {
        data: {
          url: `https://links.flint.test/account/${match[2]}`,
          expires_at: "2026-12-11T18:15:00Z",
          purpose: call.body?.purpose ?? "customer_account",
          return_url: call.body?.return_url ?? null,
        },
        request_id: "req_fake",
      });
    }
    return apiError(404, "ROUTE_NOT_FOUND");
  }

  private idempotent(
    call: RecordedCall,
    operation: string,
    run: () => { response: Response; record?: { status: number; sessionId?: string; orderId?: string } },
    replay: (record: { status: number; sessionId?: string; orderId?: string; creator: string }) => Response,
  ): Response {
    const key = call.headers["idempotency-key"];
    if (!key) return run().response;
    const scope = `${operation}|${this.merchantOf(call)}|${key}`;
    const fingerprint = canonical(call.body);
    const existing = this.idempotency.get(scope);
    if (existing) {
      if (existing.fingerprint !== fingerprint) return apiError(409, "IDEMPOTENCY_KEY_REUSED", { param: "Idempotency-Key" });
      return replay(existing);
    }
    const result = run();
    if (result.record) {
      this.idempotency.set(scope, { fingerprint, creator: call.headers["authorization"] ?? "", ...result.record });
    }
    return result.response;
  }

  private createOrder(call: RecordedCall): Response {
    return this.idempotent(
      call,
      "createOrder",
      () => {
        const orderId = this.id("ord");
        this.orders.set(orderId, { order_id: orderId, merchant: this.merchantOf(call), body: call.body });
        return {
          response: jsonResponse(201, { data: { order_id: orderId, status: "open" }, request_id: "req_fake" }),
          record: { status: 201, orderId },
        };
      },
      (record) =>
        jsonResponse(201, { data: { order_id: record.orderId, status: "open" }, request_id: "req_fake" }, { "idempotency-replayed": "true" }),
    );
  }

  private sessionResponse(session: FakeSession, withSecret: boolean, replayed: boolean, warnings?: unknown[]): Response {
    const data: Record<string, unknown> = this.view(session);
    if (withSecret && session.surface === "embedded") data["mount_secret"] = session.mount_secret;
    const body = { data, request_id: "req_fake", ...(warnings ? { meta: { warnings } } : {}) };
    return jsonResponse(201, body, replayed ? { "idempotency-replayed": "true" } : undefined);
  }

  private createSession(call: RecordedCall): Response {
    const body = (call.body ?? {}) as Record<string, any>;
    const merchant = this.merchantOf(call);
    const credential = call.headers["authorization"] ?? "";
    return this.idempotent(
      call,
      "createCheckoutSession",
      () => {
        // The API's variants: an order session takes the order's customer and has no customer_id field.
        if (body["type"] === "order") {
          for (const field of ["customer_id", "quick_pay_item", "subscription_plan_id", "subscription_terms", "tax", "discounts"]) {
            if (field in body) {
              return {
                response: apiError(400, "INVALID_REQUEST", {
                  param: field,
                  details: [{ code: "UNKNOWN_FIELD", param: field, message: `${field} is not a field of this request.` }],
                }),
              };
            }
          }
        }
        let orderId: string | null = null;
        let customerId: string | null = null;
        if (body["type"] === "order") {
          const order = this.orders.get(body["order_id"]);
          if (!order || order.merchant !== merchant) return { response: apiError(404, "RESOURCE_NOT_FOUND", { param: "order_id" }) };
          orderId = order.order_id;
          customerId = typeof order.body["customer_id"] === "string" ? order.body["customer_id"] : null;
          const open = this.openSessionsFor(orderId);
          const current = open[0];
          if (current) {
            if (body["replace_checkout_session_id"] === current.checkout_session_id) {
              current.status = "invalidated";
            } else {
              return {
                response: apiError(409, "ALREADY_EXISTS", {
                  param: "order_id",
                  details: [
                    {
                      code: "ALREADY_EXISTS",
                      resource_type: "checkout_session",
                      current_resource: { resource_type: "checkout_session", resource_id: current.checkout_session_id },
                    },
                  ],
                }),
              };
            }
          }
        } else {
          orderId = this.id("ord");
          customerId = typeof body["customer_id"] === "string" ? body["customer_id"] : null;
          this.orders.set(orderId, { order_id: orderId, merchant, body: customerId ? { customer_id: customerId } : {} });
        }
        const session = this.seedSession({
          order_id: orderId,
          customer_id: customerId,
          type: String(body["type"]),
          surface: body["surface"] ?? "hosted",
          page_origin: body["page_origin"] ?? null,
          merchant,
          creator: credential,
          request: body,
        });
        // As the API: ACH debit asked for on an amount with no goods or services classification is left out, with a warning.
        const productType = body["quick_pay_item"]?.["product_type"];
        const achAsked = body["payments"]?.["enabled_payment_options"]?.includes?.("ach_debit") === true;
        const unclassified = body["type"] === "quick_pay"
          ? productType === undefined || productType === "fee"
          : body["type"] === "order" && this.achUnresolvedForOrders;
        const warnings = achAsked && unclassified
          ? [{ code: "ach_transaction_purpose_unresolved", severity: "warning", message: "ACH debit is unavailable because the order has no transaction purpose. Classify the order items to offer ACH debit." }]
          : undefined;
        return { response: this.sessionResponse(session, true, false, warnings), record: { status: 201, sessionId: session.checkout_session_id } };
      },
      (record) => {
        const session = this.sessions.get(record.sessionId!)!;
        return this.sessionResponse(session, record.creator === credential, true);
      },
    );
  }

  private mint(call: RecordedCall, sessionId: string): Response {
    const session = this.sessions.get(sessionId);
    if (!session || session.merchant !== this.merchantOf(call)) return apiError(404, "RESOURCE_NOT_FOUND");
    if (session.surface !== "embedded") {
      return apiError(400, "INVALID_REQUEST", { param: "checkout_session_id", details: [{ code: "NOT_ALLOWED", param: "checkout_session_id" }] });
    }
    const secret = call.body?.mount_secret;
    if (typeof secret !== "string") return apiError(400, "INVALID_REQUEST", { param: "mount_secret", details: [{ code: "REQUIRED" }] });
    if (secret !== session.mount_secret) {
      return apiError(400, "INVALID_REQUEST", { param: "mount_secret", details: [{ code: "INVALID_VALUE", param: "mount_secret" }] });
    }
    const pageUrl = call.body?.page_url;
    if (pageUrl !== undefined && (new URL(pageUrl).origin !== session.page_origin || pageUrl.includes("?") || pageUrl.includes("#"))) {
      return apiError(400, "INVALID_REQUEST", { param: "page_url", details: [{ code: "INVALID_VALUE", param: "page_url" }] });
    }
    if (session.status !== "open") {
      return apiError(409, "ACTION_NOT_ALLOWED", {
        details: [{ code: "ACTION_NOT_ALLOWED", reason: "terminal_status", current_status: session.status }],
      });
    }
    const data: Record<string, unknown> = {
      checkout_session: this.view(session),
      mount_token: `ckmt_v1.${this.id("tok")}`,
      mount_token_expires_at: "2026-12-11T18:02:00Z",
      mount_url: `https://checkout.flint.test/checkout/mount/ckmp_v1.${session.checkout_session_id}`,
    };
    if (this.frameEnabled) data["frame_url"] = `https://checkout.flint.test/checkout/frame/ckmp_v1.${session.checkout_session_id}`;
    return jsonResponse(201, { data, request_id: "req_fake" });
  }
}
