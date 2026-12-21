// FLI-5454 phase A. Remove this overlay when both app consumers leave the
// bridge. The pinned OpenAPI export remains an unmodified Flint snapshot.
const ref = (name) => ({ $ref: `#/components/schemas/${name}` });

// The models here are wire layouts, including copied projections that do
// not inherit the corresponding resource's required list.
export const oldResponseFields = {
  BalanceTransactionFeeDetail: ["partner_app_id"],
  CustomerSession: ["capabilities"],
  BuyerCustomerSession: ["capabilities"],
  PaymentCollection: ["expected_outstanding_money"],
  BuyerPaymentCollection: ["expected_outstanding_money"],
  StripePaymentClientAction: ["on_behalf_of"],
  PaymentMethod: ["origin"],
  ErrorDetail: ["required_money", "required_roles", "role"],
  FailedPaymentAttempt: ["decline_code", "card_brand", "card_last4", "card_country", "shop_id"],
  PaymentRisk: ["processor_dashboard_url"],
  Merchant: ["timezone_inferred"],
  MerchantReadiness: ["review_blocks_captures"],
  WebhookStreamTestEvent: ["delivery_method"],
  RefundWithGiftCardCodes: ["canceled_shipment_fulfillment_ids"],
  OrderLineItemRefundable: ["gross_money"],
  OrderRefundPreview: ["original_gift_card_money", "original_payment_money"],
  ReturnRefundTenderEstimate: ["order_id"],
  ReturnRefundTenderEstimatePaymentIntent: ["order_id"],
  ReturnRefundTenderEstimateGiftCardRedemption: ["order_id"],
  ReturnResolutionPreview: ["refund_shortfall_money"],
  ReturnEligibilityPreview: ["unavailable_resolution_types"],
  ReturnLineItemEligibility: ["unavailable_resolution_types"],
  ReturnLineItem: ["requested_variant"],
  BuyerReturnLineItem: ["requested_variant"],
  CheckoutSession: ["can_retry_refunded_signup", "inventory_availability"],
  BuyerCheckoutSession: ["can_retry_refunded_signup", "inventory_availability"],
  CheckoutSessionLaunch: ["inventory_availability"],
  BuyerCheckoutSessionLaunch: ["inventory_availability"],
  ResolvedShopCheckout: ["can_retry_refunded_signup", "inventory_availability"],
  WebhookCheckoutSession: ["inventory_availability"],
  Order: ["available_store_credit", "checkout_billing_contact", "buyer_actions"],
  BuyerOrder: ["available_store_credit"],
  DeliverySelectionOrder: ["available_store_credit", "checkout_billing_contact", "buyer_actions"],
  WebhookOrder: ["available_store_credit", "checkout_billing_contact"],
  OrderLineItem: ["refundable"],
  BuyerOrderLineItem: ["refundable"],
  OrderCharge: ["refundable_money"],
  BuyerOrderCharge: ["refundable_money"],
  OrderPaymentAttempt: ["payment_return_status"],
  BuyerOrderPaymentAttempt: ["payment_return_status"],
  OrderActivity: ["refund_failure_reason"],
  OrderEdit: ["small_balance_adjustment_money"],
  OrderEditPreview: ["small_balance_adjustment_money"],
  WebhookOrderEdit: ["small_balance_adjustment_money"],
  OrderGiftCardSelection: ["is_frozen"],
  OrderSettlementAmounts: ["exchange_refundable_money", "subscription_credit_refundable_money"],
  FulfillmentLineItem: ["refunded_quantity"],
  BuyerFulfillmentLineItem: ["refunded_quantity"],
  DeliveryQuote: ["inventory_unavailable"],
  CheckoutDerivedDeliveryResource: ["inventory_unavailable"],
  DeliveryQuoteChoiceGroupResource: ["pickup_unavailable"],
  CatalogSalePrice: ["per_unit"],
  PublicPaymentLinkResult: ["is_before_sales_start", "sale_prices_refresh_at"],
  PublicShopResult: ["sale_prices_refresh_at"],
  ShopListing: ["resolved_image_url"],
  Ticket: ["payment_link_line_item_key"],
  BuyerInvoice: ["autopay_failure_reason", "currently_due_schedule_entry_id"],
  Invoice: ["currently_due_schedule_entry_id"],
  WebhookInvoice: ["currently_due_schedule_entry_id"],
  InvoiceScheduleEntry: ["collection_pending_money"],
  InvoiceSettlementAmounts: ["billed_total_money"],
  PricingAmounts: ["invoice_late_fee_money"],
  InvoiceActivity: ["cancellation_reason"],
  Subscription: ["has_replacement_renewal_card", "payment_link_id"],
  BuyerSubscription: ["has_replacement_renewal_card", "test_clock_time_at"],
  WebhookSubscription: ["has_replacement_renewal_card", "payment_link_id"],
  SubscriptionBillingHold: ["detected_at", "retry_at"],
  SubscriptionStatusCounts: ["billing_hold_count"],
  SubscriptionCounts: ["canceling", "billing_hold"],
};

// Replies and snapshots written before these properties became required on
// the apps' previous SDK line may still be retained under its API version.
const retainedResponseFields = {
  AnalyticsOverview: ["disputed_money", "fees_money", "fees_pending_payments_count", "net_volume_money"],
  BuyerCheckoutSessionLaunch: ["completion_outcome", "subscription_ids"],
  CheckoutSessionLaunch: ["completion_outcome", "subscription_ids"],
  BuyerCheckoutSession: ["completion_outcome", "subscription_ids"],
  CheckoutSession: ["completion_outcome", "subscription_ids", "supported_actions"],
  WebhookCheckoutSession: ["completion_outcome"],
  CheckoutOnAccountTerms: ["po_number"],
  CheckoutSettings: ["default_delivery_methods"],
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

const oldRequestFields = {
  ConnectTaxConnectionRequest: ["legal_address"],
  DispatchFulfillmentRequest: ["allow_refunded_units"],
  CompleteFulfillmentRequest: ["allow_refunded_units"],
  MarkPackageShippedRequest: ["allow_refunded_units"],
  MarkPackageInTransitRequest: ["allow_refunded_units"],
  MarkPackageOutForDeliveryRequest: ["allow_refunded_units"],
  MarkPackageDeliveryAttemptedRequest: ["allow_refunded_units"],
  MarkPackageDeliveredRequest: ["allow_refunded_units"],
  MarkPackageReturnedRequest: ["allow_refunded_units"],
  CreatePackageRequest: ["allow_refunded_units", "pack_fulfillment_items"],
  CreatePackageRequestCreated: ["allow_refunded_units"],
  CreatePackageRequestShipped: ["allow_refunded_units", "pack_fulfillment_items"],
  CreateShipmentRequest: ["allow_refunded_units"],
  CreateShipmentRequestOutbound: ["allow_refunded_units"],
  CreateShipmentRequestReturn: ["allow_refunded_units", "expected_fulfillment_version"],
  PackageCreateInput: ["pack_fulfillment_items"],
  PackageCreateInputShipped: ["pack_fulfillment_items"],
  LookupGiftCardRequest: ["include_inactive"],
  UpdatePaymentLinkRequest: ["notify_ticket_holders"],
  UpdateInvoiceRequest: ["expected_order_version"],
};

const requestAliases = {
  CreateCustomerSessionRequest: { capabilities: "scopes" },
  SaveMePaymentMethodRequest: { bind_subscription_id: "subscription_id" },
  ReturnLineItemInput: { requested_variant: "requested_variant_id" },
  UpdateReturnLineItemRequest: { requested_variant: "requested_variant_id" },
  ApplyOrderGiftCardRequest: { store_credit_id: "gift_card_id" },
  SubscriptionBillingStartInputImported: { period_ends_at: "period_end_at" },
};

const responseAliases = {
  OrderLineItemRefundable: { gross_money: "subtotal_money" },
  ReturnLineItem: { requested_variant: "requested_variant_id" },
  BuyerReturnLineItem: { requested_variant: "requested_variant_id" },
  CatalogSalePrice: { per_unit: "is_per_unit" },
  PublicPaymentLinkResult: { sale_prices_refresh_at: "sale_prices_expires_at" },
  PublicShopResult: { sale_prices_refresh_at: "sale_prices_expires_at" },
  PricingAmounts: { invoice_late_fee_money: "late_fee_money" },
  BuyerSubscription: { test_clock_time_at: "test_clock_frozen_at" },
  SubscriptionBillingHold: { detected_at: "started_at" },
};

const retainedModels = [
  "ReturnResolutionUnavailability", "ReturnBalancePaymentLink", "ReturnBalancePaymentLinkResponse",
  "LicenseKeyInventoryAvailability", "BlockFailedAttemptSignalsResponse", "BlockFailedAttemptSignalsResult",
  "WebhookReturnResolution", "PlatformFeeMoney", "ReturnReplacementTaxInput",
];

function requireSchema(schemas, name) {
  if (!schemas[name]) throw new Error(`Phase A bridge is missing ${name}`);
  return schemas[name];
}

function makeOptional(schema, fields, name) {
  const inlineParts = [schema, ...(schema.allOf ?? []).filter((part) => !part.$ref)];
  for (const field of fields) {
    if (!inlineParts.some((part) => Object.hasOwn(part.properties ?? {}, field)))
      throw new Error(`Phase A bridge is missing ${name}.${field}`);
  }
  for (const part of inlineParts) {
    if (part.required) part.required = part.required.filter((key) => !fields.includes(key));
  }
}

function aliasFields(schemas, aliases) {
  for (const [name, renames] of Object.entries(aliases)) {
    const schema = requireSchema(schemas, name);
    makeOptional(schema, Object.keys(renames), name);
    for (const [oldKey, newKey] of Object.entries(renames)) {
      schema.properties[newKey] = { ...schema.properties[oldKey] };
    }
  }
}

function addEnumValue(schema, value, description) {
  schema.enum.push(value);
  schema["x-enum-descriptions"]?.push(description);
}

export function applyPhaseABridge(api) {
  const schemas = api.components.schemas;
  for (const fieldsByName of [oldResponseFields, oldRequestFields, retainedResponseFields]) {
    for (const [name, fields] of Object.entries(fieldsByName)) {
      makeOptional(requireSchema(schemas, name), fields, name);
    }
  }
  for (const name of retainedModels) requireSchema(schemas, name);
  aliasFields(schemas, requestAliases);
  aliasFields(schemas, responseAliases);

  const scopes = schemas.CreateCustomerSessionRequest.properties.scopes;
  for (const name of ["CustomerSession", "BuyerCustomerSession"]) {
    schemas[name].properties.scopes = {
      ...structuredClone(scopes),
      description: "Granted operation scopes. Default sessions report the full scope catalog. Refresh never widens an explicit grant.",
      items: { ...scopes.items, "x-flint-enum-kind": "extensible" },
    };
  }

  const failureCode = schemas.ErrorDetail.properties.failure_code;
  Object.assign(schemas.FailedPaymentAttempt.properties, {
    failure_code: { ...failureCode },
    card: ref("PaymentSourceCardSummary"),
  });
  const filters = api.paths["/v1/payment-intents"].get.parameters;
  const declineCode = filters.find((parameter) => parameter.name === "decline_code");
  if (!declineCode) throw new Error("Phase A bridge is missing listPaymentIntents.decline_code");
  filters.push({
    ...declineCode,
    name: "failure_code",
    description: declineCode.description.replace("decline code", "failure code"),
    required: false,
  });

  for (const name of ["SavePaymentMethodRequest", "SaveMePaymentMethodRequest"]) {
    makeOptional(schemas[name], ["stripe_payment_method"], name);
    schemas[name].properties.payment_source = ref("PaymentSourceCredentialStripePaymentMethod");
  }

  // The code and ID branches stay exclusive. During the rename the ID
  // branch accepts either spelling, including both for a server comparison.
  const giftCard = schemas.ApplyOrderGiftCardRequest;
  giftCard.oneOf = [
    { ...giftCard.oneOf[0], not: { anyOf: [{ required: ["store_credit_id"] }, { required: ["gift_card_id"] }] } },
    { ...giftCard.oneOf[1], required: [], anyOf: [{ required: ["store_credit_id"] }, { required: ["gift_card_id"] }] },
  ];

  for (const name of ["CreateSubscriptionPreviewRequestQuantityChange", "CreateMeSubscriptionPreviewRequestQuantityChange"]) {
    schemas[name].properties.billing_starts.enum.push("next_renewal", "period_end");
  }

  // Retained replies include the listener discriminator. The combined result
  // always has an event ID, and may include details of an attempted delivery.
  const testEvent = schemas.WebhookTestEventResponse.properties.data;
  schemas.WebhookTestEvent = {
    type: "object",
    properties: {
      ...schemas.WebhookDeliveryAction.properties,
      delivery_method: schemas.WebhookStreamTestEvent.properties.delivery_method,
    },
    required: ["webhook_event_id"],
  };
  schemas.WebhookTestEventResponse.properties.data = { ...ref("WebhookTestEvent"), description: testEvent.description };

  const tenderModels = [
    "ReturnRefundTenderEstimate",
    "ReturnRefundTenderEstimatePaymentIntent",
    "ReturnRefundTenderEstimateGiftCardRedemption",
  ];
  for (const name of tenderModels) {
    const renamed = name.slice("Return".length);
    const model = structuredClone(schemas[name]);
    // The renamed shared model starts without RET-16's retired key. Its
    // predecessor still describes retained payloads that contained it.
    delete model.properties.order_id;
    if (model.oneOf) {
      model.oneOf = tenderModels.slice(1).map((variant) => ref(variant.slice("Return".length)));
    }
    if (model.discriminator?.mapping) {
      model.discriminator.mapping = Object.fromEntries(Object.entries(model.discriminator.mapping)
        .map(([tag, target]) => [tag, target.replace("/ReturnRefundTenderEstimate", "/RefundTenderEstimate")]));
    }
    schemas[renamed] = model;
  }
  schemas.OrderRefundPreview.properties.tender_estimates = {
    type: "array",
    items: ref("RefundTenderEstimate"),
  };

  const disputeCoveredMoney = {
    anyOf: [ref("Money"), { const: null }],
    description: "Refund entitlement already covered by a lost dispute or bank return. Null until execution.",
  };
  schemas.ReturnResolution.properties.dispute_covered_money = disputeCoveredMoney;
  const webhookResolution = schemas.WebhookReturnResolution;
  webhookResolution.properties.dispute_covered_money = disputeCoveredMoney;
  delete webhookResolution.not;
  delete webhookResolution["x-flint-webhook-omitted-fields"];
  webhookResolution.description = "The return resolution snapshot, without expansions.";
  const resolutionRef = ref("WebhookReturnResolution").$ref;
  const eventSnapshots = Object.values(schemas).flatMap((schema) =>
    (schema.allOf ?? []).map((part) => part.properties?.data?.properties?.object),
  );
  const payloadSnapshots = Object.values(api["x-flint-webhooks"].event_payload_schemas)
    .map((payload) => payload.properties.object);
  for (const object of [...eventSnapshots, ...payloadSnapshots]) {
    if (!object?.allOf?.some(({ $ref }) => $ref === resolutionRef)) continue;
    delete object["x-flint-webhook-omitted-fields"];
    object.description = webhookResolution.description;
  }

  schemas.OrderSettlementAmounts.properties.remaining_refundable_money = ref("Money");
  schemas.BuyerInvoice.properties.last_payment_error = ref("BuyerPaymentErrorSummary");
  schemas.ShopListing.properties.resolved_image = ref("Image");
  const giftCardStatus = schemas.GiftCard.properties.status;
  schemas.OrderGiftCardSelection.properties.status = {
    ...giftCardStatus,
    description: "Lifecycle status. Null when the customer who applied the card no longer owns it.",
    enum: [...giftCardStatus.enum, null],
    type: ["string", "null"],
    "x-enum-descriptions": [...giftCardStatus["x-enum-descriptions"], ""],
  };

  const billingContact = structuredClone(schemas.CheckoutBillingContact);
  billingContact.properties.name.type = ["string", "null"];
  schemas.BillingContact = billingContact;
  for (const name of ["Order", "DeliverySelectionOrder", "WebhookOrder"]) {
    const properties = schemas[name].properties;
    properties.billing_contact = { ...properties.checkout_billing_contact, ...ref("BillingContact") };
  }

  // Retained replies can predate the carry-out discriminator. Keep the
  // shared fields typed and check the original tagged shape when present.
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

  for (const name of ["DeliveryQuote", "CheckoutDerivedDeliveryResource"]) {
    addEnumValue(schemas[name].properties.buyer_reasons.items, "out_of_stock", "An item is out of stock.");
  }
  schemas.DeliveryQuoteChoiceGroupResource.properties.buyer_reasons =
    structuredClone(schemas.DeliveryQuote.properties.buyer_reasons);
  for (const name of ["CheckoutProblemResource", "BuyerCheckoutProblemResource"]) {
    addEnumValue(schemas[name].properties.code, "out_of_stock", "An item is out of stock.");
  }
}
