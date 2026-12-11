import { createFlint, FlintApiError } from "../../src/server/index.js";
import { FakeFlint } from "../fake-flint.js";
import { assert, equal, resetRuntime, test, throws, throwsAsync } from "../harness.js";

function kit(token?: string) {
  resetRuntime();
  const fake = new FakeFlint();
  const flint = token
    ? createFlint({ token, baseUrl: fake.baseUrl, fetch: fake.fetch })
    : createFlint({ apiKey: "flint_test_key", baseUrl: `${fake.baseUrl}/`, fetch: fake.fetch });
  return { fake, flint };
}

test("checkoutSessions.get returns the session as the API does, with expand and merchant", async () => {
  const { fake, flint } = kit("fpat_partner");
  const session = fake.seedSession({ order_id: "ord_1", merchant: "mer_installed1" });
  const read = await flint.checkoutSessions.get(session.checkout_session_id, { merchantId: "mer_installed1", expand: ["order", "customer"] });
  equal(read, fake.view(session));
  const [call] = fake.calls;
  equal(call!.query, "?expand=order&expand=customer");
  equal(call!.headers["flint-merchant-id"], "mer_installed1");
  equal(call!.headers["flint-version"], "2026-09-07");
});

test("checkoutSessions.get throws FlintApiError with the API's code", async () => {
  const { flint } = kit();
  const error = await throwsAsync(() => flint.checkoutSessions.get("cs_missing"));
  assert(error instanceof FlintApiError);
  equal(error.status, 404);
  equal(error.code, "RESOURCE_NOT_FOUND");
  equal(error.requestId, "req_fake");
});

test("accountLink for a customer calls the customer access-link route", async () => {
  const { fake, flint } = kit();
  const link = await flint.customers.accountLink({ customerId: "cus_1" }, { returnUrl: "https://shop.example/account" });
  equal(link, { url: "https://links.flint.test/account/cus_1", expiresAt: "2026-12-11T18:15:00Z" });
  equal(fake.calls[0]!.path, "/v1/customers/cus_1/access-links");
  equal(fake.calls[0]!.body, { return_url: "https://shop.example/account" });
});

test("accountLink for a subscription defaults to subscription_manage", async () => {
  const { fake, flint } = kit("fpat_partner");
  await flint.customers.accountLink({ subscriptionId: "sub_1" }, { merchantId: "mer_installed1" });
  await flint.customers.accountLink({ subscriptionId: "sub_1", purpose: "subscription_view" }, { merchantId: "mer_installed1" });
  equal(fake.calls[0]!.path, "/v1/subscriptions/sub_1/access-links");
  equal(fake.calls[0]!.body, { purpose: "subscription_manage" });
  equal(fake.calls[1]!.body, { purpose: "subscription_view" });
  equal(fake.calls[0]!.headers["flint-merchant-id"], "mer_installed1");
});

test("accountLink refuses a customer link under a partner token, before any request", async () => {
  const { fake, flint } = kit("fpat_partner");
  await throwsAsync(() => flint.customers.accountLink({ customerId: "cus_1" }, { merchantId: "mer_1" }), /partner app tokens.*subscriptionId/);
  equal(fake.calls.length, 0);
});

test("createFlint needs exactly one credential", () => {
  resetRuntime();
  throws(() => createFlint({} as never), /exactly one/);
  throws(() => createFlint({ apiKey: "k", token: "t" } as never), /exactly one/);
  throws(() => createFlint({ apiKey: "" }), /nonempty/);
  throws(() => createFlint({ apiKey: "k", baseUrl: "not a url" }), /baseUrl/);
});

test("createFlint throws where document exists and names jsdom", () => {
  resetRuntime();
  const globals = globalThis as { document?: unknown };
  const had = Object.hasOwn(globals, "document");
  const previous = globals.document;
  globals.document = {};
  try {
    throws(() => createFlint({ apiKey: "flint_test_key" }), /jsdom/);
  } finally {
    if (had) globals.document = previous;
    else delete globals.document;
  }
});

test("a partner token function runs for each call", async () => {
  resetRuntime();
  const fake = new FakeFlint();
  let calls = 0;
  const flint = createFlint({ token: async () => `fpat_${++calls}`, baseUrl: fake.baseUrl, fetch: fake.fetch });
  fake.seedSession({ order_id: null, merchant: "mer_1" });
  await flint.checkoutSessions.get("cs_0001", { merchantId: "mer_1" }).catch(() => undefined);
  await flint.checkoutSessions.get("cs_0001", { merchantId: "mer_1" }).catch(() => undefined);
  equal(fake.calls.map((call) => call.headers["authorization"]), ["Bearer fpat_1", "Bearer fpat_2"]);
});
