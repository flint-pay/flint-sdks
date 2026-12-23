// Flint can serve recorded replies to idempotent writes and webhook snapshots
// again under their API version. These properties became required after some of
// that data was recorded, so responses may leave them out. This is a
// decoding tolerance, not part of the pinned contract: keep it while the
// service can still return that data.
const ref = (name) => ({ $ref: `#/components/schemas/${name}` });

export const retainedResponseFields = {
  AnalyticsOverview: ["disputed_money", "fees_money", "fees_pending_payments_count", "net_volume_money"],
  BuyerCheckoutSessionLaunch: ["completion_outcome", "subscription_ids"],
  CheckoutSessionLaunch: ["completion_outcome", "subscription_ids"],
  BuyerCheckoutSession: ["completion_outcome", "subscription_ids"],
  CheckoutSession: ["completion_outcome", "subscription_ids", "supported_actions"],
  WebhookCheckoutSession: ["completion_outcome"],
  CheckoutOnAccountTerms: ["po_number"],
  CheckoutSettings: ["default_delivery_methods", "home_shop_id"],
  Settings: ["checkout"],
  ExpandedOrderSummary: ["placed_on_account_at"],
  BuyerExpandedOrderSummary: ["placed_on_account_at"],
  Invoice: ["placing_checkout_session_id"],
  BuyerInvoice: ["placing_checkout_session_id"],
  OrderPaymentAttempt: ["supported_actions"],
  BuyerPaymentIntent: ["dispute_outcomes"],
  PaymentLinkSalesSummary: ["dispute_lost_totals"],
  ProductVariant: ["digital_delivery_url"],
  Order: ["has_unshipped_quantity", "loyalty", "placed_on_account_at"],
  BuyerOrder: ["has_unshipped_quantity", "loyalty", "placed_on_account_at"],
  DeliverySelectionOrder: ["has_unshipped_quantity", "loyalty", "placed_on_account_at"],
  OrderLineItem: ["digital_delivery_url"],
  BuyerOrderLineItem: ["digital_delivery_url"],
  OrderDiscount: ["loyalty_account_id", "loyalty_points", "loyalty_reward_id"],
  Subscription: ["checkout_session_id"],
  BuyerSubscription: ["checkout_session_id"],
  Import: ["kept_count", "removal_status", "removed_count"],
  ImportEntry: ["removal"],
  MerchantReadiness: ["recommendations"],
};

function makeOptional(schemas, name, fields) {
  const schema = schemas[name];
  if (!schema) throw new Error(`Retained replies are missing ${name}`);
  const inlineParts = [schema, ...(schema.allOf ?? []).filter((part) => !part.$ref)];
  for (const field of fields) {
    if (!inlineParts.some((part) => Object.hasOwn(part.properties ?? {}, field)))
      throw new Error(`Retained replies are missing ${name}.${field}`);
  }
  for (const part of inlineParts) {
    if (part.required) part.required = part.required.filter((key) => !fields.includes(key));
  }
}

export function applyRetainedReplies(api) {
  const schemas = api.components.schemas;
  for (const [name, fields] of Object.entries(retainedResponseFields)) makeOptional(schemas, name, fields);

  // A retained carry-out reply has only location_id. Keep the shared fields
  // typed, and check the original tagged shape when the type is present.
  schemas.OrderHandoverReply = {
    type: "object",
    additionalProperties: false,
    description: "An order handover. Retained carry-out replies can omit the type.",
    properties: schemas.OrderHandover.properties,
    required: ["location_id"],
    if: { required: ["type"] },
    then: ref("OrderHandover"),
  };
  for (const name of ["Order", "DeliverySelectionOrder"]) {
    schemas[name].properties.handover = { ...schemas[name].properties.handover, ...ref("OrderHandoverReply") };
  }
}
