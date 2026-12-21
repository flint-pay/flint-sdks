import { createFlint, type CheckoutHandlerOptions, type CheckoutResolution } from "../../src/server/index.js";
import { apiError, FakeFlint } from "../fake-flint.js";
import { assert, captured, equal, resetRuntime, setEnv, test, throws } from "../harness.js";

const PAGE = "https://shop.example";
const ROUTE = "https://shop.example/api/checkout";
const CHECKOUT_ID = "h3Zk9QpL2mW8xR4tV6yB1c";

interface Setup {
  fake: FakeFlint;
  handler: (request: Request) => Promise<Response>;
  resolveCalls: unknown[];
}

function setup(
  resolution: CheckoutResolution | ((body: unknown) => CheckoutResolution | Response) = {
    quickPay: { name: "Gift", amountMoney: { amount: 2500, currency: "USD" } },
  },
  options: Partial<CheckoutHandlerOptions> & { token?: string | (() => string) } = {},
): Setup {
  resetRuntime();
  const fake = new FakeFlint();
  const resolveCalls: unknown[] = [];
  const { token, ...handlerOptions } = options;
  const flint = token
    ? createFlint({ token, baseUrl: fake.baseUrl, fetch: fake.fetch })
    : createFlint({ apiKey: "flint_test_key", baseUrl: fake.baseUrl, fetch: fake.fetch });
  const handler = flint.checkoutSessions.handler({
    pageOrigins: [PAGE],
    resolve: (_request, body) => {
      resolveCalls.push(body);
      return typeof resolution === "function" ? resolution(body) : resolution;
    },
    ...handlerOptions,
  });
  return { fake, handler, resolveCalls };
}

function post(payload: unknown, init: { origin?: string | null; headers?: Record<string, string> } = {}): Request {
  const headers: Record<string, string> = { "content-type": "application/json", ...init.headers };
  if (init.origin !== null) headers["origin"] = init.origin ?? PAGE;
  return new Request(ROUTE, { method: "POST", headers, body: typeof payload === "string" ? payload : JSON.stringify(payload) });
}

function openPayload(extra: Record<string, unknown> = {}): Record<string, unknown> {
  return { contract: 1, action: "open", checkout_id: CHECKOUT_ID, page_url: `${PAGE}/cart?id=5#top`, body: { cartId: "c_1" }, ...extra };
}

async function answer(response: Response): Promise<any> {
  return JSON.parse(await response.text());
}

async function expectedKey(checkoutId: string): Promise<string> {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(checkoutId)));
  let binary = "";
  for (const byte of digest) binary += String.fromCharCode(byte);
  return `flint-js/v1/${btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")}`;
}

test("open creates an embedded session on the page's origin and mints a mount token", async () => {
  const { fake, handler, resolveCalls } = setup();
  const response = await handler(post(openPayload()));
  equal(response.status, 200);
  const body = await answer(response);
  const session = [...fake.sessions.values()][0]!;
  equal(body, {
    status: "open",
    checkout_session_id: session.checkout_session_id,
    mount_secret: session.mount_secret,
    mount: {
      token: body.mount.token,
      expires_at: "2026-12-11T18:02:00Z",
      mount_url: `https://checkout.flint.test/checkout/mount/ckmp_v1.${session.checkout_session_id}`,
      frame_url: `https://checkout.flint.test/checkout/frame/ckmp_v1.${session.checkout_session_id}`,
    },
  });
  assert(String(body.mount.token).startsWith("ckmt_v1."));
  equal(resolveCalls, [{ cartId: "c_1" }]);
  const [create] = fake.callsTo("POST", /^\/v1\/checkout-sessions$/);
  equal(create!.body, {
    type: "quick_pay",
    quick_pay_item: { name: "Gift", amount_money: { amount: 2500, currency: "USD" } },
    surface: "embedded",
    page_origin: PAGE,
  });
  equal(create!.headers["idempotency-key"], await expectedKey(CHECKOUT_ID));
  assert(!create!.headers["idempotency-key"]!.includes(CHECKOUT_ID), "the tab's secret is never the key");
  equal(create!.headers["flint-version"], "2026-09-07");
  equal(create!.headers["authorization"], "Bearer flint_test_key");
  const [mint] = fake.callsTo("POST", /mount-tokens$/);
  equal(mint!.body, { mount_secret: session.mount_secret, page_url: `${PAGE}/cart` });
  equal(mint!.headers["idempotency-key"], undefined, "the mint sends no key");
  equal(response.headers.get("access-control-allow-origin"), PAGE);
  equal(response.headers.get("cache-control"), "no-store");
});

test("quickPay's productType goes to Flint as quick_pay_item.product_type, so the checkout can offer ACH debit", async () => {
  for (const productType of ["physical", "digital", "service", "fee"] as const) {
    const { fake, handler } = setup({ quickPay: { name: "Lesson", amountMoney: { amount: 6000, currency: "USD" }, productType } });
    equal((await handler(post(openPayload()))).status, 200, productType);
    equal(fake.callsTo("POST", /^\/v1\/checkout-sessions$/)[0]!.body["quick_pay_item"], {
      name: "Lesson",
      amount_money: { amount: 6000, currency: "USD" },
      product_type: productType,
    });
  }
});

test("a quickPay productType Flint doesn't know is refused before any call", async () => {
  for (const productType of ["goods", "", 3, null]) {
    const { fake, handler } = setup({ quickPay: { name: "Lesson", amountMoney: { amount: 6000, currency: "USD" }, productType } } as unknown as CheckoutResolution);
    const response = await handler(post(openPayload()));
    equal(response.status, 500, String(productType));
    equal(fake.calls.length, 0);
    assert(captured().errors.some((message) => message.includes("productType")), "the log names productType");
  }
});

test("Flint leaving ACH debit out of a session is said once, naming productType", async () => {
  const { handler } = setup({
    quickPay: { name: "Lesson", amountMoney: { amount: 6000, currency: "USD" } },
    session: { payments: { enabled_payment_options: ["card", "ach_debit"] } },
  });
  equal((await handler(post(openPayload()))).status, 200);
  await handler(post(openPayload({ checkout_id: "j4Zk9QpL2mW8xR4tV6yB1d" })));
  const warnings = captured().warnings.filter((message) => message.includes("ach_transaction_purpose_unresolved"));
  equal(warnings.length, 1, "it warns once");
  assert(warnings[0]!.includes("productType"));
});

test("an order session Flint leaves ACH debit out of is said without the quickPay advice", async () => {
  const { fake, handler } = setup({ order: "ord_1", session: { payments: { enabled_payment_options: ["card", "ach_debit"] } } });
  fake.orders.set("ord_1", { order_id: "ord_1", merchant: "mer_self", body: {} });
  fake.achUnresolvedForOrders = true;
  equal((await handler(post(openPayload()))).status, 200);
  const warnings = captured().warnings.filter((message) => message.includes("ach_transaction_purpose_unresolved"));
  equal(warnings.length, 1);
  assert(!warnings[0]!.includes("quickPay"), "no quickPay advice for an order");
});

test("a classified quickPay with ACH debit asked for opens without a warning", async () => {
  const { handler } = setup({
    quickPay: { name: "Lesson", amountMoney: { amount: 6000, currency: "USD" }, productType: "service" },
    session: { payments: { enabled_payment_options: ["card", "ach_debit"] } },
  });
  equal((await handler(post(openPayload()))).status, 200);
  equal(captured().warnings.filter((message) => message.includes("ach_transaction_purpose_unresolved")), []);
});

test("open leaves frame_url out while Flint sends none", async () => {
  const { fake, handler } = setup();
  fake.frameEnabled = false;
  const body = await answer(await handler(post(openPayload())));
  equal(body.mount.frame_url, undefined);
});

test("mount answers open without the mount secret", async () => {
  const { fake, handler } = setup();
  const first = await answer(await handler(post(openPayload())));
  const response = await handler(
    post({ contract: 1, action: "mount", checkout_session_id: first.checkout_session_id, mount_secret: first.mount_secret, page_url: `${PAGE}/cart` }),
  );
  const body = await answer(response);
  equal(response.status, 200);
  equal(body.status, "open");
  equal(body.mount_secret, undefined);
  assert(body.mount.token !== first.mount.token, "each mount is a new token");
  equal(fake.callsTo("POST", /^\/v1\/checkout-sessions$/).length, 1, "mount creates nothing");
});

test("mount waits out Flint's OPERATION_IN_PROGRESS while the order's balance settles", async () => {
  const { fake, handler } = setup();
  const first = await answer(await handler(post(openPayload())));
  const mount = { contract: 1, action: "mount", checkout_session_id: first.checkout_session_id, mount_secret: first.mount_secret };
  const busy = () => apiError(409, "OPERATION_IN_PROGRESS", { headers: { "retry-after": "0.01" } });
  // Back from Affirm, the first mints meet the order still settling; a later one answers.
  fake.override("POST", /\/mount-tokens$/, busy, 2);
  const settled = await handler(post(mount));
  equal(settled.status, 200);
  equal((await answer(settled)).status, "open");
  equal(fake.callsTo("POST", /\/mount-tokens$/).length, 4, "the open's mint, two busy answers, then the one that answered");
  // Busy for longer than the retries: the page hears a retryable failure.
  fake.override("POST", /\/mount-tokens$/, busy, 4);
  const stillBusy = await handler(post(mount));
  equal(stillBusy.status, 500);
  equal((await answer(stillBusy)).error.retryable, true);
  equal(fake.callsTo("POST", /\/mount-tokens$/).length, 8, "one try and three retries");
});

test("a mint whose session has an outcome answers complete", async () => {
  const { fake, handler } = setup();
  const first = await answer(await handler(post(openPayload())));
  fake.sessions.get(first.checkout_session_id)!.completion_outcome = "processing";
  const body = await answer(
    await handler(post({ contract: 1, action: "mount", checkout_session_id: first.checkout_session_id, mount_secret: first.mount_secret })),
  );
  equal(body, {
    status: "complete",
    checkout_session_id: first.checkout_session_id,
    order_id: fake.sessions.get(first.checkout_session_id)!.order_id,
    outcome: "processing",
  });
});

test("a terminal session reads back as complete or ended", async () => {
  const { fake, handler } = setup();
  const first = await answer(await handler(post(openPayload())));
  const session = fake.sessions.get(first.checkout_session_id)!;
  const mount = { contract: 1, action: "mount", checkout_session_id: first.checkout_session_id, mount_secret: first.mount_secret };
  session.status = "paid";
  session.completion_outcome = "paid";
  equal(await answer(await handler(post(mount))), {
    status: "complete",
    checkout_session_id: session.checkout_session_id,
    order_id: session.order_id,
    outcome: "paid",
  });
  session.status = "expired";
  session.completion_outcome = null;
  equal(await answer(await handler(post(mount))), { status: "ended", checkout_session_id: session.checkout_session_id, reason: "expired" });
  equal(fake.callsTo("GET", /^\/v1\/checkout-sessions\//).length, 2, "each terminal mint reads the session");
});

test("mount answers one 404 for a missing session, a hosted session and a wrong secret", async () => {
  const { fake, handler } = setup();
  const first = await answer(await handler(post(openPayload())));
  const hosted = fake.seedSession({ order_id: null, surface: "hosted" });
  const answers = await Promise.all(
    [
      { checkout_session_id: "cs_missing", mount_secret: first.mount_secret },
      { checkout_session_id: hosted.checkout_session_id, mount_secret: hosted.mount_secret },
      { checkout_session_id: first.checkout_session_id, mount_secret: "ckms_v1.wrong" },
      { checkout_session_id: "../orders", mount_secret: first.mount_secret },
    ].map(async (fields) => {
      const response = await handler(post({ contract: 1, action: "mount", ...fields }));
      return { status: response.status, body: await response.text() };
    }),
  );
  for (const item of answers) equal(item, answers[0]);
  equal(answers[0]!.status, 404);
  equal(JSON.parse(answers[0]!.body).error.code, "checkout_unavailable");
});

test("a mount from another listed origin than the session's answers 404", async () => {
  const { handler } = setup(undefined, { pageOrigins: [PAGE, "https://other.example"] });
  const first = await answer(await handler(post(openPayload())));
  const response = await handler(
    post(
      { contract: 1, action: "mount", checkout_session_id: first.checkout_session_id, mount_secret: first.mount_secret, page_url: "https://other.example/x" },
      { origin: "https://other.example" },
    ),
  );
  equal(response.status, 404);
});

test("the preflight answers listed origins with the CORS headers the page needs", async () => {
  const { handler } = setup();
  const response = await handler(
    new Request(ROUTE, {
      method: "OPTIONS",
      headers: { origin: PAGE, "access-control-request-method": "POST", "access-control-request-headers": "Content-Type, Authorization" },
    }),
  );
  equal(response.status, 204);
  equal(response.headers.get("access-control-allow-origin"), PAGE);
  equal(response.headers.get("access-control-allow-methods"), "POST");
  equal(response.headers.get("access-control-allow-headers"), "content-type, authorization");
  equal(response.headers.get("access-control-expose-headers"), "Retry-After");
  assert(/origin/i.test(response.headers.get("vary") ?? ""));
  equal(response.headers.get("access-control-allow-credentials"), null);
});

test("an unlisted, missing or null origin is refused without CORS headers", async () => {
  const { fake, handler } = setup();
  for (const origin of ["https://evil.example", null, "null", "https://shop.example.evil.example"]) {
    const response = await handler(post(openPayload(), { origin }));
    equal(response.status, 403, String(origin));
    equal((await answer(response)).error, { code: "origin_not_allowed", message: "This page's origin is not allowed.", retryable: false });
    equal(response.headers.get("access-control-allow-origin"), null);
  }
  const preflight = await handler(new Request(ROUTE, { method: "OPTIONS", headers: { origin: "https://evil.example" } }));
  equal(preflight.status, 403);
  equal(preflight.headers.get("access-control-allow-origin"), null);
  equal(fake.calls.length, 0);
});

test("patterns and functions admit origins; credentials apply to exact strings only", async () => {
  const preflight = (handler: Setup["handler"], origin: string) =>
    handler(new Request(ROUTE, { method: "OPTIONS", headers: { origin, "access-control-request-method": "POST" } }));
  const exact = setup(undefined, { pageOrigins: [PAGE, /^https:\/\/[a-z0-9-]+\.preview\.example$/], credentials: true });
  equal((await preflight(exact.handler, PAGE)).headers.get("access-control-allow-credentials"), "true");
  const pattern = await preflight(exact.handler, "https://pr-12.preview.example");
  equal(pattern.status, 204);
  equal(pattern.headers.get("access-control-allow-origin"), "https://pr-12.preview.example");
  equal(pattern.headers.get("access-control-allow-credentials"), null);
  equal((await preflight(exact.handler, "https://pr-12.preview.example.evil.test")).status, 403);
  const fn = setup(undefined, { pageOrigins: (origin) => origin.endsWith(".shop.example"), credentials: true });
  const fnAnswer = await preflight(fn.handler, "https://eu.shop.example");
  equal(fnAnswer.status, 204);
  equal(fnAnswer.headers.get("access-control-allow-credentials"), null);
  const global = setup(undefined, { pageOrigins: [/^https:\/\/g\.example$/g] });
  equal((await preflight(global.handler, "https://g.example")).status, 204);
  equal((await preflight(global.handler, "https://g.example")).status, 204, "a global RegExp keeps matching");
});

test("pageOrigins entries must be origins", () => {
  resetRuntime();
  const flint = createFlint({ apiKey: "flint_test_key" });
  throws(() => flint.checkoutSessions.handler({ pageOrigins: ["https://shop.example/"], resolve: () => ({ order: "ord_1" }) }), /not an origin/);
  throws(() => flint.checkoutSessions.handler({ pageOrigins: ["shop.example"], resolve: () => ({ order: "ord_1" }) }), /not an origin/);
  throws(() => flint.checkoutSessions.handler({ pageOrigins: [PAGE] } as never), /resolve/);
});

test("a cross-site 429 keeps Retry-After where the page can read it", async () => {
  const { fake, handler } = setup(undefined, { pageOrigins: ["https://page.example"] });
  fake.override("POST", /^\/v1\/checkout-sessions$/, () =>
    apiError(429, "RATE_LIMIT_EXCEEDED", { headers: { "retry-after": "7", "flint-rate-limited-reason": "buyer_ip" } }),
  );
  const response = await handler(post(openPayload({ page_url: "https://page.example/cart" }), { origin: "https://page.example" }));
  equal(response.status, 429);
  equal(response.headers.get("retry-after"), "7");
  equal(response.headers.get("access-control-allow-origin"), "https://page.example");
  equal(response.headers.get("access-control-expose-headers"), "Retry-After");
  equal((await answer(response)).error.code, "rate_limited");
  equal((await answer(await handler(post(openPayload({ page_url: "https://page.example/cart" }), { origin: "https://page.example" })))).status, "open");
});

test("the catalog path creates one order and one session across a retry", async () => {
  const items = { items: [{ variantId: "var_1", quantity: 2 }], buyer: { customerId: "cus_1", reference: "user-42" }, metadata: { cart: "c_1" } };
  const { fake, handler } = setup(items, { buyerIp: () => "203.0.113.9" });
  const first = await answer(await handler(post(openPayload())));
  const second = await answer(
    await handler(post(openPayload({ checkout_session_id: first.checkout_session_id, mount_secret: first.mount_secret }))),
  );
  equal(first.checkout_session_id, second.checkout_session_id);
  equal(second.mount_secret, first.mount_secret);
  equal(fake.orders.size, 1);
  equal(fake.sessions.size, 1);
  const orderCalls = fake.callsTo("POST", /^\/v1\/orders$/);
  equal(orderCalls[0]!.body, {
    line_items: [{ type: "variant", variant_id: "var_1", quantity: 2 }],
    customer_id: "cus_1",
    metadata: { cart: "c_1" },
    client_reference: "user-42",
  });
  const key = await expectedKey(CHECKOUT_ID);
  for (const call of [...orderCalls, ...fake.callsTo("POST", /^\/v1\/checkout-sessions$/)]) {
    equal(call.headers["idempotency-key"], key);
    equal(call.headers["flint-buyer-ip-address"], "203.0.113.9");
  }
  equal(fake.callsTo("POST", /mount-tokens$/)[0]!.headers["flint-buyer-ip-address"], "203.0.113.9");
  const session = [...fake.sessions.values()][0]!;
  equal(session.request["order_id"], [...fake.orders.keys()][0]);
  equal(session.request["client_reference"], "user-42");
  equal("customer_id" in session.request, false, "the order carries the customer");
  equal(session.customer_id, "cus_1");
});

test("a customer goes where each source's create takes it, never as a field the request refuses", async () => {
  const buyer = { customerId: "cus_1", reference: "user-1" };
  const shapes: Array<{ name: string; plan: (fake: FakeFlint) => CheckoutResolution; sessionCustomer: boolean }> = [
    { name: "items", plan: () => ({ items: [{ variantId: "var_1", quantity: 1 }], buyer }), sessionCustomer: false },
    { name: "order", plan: (fake) => ({ order: fake.seedOrder("mer_self", "cus_1"), buyer }), sessionCustomer: false },
    { name: "subscriptionPlan", plan: () => ({ subscriptionPlan: "plan_1", buyer }), sessionCustomer: true },
    { name: "quickPay", plan: () => ({ quickPay: { name: "Gift", amountMoney: { amount: 500, currency: "USD" } }, buyer }), sessionCustomer: true },
  ];
  for (const shape of shapes) {
    let plan: CheckoutResolution | undefined;
    const { fake, handler } = setup(() => plan!);
    plan = shape.plan(fake);
    const response = await handler(post(openPayload()));
    equal(response.status, 200, `${shape.name}: ${JSON.stringify(captured().errors)}`);
    const body = await answer(response);
    equal(body.status, "open", shape.name);
    const [create] = fake.callsTo("POST", /^\/v1\/checkout-sessions$/);
    equal("customer_id" in create!.body, shape.sessionCustomer, `${shape.name} sends customer_id on the session`);
    if (shape.sessionCustomer) equal(create!.body.customer_id, "cus_1", shape.name);
    equal(create!.body.client_reference, "user-1", shape.name);
    equal(fake.sessions.get(body.checkout_session_id)!.customer_id, "cus_1", `${shape.name} acts for the buyer`);
  }
});

test("an order that isn't the named buyer's is checkout_unavailable before anything is created or replaced", async () => {
  for (const owner of [undefined, "cus_other"]) {
    let orderId = "";
    const { fake, handler } = setup(() => ({ order: orderId, buyer: { customerId: "cus_1" } }));
    orderId = fake.seedOrder("mer_self", owner);
    // The real buyer's open checkout on that order.
    const victim = fake.seedSession({ order_id: orderId, customer_id: owner ?? null });
    const response = await handler(post(openPayload()));
    equal(response.status, 404, String(owner));
    equal((await answer(response)).error, { code: "checkout_unavailable", message: "This checkout cannot be opened.", retryable: false });
    equal(fake.callsTo("POST", /.*/).length, 0, "nothing is created, replaced or minted");
    equal(victim.status, "open", "the real buyer's checkout is untouched");
    const logged = captured().errors.join("\n");
    assert(logged.includes(`order ${orderId}`) && logged.includes(owner ? `customer ${owner}` : "no customer"), logged);
    assert(logged.includes("set customer_id when you create the order"), logged);
  }
});

test("an order ID Flint doesn't know is checkout_unavailable for a named buyer", async () => {
  const { fake, handler } = setup({ order: "ord_missing", buyer: { customerId: "cus_1" } });
  const response = await handler(post(openPayload()));
  equal(response.status, 404);
  equal((await answer(response)).error.code, "checkout_unavailable");
  equal(fake.callsTo("POST", /.*/).length, 0);
});

test("the buyer's own order is read once, then opened", async () => {
  let orderId = "";
  const { fake, handler } = setup(() => ({ order: orderId, buyer: { customerId: "cus_1" } }));
  orderId = fake.seedOrder("mer_self", "cus_1");
  equal((await answer(await handler(post(openPayload())))).status, "open");
  equal(fake.callsTo("GET", /^\/v1\/orders\//).length, 1);
});

test("a tab's own session that a race moved to another customer's order is not mounted", async () => {
  let orderId = "";
  const { fake, handler } = setup(() => ({ order: orderId, buyer: { customerId: "cus_1" } }));
  orderId = fake.seedOrder("mer_self", "cus_1");
  // The order read says cus_1; the session Flint mints for says otherwise (the backstop).
  const owned = fake.seedSession({ order_id: orderId, customer_id: "cus_other" });
  const response = await handler(post(openPayload({ checkout_session_id: owned.checkout_session_id, mount_secret: owned.mount_secret })));
  equal(response.status, 500);
  equal((await answer(response)).mount, undefined);
});

test("a create Flint refuses with 400 logs the call, the status, the field and the request ID", async () => {
  const { fake, handler } = setup();
  fake.override("POST", /^\/v1\/checkout-sessions$/, () =>
    apiError(400, "INVALID_REQUEST", { param: "customer_id", details: [{ code: "UNKNOWN_FIELD", param: "customer_id" }] }),
  );
  const response = await handler(post(openPayload()));
  equal(response.status, 500);
  equal((await answer(response)).error, {
    code: "internal_error",
    message: "The checkout route failed; its server log has the cause.",
    retryable: true,
  });
  const [logged] = captured().errors;
  assert(
    logged?.includes("creating the quick_pay checkout session (POST /v1/checkout-sessions)") &&
      logged.includes("400 INVALID_REQUEST at customer_id") &&
      logged.includes("req_fake"),
    String(logged),
  );
});

test("a firewall block logs the cause and the response identifier", async () => {
  const cases = [
    { error: { code: "FORBIDDEN", details: [{ reason: "request_blocked" }] }, header: "x-request-id", label: "request" },
    { error: { code: "request_blocked" }, header: "x-trace-id", label: "trace" },
  ];
  for (const { error, header, label } of cases) {
    const { fake, handler } = setup();
    fake.override("POST", /^\/v1\/checkout-sessions$/, () =>
      Response.json({ error }, { status: 403, headers: { [header]: "waf_123" } }),
    );
    const response = await handler(post(openPayload()));
    equal(response.status, 500);
    equal((await answer(response)).error.code, "internal_error");
    equal(captured().errors.at(-1),
      `@flintpay/js/server: Flint's firewall blocked creating the quick_pay checkout session (POST /v1/checkout-sessions) with 403 request_blocked (${label} waf_123). The route answered 500 internal_error.`);
  }
});

test("a changed cart under the same checkout ID answers checkout_changed", async () => {
  let quantity = 1;
  const { fake, handler } = setup(() => ({ items: [{ variantId: "var_1", quantity }] }));
  await handler(post(openPayload()));
  quantity = 3;
  const response = await handler(post(openPayload()));
  equal(response.status, 409);
  equal((await answer(response)).error, { code: "checkout_changed", message: "The cart changed; open again.", retryable: true });
  equal(fake.orders.size, 1);
});

test("a create replayed to another credential, without its mount secret, answers checkout_changed", async () => {
  let n = 0;
  const { handler } = setup(undefined, { token: () => `fpat_token_${++n}`, resolve: () => ({ quickPay: { name: "Gift", amountMoney: { amount: 100, currency: "USD" } }, merchantId: "mer_platform1" }) });
  equal((await answer(await handler(post(openPayload())))).status, "open");
  const response = await handler(post(openPayload()));
  equal(response.status, 409);
  equal((await answer(response)).error.code, "checkout_changed");
});

test("an existing order whose open session this tab owns is mounted, not replaced", async () => {
  const { fake, handler } = setup(() => ({ order: orderId }));
  const orderId = fake.seedOrder();
  const owned = fake.seedSession({ order_id: orderId });
  const body = await answer(
    await handler(post(openPayload({ checkout_session_id: owned.checkout_session_id, mount_secret: owned.mount_secret }))),
  );
  equal(body.status, "open");
  equal(body.checkout_session_id, owned.checkout_session_id);
  equal(body.mount_secret, owned.mount_secret);
  equal(fake.openSessionsFor(orderId).length, 1);
  equal(fake.callsTo("POST", /^\/v1\/checkout-sessions$/).length, 1, "no replace");
});

test("an existing order whose session the tab does not own is replaced", async () => {
  const { fake, handler } = setup(() => ({ order: orderId }));
  const orderId = fake.seedOrder();
  const other = fake.seedSession({ order_id: orderId });
  const body = await answer(await handler(post(openPayload({ checkout_session_id: other.checkout_session_id, mount_secret: "ckms_v1.guess" }))));
  equal(body.status, "open");
  assert(body.checkout_session_id !== other.checkout_session_id);
  equal(other.status, "invalidated");
  const creates = fake.callsTo("POST", /^\/v1\/checkout-sessions$/);
  equal(creates.length, 2);
  equal(creates[1]!.body.replace_checkout_session_id, other.checkout_session_id);
  equal(creates[1]!.headers["idempotency-key"], `${await expectedKey(CHECKOUT_ID)}/replace/${other.checkout_session_id}`);
  equal(fake.openSessionsFor(orderId).map((s) => s.checkout_session_id), [body.checkout_session_id]);
});

test("a press repeated after a lost answer ends with one open session", async () => {
  const { fake, handler } = setup(() => ({ order: orderId }));
  const orderId = fake.seedOrder();
  fake.seedSession({ order_id: orderId });
  await handler(post(openPayload()));
  const retried = await answer(await handler(post(openPayload())));
  equal(retried.status, "open");
  const open = fake.openSessionsFor(orderId);
  equal(open.length, 1);
  equal(open[0]!.checkout_session_id, retried.checkout_session_id);
});

test("a payment running on the order's session answers payment_in_progress", async () => {
  const { fake, handler } = setup(() => ({ order: orderId }));
  const orderId = fake.seedOrder();
  fake.seedSession({ order_id: orderId });
  fake.override("POST", /^\/v1\/checkout-sessions$/, () => apiError(409, "PAYMENT_IN_PROGRESS"), 1);
  const response = await handler(post(openPayload()));
  equal(response.status, 409);
  equal((await answer(response)).error.code, "payment_in_progress");
});

test("session cannot override the fields the kit sets", async () => {
  const reserved = [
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
    "subscription_plan_id",
    "subscription_terms",
    "quick_pay_item",
    "expires_in_seconds",
    "platform_fee",
    "platform_fee_rule",
  ];
  for (const field of reserved) {
    const { fake, handler } = setup({ order: "ord_1", session: { [field]: "x" } });
    const response = await handler(post(openPayload()));
    equal(response.status, 500, field);
    equal((await answer(response)).error.code, "internal_error");
    equal(fake.calls.length, 0, `${field} reached Flint`);
    assert(captured().errors.some((message) => message.includes(field)), `the log names ${field}`);
  }
});

test("resolve's fields map to the API's names, and session passes other fields through", async () => {
  const { fake, handler } = setup({
    subscriptionPlan: "plan_1",
    subscriptionTerms: { billing_interval: "month" },
    buyer: { customerId: "cus_1", email: "ana@example.com", reference: "user-1" },
    metadata: { source: "web" },
    successUrl: `${PAGE}/thanks`,
    paymentReturnUrl: `${PAGE}/return`,
    expiresInSeconds: 1800,
    session: { theme: { accent_color: "#112233" } },
  });
  await handler(post(openPayload()));
  equal(fake.callsTo("POST", /^\/v1\/checkout-sessions$/)[0]!.body, {
    theme: { accent_color: "#112233" },
    type: "subscription_plan",
    subscription_plan_id: "plan_1",
    subscription_terms: { billing_interval: "month" },
    surface: "embedded",
    page_origin: PAGE,
    customer_id: "cus_1",
    prefill: { email: "ana@example.com" },
    client_reference: "user-1",
    metadata: { source: "web" },
    redirects: { success_url: `${PAGE}/thanks` },
    payment_return_url: `${PAGE}/return`,
    expires_in_seconds: 1800,
  });
});

test("resolve must return exactly one purchase", async () => {
  for (const bad of [{}, { order: "ord_1", items: [{ variantId: "v", quantity: 1 }] }, { items: [] }, { items: [{ variantId: "v", quantity: 0 }] }]) {
    const { fake, handler } = setup(bad as CheckoutResolution);
    const response = await handler(post(openPayload()));
    equal(response.status, 500);
    equal(fake.calls.length, 0);
  }
});

test("resolve refuses a buyer with flint.error or a Response", async () => {
  resetRuntime();
  const fake = new FakeFlint();
  const flint = createFlint({ apiKey: "flint_test_key", baseUrl: fake.baseUrl, fetch: fake.fetch });
  const thrown = flint.checkoutSessions.handler({
    pageOrigins: [PAGE],
    resolve: () => {
      throw flint.error(401, "unauthorized", "Sign in first.");
    },
  });
  const refused = await thrown(post(openPayload()));
  equal(refused.status, 401);
  equal(await answer(refused), { error: { code: "unauthorized", message: "Sign in first.", retryable: false } });
  equal(refused.headers.get("access-control-allow-origin"), PAGE);
  const returned = flint.checkoutSessions.handler({
    pageOrigins: [PAGE],
    resolve: () => new Response("nope", { status: 418, headers: { "x-own": "1" } }),
  });
  const own = await returned(post(openPayload()));
  equal(own.status, 418);
  equal(await own.text(), "nope");
  equal(own.headers.get("x-own"), "1");
  equal(own.headers.get("access-control-allow-origin"), PAGE);
  equal(fake.calls.length, 0);
});

test("a resolve that throws anything else answers internal_error and logs it", async () => {
  const { handler } = setup(() => {
    throw new Error("database down");
  });
  const response = await handler(post(openPayload()));
  equal(response.status, 500);
  equal((await answer(response)).error, { code: "internal_error", message: "The checkout route failed; its server log has the cause.", retryable: true });
  equal(captured().errors.length, 1);
});

test("Flint's failures map to the route's codes", async () => {
  const cases: Array<[Response | "network", number, string]> = [
    [apiError(503, "SERVICE_UNAVAILABLE"), 503, "flint_unavailable"],
    [apiError(500, "INTERNAL_ERROR"), 503, "flint_unavailable"],
    ["network", 503, "flint_unavailable"],
    [apiError(409, "MERCHANT_NOT_READY", { details: [{ reason: "charges_disabled" }] }), 409, "merchant_not_ready"],
    [apiError(400, "INVALID_REQUEST", { param: "quick_pay_item.name" }), 500, "internal_error"],
  ];
  for (const [flintAnswer, status, code] of cases) {
    const { fake, handler } = setup();
    fake.override("POST", /^\/v1\/checkout-sessions$/, () => {
      if (flintAnswer === "network") throw new TypeError("fetch failed");
      return flintAnswer;
    });
    const response = await handler(post(openPayload()));
    equal(response.status, status, code);
    equal((await answer(response)).error.code, code);
  }
});

test("a POST without the checkout contract points to the embedded checkout guide", async () => {
  const { fake, handler } = setup();
  const response = await handler(post({}));
  equal(response.status, 400);
  const { error } = await answer(response);
  equal(error.code, "invalid_request");
  equal(error.message,
    "This checkout route expects requests from openCheckout in @flintpay/js (contract 1). " +
    "See https://developers.withflintpay.com/docs/guides/embedded-checkout.");
  equal(fake.calls.length, 0);
});

test("malformed route requests answer invalid_request", async () => {
  const { fake, handler } = setup();
  const bad: Array<[unknown, Record<string, string>?]> = [
    [openPayload({ checkout_id: "short" })],
    [openPayload({ checkout_id: "a".repeat(65) })],
    [openPayload({ checkout_id: "has spaces in it at all!!" })],
    [openPayload({ contract: 2 })],
    [openPayload({ action: "close" })],
    [openPayload({ page_url: "https://evil.example/cart" })],
    [openPayload({ page_url: 7 })],
    [openPayload({ mount_secret: 5 })],
    ["{not json"],
    [openPayload(), { "content-type": "text/plain" }],
    [{ contract: 1, action: "mount", checkout_session_id: "cs_1" }],
    [JSON.stringify({ ...openPayload(), body: "x".repeat(70_000) })],
  ];
  for (const [payload, headers] of bad) {
    const response = await handler(post(payload, { headers }));
    equal(response.status, 400, JSON.stringify(payload).slice(0, 60));
    equal((await answer(response)).error.code, "invalid_request");
  }
  const get = await handler(new Request(ROUTE, { method: "GET", headers: { origin: PAGE } }));
  equal(get.status, 405);
  equal(get.headers.get("allow"), "POST, OPTIONS");
  equal(fake.calls.length, 0);
});

test("a cf-connecting-ip header on a runtime that is not Cloudflare is ignored", async () => {
  const { fake, handler } = setup();
  await handler(post(openPayload(), { headers: { "cf-connecting-ip": "198.51.100.7", "x-forwarded-for": "198.51.100.8" } }));
  await handler(post(openPayload(), { headers: { "cf-connecting-ip": "198.51.100.7" } }));
  for (const call of fake.calls) equal(call.headers["flint-buyer-ip-address"], undefined);
  equal(captured().warnings.length, 1, "it warns once");
  assert(captured().warnings[0]!.includes("buyerIp(request)"));
});

test("platform headers are read only on their own platform", async () => {
  const run = async (prepare: (request: Request) => Request, env: Record<string, string>, headers: Record<string, string>) => {
    const { fake, handler } = setup();
    setEnv(env);
    await handler(prepare(post(openPayload(), { headers })));
    return fake.calls.map((call) => call.headers["flint-buyer-ip-address"]);
  };
  const withCf = (request: Request) => {
    Object.defineProperty(request, "cf", { value: { colo: "SJC" }, configurable: true });
    return request;
  };
  const same = (request: Request) => request;
  equal(await run(withCf, {}, { "cf-connecting-ip": "2001:db8::1" }), ["2001:db8::1", "2001:db8::1"]);
  equal(await run(same, { VERCEL: "1" }, { "x-vercel-forwarded-for": "203.0.113.4", "cf-connecting-ip": "198.51.100.1" }), [
    "203.0.113.4",
    "203.0.113.4",
  ]);
  equal(await run(same, { FLY_APP_NAME: "shop" }, { "fly-client-ip": "203.0.113.5", "x-forwarded-for": "198.51.100.2" }), [
    "203.0.113.5",
    "203.0.113.5",
  ]);
  equal(await run(same, { VERCEL: "1" }, { "x-vercel-forwarded-for": "not-an-ip" }), [undefined, undefined]);
});

test("buyerIp overrides platform detection and drops values that are not addresses", async () => {
  const { fake, handler } = setup(undefined, { buyerIp: (request) => request.headers.get("x-real-client") });
  setEnv({ VERCEL: "1" });
  await handler(post(openPayload(), { headers: { "x-real-client": "192.0.2.44", "x-vercel-forwarded-for": "203.0.113.4" } }));
  equal(fake.calls.map((call) => call.headers["flint-buyer-ip-address"]), ["192.0.2.44", "192.0.2.44"]);
  const second = setup(undefined, { buyerIp: () => "<script>" });
  await second.handler(post(openPayload()));
  equal(second.fake.calls[0]!.headers["flint-buyer-ip-address"], undefined);
  assert(captured().warnings.some((message) => message.includes("not an IP address")));
});

test("the partner path sends Flint-Merchant-Id on every call and returns merchant_id to the tab", async () => {
  const { fake, handler } = setup({ items: [{ variantId: "var_1", quantity: 1 }], merchantId: "mer_installed1" }, { token: "fpat_partner" });
  const first = await answer(await handler(post(openPayload())));
  equal(first.merchant_id, "mer_installed1");
  const session = fake.sessions.get(first.checkout_session_id)!;
  equal(session.merchant, "mer_installed1");
  const mount = { contract: 1, action: "mount", checkout_session_id: first.checkout_session_id, mount_secret: first.mount_secret, merchant_id: "mer_installed1" };
  equal((await answer(await handler(post(mount)))).status, "open");
  session.status = "expired";
  equal((await answer(await handler(post(mount)))).status, "ended");
  const kinds = fake.calls.map((call) => `${call.method} ${call.path}`);
  assert(kinds.some((kind) => kind.startsWith("GET /v1/checkout-sessions/")), "the fallback GET ran");
  for (const call of fake.calls) {
    equal(call.headers["flint-merchant-id"], "mer_installed1", `${call.method} ${call.path}`);
    equal(call.headers["authorization"], "Bearer fpat_partner");
  }
});

test("a partner mount without merchant_id answers invalid_request", async () => {
  const { fake, handler } = setup({ order: "ord_1", merchantId: "mer_installed1" }, { token: "fpat_partner" });
  const response = await handler(post({ contract: 1, action: "mount", checkout_session_id: "cs_1", mount_secret: "ckms_v1.x" }));
  equal(response.status, 400);
  equal((await answer(response)).error.code, "invalid_request");
  equal(fake.calls.length, 0);
});

test("a forged merchant_id on a partner mount reaches nothing", async () => {
  const { handler } = setup({ quickPay: { name: "Gift", amountMoney: { amount: 100, currency: "USD" } }, merchantId: "mer_installed1" }, { token: "fpat_partner" });
  const first = await answer(await handler(post(openPayload())));
  const response = await handler(
    post({ contract: 1, action: "mount", checkout_session_id: first.checkout_session_id, mount_secret: first.mount_secret, merchant_id: "mer_other" }),
  );
  equal(response.status, 404);
  equal((await answer(response)).error.code, "checkout_unavailable");
});

test("a partner resolve without merchantId is a configuration error", async () => {
  const { fake, handler } = setup({ order: "ord_1" }, { token: "fpat_partner" });
  const response = await handler(post(openPayload()));
  equal(response.status, 500);
  equal(fake.calls.length, 0);
});

test("an API key's answers carry no merchant_id and mount ignores one", async () => {
  const { fake, handler } = setup();
  const first = await answer(await handler(post(openPayload())));
  equal(first.merchant_id, undefined);
  await handler(post({ contract: 1, action: "mount", checkout_session_id: first.checkout_session_id, mount_secret: first.mount_secret, merchant_id: "mer_x" }));
  for (const call of fake.calls) equal(call.headers["flint-merchant-id"], undefined);
});
