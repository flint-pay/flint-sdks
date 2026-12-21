import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const prefix = "#/components/schemas/";
const key = "idempotency_key";
const webhookOnly = new Set([
  "WebhookCheckoutSession",
  "WebhookFulfillment",
  "WebhookInvoice",
  "WebhookMerchant",
  "WebhookOrder",
  "WebhookPaymentIntent",
  "WebhookProduct",
  "WebhookProductVariant",
  "WebhookReturnResolution",
  "WebhookSubscription",
]);
const historicalOptionalKeys = new Set([
  "Fulfillment",
  "GiftCard",
  "InventoryCount",
  "InventoryReceipt",
  "InventoryReservation",
  "InventoryTransfer",
  "InvoiceManualPayment",
  "InvoicePaymentAttempt",
  "OrderPaymentAttempt",
  "Payout",
  "Refund",
  "Return",
  "ReturnDisposition",
  "ReturnInspection",
  "ReturnReceipt",
  "Subscription",
  "WebhookInvoice",
  "WebhookPaymentIntent",
  "WebhookSubscription",
]);
// Retained deliveries use the shape emitted before these fields were required.
const historicalOptionalFields = {
  BuyerRefund: ["origin"],
  CreditNote: ["tax_breakdowns"],
  Customer: ["customer_since_at", "origin"],
  Dispute: ["origin"],
  FulfillmentLineItem: ["refunded_quantity"],
  LicenseKey: ["bundle_component_id"],
  OrderDiscount: ["loyalty_account_id", "loyalty_points", "loyalty_reward_id"],
  OrderLineItem: ["digital_delivery_url"],
  PaymentLinkSalesSummary: ["dispute_lost_totals"],
  ProductVariant: ["digital_delivery_url"],
  Refund: ["origin"],
  WebhookInvoice: ["placing_checkout_session_id"],
  WebhookMerchant: ["payments_account"],
  WebhookOrder: ["has_unshipped_quantity", "placed_on_account_at"],
  WebhookPaymentIntent: ["origin"],
  WebhookProductVariant: ["digital_delivery_url"],
};

function reference(value) {
  const ref = value?.$ref;
  return ref?.startsWith(prefix) ? ref.slice(prefix.length) : undefined;
}

function mapSchema(schema, mapReference) {
  if (!schema || typeof schema !== "object") return schema;
  const result = { ...schema };
  const name = reference(schema);
  if (name) result.$ref = prefix + mapReference(name);
  for (const keyword of ["allOf", "anyOf", "oneOf"])
    if (Array.isArray(schema[keyword]))
      result[keyword] = schema[keyword].map((item) => mapSchema(item, mapReference));
  for (const keyword of ["items", "additionalProperties", "not", "if", "then", "else"])
    if (Object.hasOwn(schema, keyword)) result[keyword] = mapSchema(schema[keyword], mapReference);
  if (schema.properties)
    result.properties = Object.fromEntries(Object.entries(schema.properties).map(
      ([field, property]) => [field, mapSchema(property, mapReference)],
    ));
  return result;
}

export function projectWebhookSnapshots(schemas) {
  const envelopes = Object.entries(schemas).filter(([name]) => name.startsWith("Webhook_"));
  const snapshots = (envelope) => (envelope.allOf ?? [envelope])
    .map((part) => part.properties?.data?.properties?.object).filter(Boolean);
  const dependencies = new Map();
  const visit = (name) => {
    if (dependencies.has(name) || !Object.hasOwn(schemas, name)) return name;
    const children = new Set();
    dependencies.set(name, children);
    mapSchema(schemas[name], (child) => {
      children.add(child);
      return visit(child);
    });
    return name;
  };
  for (const [, envelope] of envelopes)
    for (const object of snapshots(envelope)) mapSchema(object, visit);

  const optional = new Map();
  for (const name of dependencies.keys()) {
    const schema = schemas[name];
    const fields = new Set(historicalOptionalFields[name] ?? []);
    if (historicalOptionalKeys.has(name) && schema.properties?.[key]?.type?.includes("null")) fields.add(key);
    const omitted = (schema.required ?? []).filter((field) => fields.has(field));
    if (omitted.length) optional.set(name, omitted);
  }
  const projected = new Set(optional.keys());
  for (let size = -1; projected.size !== size;) {
    size = projected.size;
    for (const [name, children] of dependencies)
      if ([...children].some((child) => projected.has(child))) projected.add(name);
  }
  const projection = (name) => projected.has(name) && !webhookOnly.has(name)
    ? `WebhookSnapshot${name}` : name;
  const result = { ...schemas };
  // Retained carry-out deliveries predate the handover type discriminator.
  const handover = schemas.WebhookOrder?.properties?.handover;
  const handoverSchema = schemas.OrderHandover;
  if (reference(handover) === "OrderHandover" && handoverSchema.discriminator?.propertyName === "type") {
    const { $ref: current, ...annotations } = handover;
    result.WebhookOrder = { ...schemas.WebhookOrder, properties: {
      ...schemas.WebhookOrder.properties,
      handover: { ...annotations, anyOf: [
        { $ref: current },
        {
          type: "object",
          additionalProperties: false,
          properties: { location_id: handoverSchema.properties.location_id },
          required: ["location_id"],
        },
      ] },
    } };
  }
  for (const name of projected) {
    const target = projection(name);
    if (target !== name && Object.hasOwn(schemas, target))
      throw new Error(`Webhook snapshot name already exists: ${target}`);
    const schema = target === name ? result[name] : schemas[name];
    result[target] = mapSchema(schema, projection);
    const omitted = optional.get(name);
    if (omitted) result[target].required = schemas[name].required.filter((field) => !omitted.includes(field));
  }
  const projectEnvelopePart = (part) => {
    const data = part.properties?.data;
    if (!data?.properties?.object) return part;
    return { ...part, properties: { ...part.properties, data: {
      ...data, properties: { ...data.properties, object: mapSchema(data.properties.object, projection) },
    } } };
  };
  for (const [name, envelope] of envelopes)
    result[name] = envelope.allOf
      ? { ...envelope, allOf: envelope.allOf.map(projectEnvelopePart) }
      : projectEnvelopePart(envelope);
  return result;
}

export function webhookConfigPath(root) {
  const api = JSON.parse(readFileSync(join(root, "spec/openapi.json"), "utf8"));
  // Baseline generation reads the profile from the release being rebuilt.
  const bridgePath = join(root, "spec/profiles/phase-a-bridge.mjs");
  const bridgeOverrides = {};
  if (existsSync(bridgePath)) {
    const { applyPhaseABridge } = createRequire(import.meta.url)(bridgePath);
    applyPhaseABridge(api);
    bridgeOverrides["/paths/~1v1~1payment-intents/get/parameters"] = api.paths["/v1/payment-intents"].get.parameters;
  }
  const schemas = api.components.schemas;
  // Express the refund dependencies with conditionals the generator accepts.
  for (const name of ["CreateRefundRequestAmount", "CreateRefundRequestFull"]) {
    const schema = schemas[name];
    if (!schema?.dependentSchemas) continue;
    const { dependentSchemas, ...rest } = schema;
    schemas[name] = {
      ...rest,
      allOf: [...(rest.allOf ?? []), ...Object.entries(dependentSchemas).map(([property, condition]) => ({
        if: { required: [property] },
        then: condition,
      }))],
    };
  }
  // Accept beta.15 payloads in both REST and webhooks while reusing the same model names.
  const beta16OptionalFields = {
    BuyerExpandedOrderSummary: "is_on_payment_terms",
    Customer: "on_account",
    ExpandedOrderSummary: "is_on_payment_terms",
    WebhookOrder: "is_on_payment_terms",
  };
  for (const [name, field] of Object.entries(beta16OptionalFields)) {
    const schema = schemas[name];
    if (schema?.required?.includes(field))
      schemas[name] = { ...schema, required: schema.required.filter((key) => key !== field) };
  }

  const config = JSON.parse(readFileSync(join(root, "sdk.json"), "utf8"));
  const directory = join(root, ".generated");
  const path = join(directory, "webhook-sdk.json");
  const snapshotProfile = "webhook-schemas.json";
  config.profiles = [snapshotProfile, ...config.profiles.map((profile) => `../${profile}`)];
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, snapshotProfile), JSON.stringify({
    include: [],
    overrides: {
      "/components/schemas": projectWebhookSnapshots(schemas),
      ...bridgeOverrides,
    },
  }));
  writeFileSync(path, JSON.stringify(config));
  return path;
}
