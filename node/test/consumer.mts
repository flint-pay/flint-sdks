import Flint, { type Order, type WebhookEvent } from "@flintpay/sdk";
import type * as SDK from "@flintpay/sdk";

declare const cart: { id: string };
declare const paymentMethod: string;
const flint = new Flint();
declare const failure: SDK.FlintError;
failure.unanswered satisfies boolean;
failure.headers satisfies Headers | null;
failure.details[0]?.reason satisfies string | null | undefined;
// @ts-expect-error The SDK records whether any attempt went unanswered.
failure.unanswered = false;
// @ts-expect-error Response headers cannot be replaced.
failure.headers = null;
// @ts-expect-error Only an omitted credential can select the environment.
new Flint(undefined);
flint.with({ headers: { "X-Trace": "trace" } });
// A narrowing oneOf must retain the outer required name and optional fields.
flint.sandboxes.create({ name: "Test", initial_onboarding: "complete", issue_test_key: true, access: "full", test_key_name: "Test key" });
// @ts-expect-error The outer name is required in both branches.
flint.sandboxes.create({ issue_test_key: false });
// Extensible response enums without an adjacent type still accept future values.
"future" satisfies SDK.BuyerReturnPreviewEligibility["mode"];
"future" satisfies SDK.BuyerReturnPreviewResolution["mode"];
"future" satisfies SDK.CreateReturnPreviewDataEligibility["mode"];
"future" satisfies SDK.CreateReturnPreviewDataResolution["mode"];
"future" satisfies SDK.GiftCardRefundProvenance["original_source"]["funding_source_type"];
"future" satisfies SDK.ReturnEligibilitySelectionAllRemainingFulfilled["selection_type"];
"future" satisfies SDK.ReturnEligibilitySelectionLineItems["selection_type"];
"future" satisfies SDK.ReturnPolicyScopeAll["match_type"];
"future" satisfies SDK.ReturnPolicyScopeInclude["match_type"];
const order: Order = await flint.orders.create({
  line_items: [{
    type: "custom",
    name: "Design consultation",
    quantity: 1,
    unit_price_money: { amount: 2500, currency: "USD" },
    fulfillment: { requirement: "none" },
  }],
}, { idempotencyKey: `order:${cart.id}` });

order.pricing_amounts.total_money.amount satisfies number;
const intent = await flint.paymentIntents.create({ amount_money: { amount: 2500, currency: "USD" } }, { idempotencyKey: "k" });
intent satisfies SDK.PaymentIntentWithCollection;
intent.payment_intent_id satisfies string;
const futureStatus: Order["payment_status"] = "future_status";
void futureStatus;
// @ts-expect-error Request enums stay closed.
flint.orders.pay(order.order_id, { action: "invalid_future_action" }, { idempotencyKey: "k" });
// @ts-expect-error Restricted API keys need scopes.
flint.apiKeys.update("key", { access: "restricted", expected_version: 1 });
// @ts-expect-error The delivery expectation requires the version used to compute it.
flint.orders.pay(order.order_id, { action: "pay", expected_delivery: {} }, { idempotencyKey: "k" });
// @ts-expect-error Full refunds require a target.
flint.refunds.create({ refund_type: "full" }, { idempotencyKey: "k" });
// @ts-expect-error Full refunds forbid amount_money.
flint.refunds.create({ refund_type: "full", order_id: "ord_fixture", amount_money: { amount: 500, currency: "USD" } }, { idempotencyKey: "k" });
// @ts-expect-error A payment requires a saved key.
await flint.orders.pay(order.order_id, { action: "pay" });
// @ts-expect-error Amounts are numbers in minor units.
await flint.refunds.create({ refund_type: "amount", amount_money: { amount: "500", currency: "USD" } }, { idempotencyKey: "k" });
// @ts-expect-error A none route omits idempotencyKey from its options.
await flint.orders.get(order.order_id, undefined, { idempotencyKey: "k" });
// @ts-expect-error Unknown input fields are rejected by TypeScript.
await flint.customers.create({ emial: "a@example.com" });
await flint.orders.pay(order.order_id, {
  action: "pay",
  payment_source: { credential_type: "stripe_payment_method", stripe: { payment_method: paymentMethod } },
  expected_outstanding_money: order.settlement_amounts.outstanding_money,
}, { idempotencyKey: `pay:${order.order_id}:1` });
for await (const listed of flint.orders.list({ payment_status: ["paid"], page_size: 100 })) listed.order_id satisfies string;
const page = await flint.orders.list();
page.data[0]?.order_id satisfies string | undefined;
const { response } = await flint.orders.get(order.order_id).withResponse();
response.requestId satisfies string | undefined;

async function handle(request: Request) {
  const event = await flint.webhooks.verify(request, { endpointId: "whep_fixture" });
  if (event.event_type === "order.paid") {
    const paid: WebhookEvent<"order.paid"> = event;
    paid.data.object.order_id satisfies string;
  }
}
void handle;
