import type { MoneyValueInput, MoneyValue, MoneyValuePreviousAttributes } from './types-49.js';
import type { Dimensions, DimensionsRequestInput } from './types-27.js';
import type { MetadataMap, MetadataRequestInput, MerchantWebhookEnvelope } from './types-48.js';
import type { Weight, WeightRequestInput, WebhookSubscription } from './types-86.js';
import type { ConfigurationVersionRequestInput } from './types-8.js';
import type { AcceptFulfillmentRequestInput } from './types-0.js';
import type {
    ExpandedCustomerSummary,
    ExpandedPaymentMethodSummary,
    ExpandedSubscriptionPlanSummary,
    ExpandedCustomerSummaryPreviousAttributes,
    ExpandedPaymentMethodSummaryPreviousAttributes,
    ExpandedSubscriptionPlanSummaryPreviousAttributes
} from './types-28.js';
import type { PaymentErrorSummary, PaymentErrorSummaryPreviousAttributes } from './types-56.js';
import type { PlatformFeeRule, PlatformFeeRulePreviousAttributes } from './types-61.js';
import type {
    SubscriptionDelivery,
    SubscriptionDeliveryHold,
    SubscriptionEndAfter,
    SubscriptionDeliveryHoldPreviousAttributes,
    SubscriptionDeliveryPreviousAttributes
} from './types-76.js';
import type {
    SubscriptionGiftRecipient,
    SubscriptionIntervalOption,
    SubscriptionInventoryWait,
    SubscriptionLineItem,
    SubscriptionPausedDeliveryHold,
    SubscriptionEndAfterPreviousAttributes,
    SubscriptionGiftRecipientPreviousAttributes,
    SubscriptionIntervalOptionPreviousAttributes,
    SubscriptionInventoryWaitPreviousAttributes,
    SubscriptionLineItemPreviousAttributes,
    SubscriptionPausedDeliveryHoldPreviousAttributes
} from './types-77.js';
import type { SubscriptionPromotion, SubscriptionScheduledPlanChange, SubscriptionPromotionPreviousAttributes } from './types-78.js';
import type {
    SubscriptionServiceLocation,
    SubscriptionTax,
    SubscriptionUpcomingDeliveryHold,
    SubscriptionScheduledPlanChangePreviousAttributes,
    SubscriptionServiceLocationPreviousAttributes,
    SubscriptionTaxPreviousAttributes,
    SubscriptionUpcomingDeliveryHoldPreviousAttributes,
    SubscriptionSnapshotMetrics,
    SubscriptionWindowMetrics
} from './types-79.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type { ReturnActor, ResponseMeta } from './types-68.js';
/** Sandbox only. Presents a test card on a simulated reader. */
export type SimulateReaderRequestInput = {
    /**
     * The brand of the test card to present. Defaults to `visa`. Declines present Visa test cards
     * whatever brand you send. Value enum: "visa", "mastercard", "amex", "discover".
     */
    "card_brand"?: "visa" | "mastercard" | "amex" | "discover";
    /**
     * The buyer's and issuer's decision. Value enum: "approved", "declined", "insufficient_funds".
     */
    "outcome": "approved" | "declined" | "insufficient_funds";
    /**
     * The tip the buyer picks, when the payment was sent with the tip screen on. USD only.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "tip_money"?: MoneyValueInput;
};
/**
 * The single package created with a shipment fulfillment. It receives the submitted fulfillment
 * line quantities. Set status to created or shipped; items and return_line_items are not accepted.
 */
export type SinglePackageCreateInputCreated = ({
    /**
     * Controls buyer email handling. Omit or use send to send when recipient, template, and
     * deduplication rules allow it. Use suppress when another system owns buyer messaging. Value
     * enum: "send", "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress" | (string & {});
    /** Carrier that handles the package. minLength: 1. */
    "carrier"?: string;
    /**
     * Dimensions of the package. Package or item dimensions as `length`, `width`, and `height` in
     * the given `unit`.
     */
    "dimensions"?: Dimensions;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. minLength: 1.
     */
    "external_system"?: string;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. minLength: 1.
     */
    "label_url"?: string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataMap;
    /** Carrier's code for the shipping service used. minLength: 1. */
    "service_code"?: string;
    /**
     * Package handoff time. Defaults to request time. Only allowed with status shipped. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string;
    /**
     * Outbound packages can start as created or shipped. Return packages must start as created,
     * omit items, and include return_line_items. Use mark_shipped after the buyer hands over the
     * return package. Value enum: "created".
     */
    "status": "created" | (string & {});
    /**
     * Explanation of the package's status, kept as the package's `status_reason`. At most 500
     * characters. `null` is the same as omitting the field. minLength: 1.
     */
    "status_reason"?: string;
    /** Carrier tracking number for the package. minLength: 1. */
    "tracking_number"?: string;
    /** Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1. */
    "tracking_url"?: string;
    /**
     * Weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in
     * delivery profile configuration.
     */
    "weight"?: Weight;
});
/**
 * The single package created with a shipment fulfillment. It receives the submitted fulfillment
 * line quantities. Set status to created or shipped; items and return_line_items are not accepted.
 */
export type SinglePackageCreateInputCreatedInput = ({
    /**
     * Controls buyer email handling. Omit or use send to send when recipient, template, and
     * deduplication rules allow it. Use suppress when another system owns buyer messaging. Value
     * enum: "send", "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress";
    /** Carrier that handles the package. minLength: 1. */
    "carrier"?: string;
    /**
     * Dimensions of the package. Package or item dimensions as `length`, `width`, and `height` in
     * the given `unit`.
     */
    "dimensions"?: DimensionsRequestInput;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | globalThis.Date | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. minLength: 1.
     */
    "external_system"?: string;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. minLength: 1.
     */
    "label_url"?: string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataRequestInput;
    /** Carrier's code for the shipping service used. minLength: 1. */
    "service_code"?: string;
    /**
     * Package handoff time. Defaults to request time. Only allowed with status shipped. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string | globalThis.Date;
    /**
     * Outbound packages can start as created or shipped. Return packages must start as created,
     * omit items, and include return_line_items. Use mark_shipped after the buyer hands over the
     * return package. Value enum: "created".
     */
    "status": "created";
    /**
     * Explanation of the package's status, kept as the package's `status_reason`. At most 500
     * characters. `null` is the same as omitting the field. minLength: 1.
     */
    "status_reason"?: string;
    /** Carrier tracking number for the package. minLength: 1. */
    "tracking_number"?: string;
    /** Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1. */
    "tracking_url"?: string;
    /**
     * Weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in
     * delivery profile configuration.
     */
    "weight"?: WeightRequestInput;
})
    & (({
    "shipped_at"?: never;
}))
    & (({
    "buyer_notification_behavior"?: never;
}));
/**
 * The single package created with a shipment fulfillment. It receives the submitted fulfillment
 * line quantities. Set status to created or shipped; items and return_line_items are not accepted.
 */
export type SinglePackageCreateInputShipped = ({
    /**
     * Controls buyer email handling. Omit or use send to send when recipient, template, and
     * deduplication rules allow it. Use suppress when another system owns buyer messaging. Value
     * enum: "send", "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress" | (string & {});
    /** Carrier that handles the package. minLength: 1. */
    "carrier"?: string;
    /**
     * Dimensions of the package. Package or item dimensions as `length`, `width`, and `height` in
     * the given `unit`.
     */
    "dimensions"?: Dimensions;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. minLength: 1.
     */
    "external_system"?: string;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. minLength: 1.
     */
    "label_url"?: string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataMap;
    /** Carrier's code for the shipping service used. minLength: 1. */
    "service_code"?: string;
    /**
     * Package handoff time. Defaults to request time. Only allowed with status shipped. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string;
    /**
     * Outbound packages can start as created or shipped. Return packages must start as created,
     * omit items, and include return_line_items. Use mark_shipped after the buyer hands over the
     * return package. Value enum: "shipped".
     */
    "status": "shipped" | (string & {});
    /**
     * Explanation of the package's status, kept as the package's `status_reason` and recorded as
     * the reason on the shipped status change. At most 500 characters. `null` is the same as
     * omitting the field. minLength: 1.
     */
    "status_reason"?: string;
    /** Carrier tracking number for the package. minLength: 1. */
    "tracking_number"?: string;
    /** Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1. */
    "tracking_url"?: string;
    /**
     * Weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in
     * delivery profile configuration.
     */
    "weight"?: Weight;
});
/**
 * The single package created with a shipment fulfillment. It receives the submitted fulfillment
 * line quantities. Set status to created or shipped; items and return_line_items are not accepted.
 */
export type SinglePackageCreateInputShippedInput = ({
    /**
     * Controls buyer email handling. Omit or use send to send when recipient, template, and
     * deduplication rules allow it. Use suppress when another system owns buyer messaging. Value
     * enum: "send", "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress";
    /** Carrier that handles the package. minLength: 1. */
    "carrier"?: string;
    /**
     * Dimensions of the package. Package or item dimensions as `length`, `width`, and `height` in
     * the given `unit`.
     */
    "dimensions"?: DimensionsRequestInput;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | globalThis.Date | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. minLength: 1.
     */
    "external_system"?: string;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. minLength: 1.
     */
    "label_url"?: string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataRequestInput;
    /** Carrier's code for the shipping service used. minLength: 1. */
    "service_code"?: string;
    /**
     * Package handoff time. Defaults to request time. Only allowed with status shipped. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string | globalThis.Date;
    /**
     * Outbound packages can start as created or shipped. Return packages must start as created,
     * omit items, and include return_line_items. Use mark_shipped after the buyer hands over the
     * return package. Value enum: "shipped".
     */
    "status": "shipped";
    /**
     * Explanation of the package's status, kept as the package's `status_reason` and recorded as
     * the reason on the shipped status change. At most 500 characters. `null` is the same as
     * omitting the field. minLength: 1.
     */
    "status_reason"?: string;
    /** Carrier tracking number for the package. minLength: 1. */
    "tracking_number"?: string;
    /** Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1. */
    "tracking_url"?: string;
    /**
     * Weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in
     * delivery profile configuration.
     */
    "weight"?: WeightRequestInput;
})
    & (({
    "return_line_items"?: never;
}));
/**
 * The single package created with a shipment fulfillment. It receives the submitted fulfillment
 * line quantities. Set status to created or shipped; items and return_line_items are not accepted.
 */
export type SinglePackageCreateRequest = ({
    /**
     * Controls buyer email handling. Omit or use send to send when recipient, template, and
     * deduplication rules allow it. Use suppress when another system owns buyer messaging. Value
     * enum: "send", "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress" | (string & {});
    /** Carrier that handles the package. minLength: 1. */
    "carrier"?: string;
    /**
     * Dimensions of the package. Package or item dimensions as `length`, `width`, and `height` in
     * the given `unit`.
     */
    "dimensions"?: Dimensions;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. minLength: 1.
     */
    "external_system"?: string;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. minLength: 1.
     */
    "label_url"?: string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataMap;
    /** Carrier's code for the shipping service used. minLength: 1. */
    "service_code"?: string;
    /**
     * Package handoff time. Defaults to request time. Only allowed with status shipped. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string;
    /**
     * Outbound packages can start as created or shipped. Return packages must start as created,
     * omit items, and include return_line_items. Use mark_shipped after the buyer hands over the
     * return package. Value enum: "created", "shipped".
     */
    "status": "created" | "shipped" | (string & {});
    /** Additional explanation of the package's starting status. minLength: 1. */
    "status_reason"?: string;
    /** Carrier tracking number for the package. minLength: 1. */
    "tracking_number"?: string;
    /** Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1. */
    "tracking_url"?: string;
    /**
     * Weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in
     * delivery profile configuration.
     */
    "weight"?: Weight;
})
    & ((Exclude<SinglePackageCreateInputCreated & object, readonly unknown[]>)
    | (Exclude<SinglePackageCreateInputShipped & object, readonly unknown[]>)
    | (Record<string, unknown>));
/**
 * The single package created with a shipment fulfillment. It receives the submitted fulfillment
 * line quantities. Set status to created or shipped; items and return_line_items are not accepted.
 */
export type SinglePackageCreateRequestInput = ({
    /**
     * Controls buyer email handling. Omit or use send to send when recipient, template, and
     * deduplication rules allow it. Use suppress when another system owns buyer messaging. Value
     * enum: "send", "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress";
    /** Carrier that handles the package. minLength: 1. */
    "carrier"?: string;
    /**
     * Dimensions of the package. Package or item dimensions as `length`, `width`, and `height` in
     * the given `unit`.
     */
    "dimensions"?: DimensionsRequestInput;
    /**
     * When the carrier or merchant expects this package to arrive. Past dates are allowed. Send
     * null to clear it; omit to leave it unchanged on updates and transitions. Format: date-time.
     * minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "expected_delivery_at"?: string | globalThis.Date | null;
    /**
     * Caller-owned identifier for this resource in an external system. Requires external_system.
     * External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Name of the external system that external_reference_id belongs to. External references are
     * not unique. Use Idempotency-Key for retries. minLength: 1.
     */
    "external_system"?: string;
    /**
     * HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require
     * external_system for provenance. Flint does not host the label file. minLength: 1.
     */
    "label_url"?: string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataRequestInput;
    /** Carrier's code for the shipping service used. minLength: 1. */
    "service_code"?: string;
    /**
     * Package handoff time. Defaults to request time. Only allowed with status shipped. Format:
     * date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "shipped_at"?: string | globalThis.Date;
    /**
     * Outbound packages can start as created or shipped. Return packages must start as created,
     * omit items, and include return_line_items. Use mark_shipped after the buyer hands over the
     * return package. Value enum: "created", "shipped".
     */
    "status": "created" | "shipped";
    /** Additional explanation of the package's starting status. minLength: 1. */
    "status_reason"?: string;
    /** Carrier tracking number for the package. minLength: 1. */
    "tracking_number"?: string;
    /** Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. minLength: 1. */
    "tracking_url"?: string;
    /**
     * Weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in
     * delivery profile configuration.
     */
    "weight"?: WeightRequestInput;
})
    & ((Exclude<SinglePackageCreateInputCreatedInput & object, readonly unknown[]>)
    | (Exclude<SinglePackageCreateInputShippedInput & object, readonly unknown[]>));
/** The request body for: Skip subscription cycle. */
export type SkipMeSubscriptionCycleRequestInput = ConfigurationVersionRequestInput;
/** The request body for: Skip subscription cycle. */
export type SkipSubscriptionCycleRequest = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Who asked for the skip: buyer, merchant, or integration. Defaults to merchant. Attribution
     * only; this does not apply the store's buyer limits. To enforce them, use a customer session
     * on POST /v1/me/subscriptions/{subscription_id}/skip-cycle. Flint's skip email says the buyer
     * skipped for buyer, and that the store skipped otherwise. Default: "merchant". Value enum:
     * "buyer", "merchant", "integration".
     */
    "initiated_by"?: "buyer" | "merchant" | "integration" | (string & {});
};
/** The request body for: Skip subscription cycle. */
export type SkipSubscriptionCycleRequestInput = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Who asked for the skip: buyer, merchant, or integration. Defaults to merchant. Attribution
     * only; this does not apply the store's buyer limits. To enforce them, use a customer session
     * on POST /v1/me/subscriptions/{subscription_id}/skip-cycle. Flint's skip email says the buyer
     * skipped for buyer, and that the store skipped otherwise. Default: "merchant". Value enum:
     * "buyer", "merchant", "integration".
     */
    "initiated_by"?: "buyer" | "merchant" | "integration";
};
/**
 * A fixed allocation referencing a read-only reversal nested in a payment split. This reference
 * has no independent lifecycle or write routes.
 */
export type SplitReversalReference = {
    /**
     * The amount fixed at allocation, unchanged by recovery or reinstatement. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /** The split whose seller share was allocated. Example: "psplit_01KEZF7C00Y5HA4Z8D4KRA07K8". */
    "payment_split_id": string;
    /**
     * The reversal in PaymentSplit.reversals that records recovery status. Example:
     * "psrev_01KEZF7C00XC1HA7S8YCQJDBDM".
     */
    "payment_split_reversal_id": string;
};
export type SplitReversalReferencePreviousAttributes = {
    /**
     * The amount fixed at allocation, unchanged by recovery or reinstatement. anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The split whose seller share was allocated. anyOf[1] (Value): string. The split whose seller
     * share was allocated. Example: "psplit_01KEZF7C00Y5HA4Z8D4KRA07K8". anyOf[2] (Value): null.
     */
    "payment_split_id"?: ((string) | (null));
    /**
     * The reversal in PaymentSplit.reversals that records recovery status. anyOf[1] (Value):
     * string. The reversal in PaymentSplit.reversals that records recovery status. Example:
     * "psrev_01KEZF7C00XC1HA7S8YCQJDBDM". anyOf[2] (Value): null.
     */
    "payment_split_reversal_id"?: ((string) | (null));
};
/** The seller amount to take back from one eligible payment split when creating a refund. */
export type SplitReversalRequest = {
    /**
     * Positive seller amount to take back, in the payment's currency. Monetary amount represented
     * as integer minor units plus an ISO 4217 currency code. amount (Required): integer string.
     * Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum:
     * 1. Amount in the currency's minor unit, such as cents for USD. Use an integer string
     * (decimal digits), not a floating-point number. Format: int64. minimum: 0. currency
     * (Required): string. Three-letter uppercase ISO 4217 currency code for this amount, such as
     * USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     */
    "amount_money": ({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 1.
         */
        "amount"?: `${bigint}`;
    })
        & (Exclude<MoneyValue & object, readonly unknown[]>);
    /**
     * An eligible split on a payment this refund covers. Each split may appear once. minLength: 1.
     * pattern: ^psplit_[0-9A-HJKMNP-TV-Z]{26}$. Example: "psplit_01KEZF7C00Y5HA4Z8D4KRA07K8".
     */
    "payment_split_id": string;
};
/** The seller amount to take back from one eligible payment split when creating a refund. */
export type SplitReversalRequestInput = {
    /**
     * Positive seller amount to take back, in the payment's currency. Monetary amount represented
     * as integer minor units plus an ISO 4217 currency code. amount (Required): integer string.
     * Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum:
     * 1. Amount in the currency's minor unit, such as cents for USD. Use an integer string
     * (decimal digits), not a floating-point number. Format: int64. minimum: 0. currency
     * (Required): string. Three-letter uppercase ISO 4217 currency code for this amount, such as
     * USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     */
    "amount_money": ({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 1.
         */
        "amount"?: `${bigint}` | bigint;
    })
        & (Exclude<MoneyValueInput & object, readonly unknown[]>);
    /**
     * An eligible split on a payment this refund covers. Each split may appear once. minLength: 1.
     * pattern: ^psplit_[0-9A-HJKMNP-TV-Z]{26}$. Example: "psplit_01KEZF7C00Y5HA4Z8D4KRA07K8".
     */
    "payment_split_id": string;
};
/** Starts fulfillment work. */
export type StartFulfillmentRequestInput = AcceptFulfillmentRequestInput;
/** Stripe's current decision about the card statement name. */
export type StatementDescriptorStatus = {
    /** Stripe's refusal reason in plain language. `null` when status is accepted or pending. */
    "reason": string | null;
    /**
     * accepted when Stripe has no outstanding descriptor requirement, rejected when Stripe reports
     * a refusal, or pending while a change or review is unresolved. Value enum: "accepted",
     * "rejected", "pending".
     */
    "status": "accepted" | "rejected" | "pending" | (string & {});
};
/**
 * Client authority for the named Stripe object. The payload names the Stripe.js call and carries
 * its client secret.
 */
export type StripeClientAuthority = {
    /** Stripe client secret for the named PaymentIntent or SetupIntent. */
    "client_secret": string;
    /**
     * Stripe.js operation to perform now. Use handle_next_action to complete issuer authentication
     * after Flint confirms the card setup. Value enum: "confirm_payment", "confirm_setup",
     * "handle_next_action".
     */
    "stripe_js_call": "confirm_payment" | "confirm_setup" | "handle_next_action" | (string & {});
};
/**
 * Stripe.js setup authority returned while saving a payment method. Follow its stripe_js_call now.
 * setup_collection is guidance instead and never carries a secret.
 */
export type StripeClientSetup = {
    /**
     * Stripe.js initialization context and the SetupIntent authority for saving the payment
     * method. Stripe.js initialization context and SetupIntent setup authority.
     */
    "stripe"?: StripeClientSetupStripe;
};
/** Stripe.js initialization context and SetupIntent setup authority. */
export type StripeClientSetupStripe = {
    /**
     * Stripe connected account ID to pass as stripeAccount when initializing Stripe.js. Example:
     * "acct_1234567890".
     */
    "account_id"?: string;
    /**
     * Stripe publishable key for the active Flint payment mode; use this with account_id when
     * loading Stripe.js.
     */
    "publishable_key"?: string;
    /**
     * One-time authority for the Stripe SetupIntent: its client secret and the Stripe.js call to
     * make with it. Client authority for the named Stripe object. The payload names the Stripe.js
     * call and carries its client secret.
     */
    "setup_intent"?: StripeClientAuthority;
};
/**
 * Stripe initialization context plus one flow-specific authority object. Exactly one of
 * payment_intent, setup_intent, or terminal_payment_intent is present.
 */
export type StripePaymentClientAction = ({
    /**
     * Stripe connected account ID to pass as stripeAccount when initializing Stripe.js. Null when
     * the payment has splits: initialize Stripe.js with publishable_key alone and omit
     * stripeAccount. The Terminal SDK ignores this field. Example: "acct_1234567890".
     */
    "account_id": string | null;
    /**
     * The collecting merchant's Stripe account for a payment on Flint's Stripe account. It
     * identifies the settlement account, not the Stripe.js account. Do not pass it as
     * stripeAccount or to handleNextAction.
     */
    "on_behalf_of"?: string;
    /**
     * PaymentIntent authority for an order payment authentication action. The client action for a
     * Stripe payment intent: the client secret to pass to Stripe.js `handleNextAction`.
     */
    "payment_intent"?: StripeSetupIntentClientAction;
    /**
     * Stripe publishable key for the active Flint payment mode; use this with account_id when
     * loading Stripe.js. The Terminal SDK ignores this field.
     */
    "publishable_key": string;
    /**
     * SetupIntent authority for a saved-payment-method authentication action. The client action
     * for a Stripe setup intent: the client secret to pass to Stripe.js `handleNextAction`.
     */
    "setup_intent"?: StripeSetupIntentClientAction;
    /**
     * Card-present PaymentIntent authority for the Stripe Terminal SDK on a connected Tap to Pay
     * reader. Authority to collect and confirm a card-present payment with the Stripe Terminal SDK
     * on the connected Tap to Pay reader.
     */
    "terminal_payment_intent"?: StripeTerminalPaymentIntentClientAction;
});
export type StripePaymentClientActionPreviousAttributes = ({
    /**
     * Stripe connected account ID to pass as stripeAccount when initializing Stripe.js. Null when
     * the payment has splits: initialize Stripe.js with publishable_key alone and omit
     * stripeAccount. The Terminal SDK ignores this field. anyOf[1] (Value): string. Stripe
     * connected account ID to pass as stripeAccount when initializing Stripe.js. Null when the
     * payment has splits: initialize Stripe.js with publishable_key alone and omit stripeAccount.
     * The Terminal SDK ignores this field. Example: "acct_1234567890". anyOf[2] (Value): null.
     */
    "account_id"?: ((string) | (null));
    /**
     * The collecting merchant's Stripe account for a payment on Flint's Stripe account. It
     * identifies the settlement account, not the Stripe.js account. Do not pass it as
     * stripeAccount or to handleNextAction. anyOf[1] (Value): string. The collecting merchant's
     * Stripe account for a payment on Flint's Stripe account. It identifies the settlement
     * account, not the Stripe.js account. Do not pass it as stripeAccount or to handleNextAction.
     * anyOf[2] (Value): null.
     */
    "on_behalf_of"?: ((string) | (null));
    /**
     * PaymentIntent authority for an order payment authentication action. anyOf[1] (Value): {@link
     * StripeSetupIntentClientActionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "payment_intent"?: ((StripeSetupIntentClientActionPreviousAttributes) | (null));
    /**
     * Stripe publishable key for the active Flint payment mode; use this with account_id when
     * loading Stripe.js. The Terminal SDK ignores this field. anyOf[1] (Value): string. Stripe
     * publishable key for the active Flint payment mode; use this with account_id when loading
     * Stripe.js. The Terminal SDK ignores this field. anyOf[2] (Value): null.
     */
    "publishable_key"?: ((string) | (null));
    /**
     * SetupIntent authority for a saved-payment-method authentication action. anyOf[1] (Value):
     * {@link StripeSetupIntentClientActionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "setup_intent"?: ((StripeSetupIntentClientActionPreviousAttributes) | (null));
    /**
     * Card-present PaymentIntent authority for the Stripe Terminal SDK on a connected Tap to Pay
     * reader. anyOf[1] (Value): {@link StripeTerminalPaymentIntentClientActionPreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "terminal_payment_intent"?: ((StripeTerminalPaymentIntentClientActionPreviousAttributes) | (null));
});
/**
 * The client action for a Stripe setup intent: the client secret to pass to Stripe.js
 * `handleNextAction`.
 */
export type StripeSetupIntentClientAction = {
    /** SetupIntent client secret to pass to Stripe.js handleNextAction. */
    "client_secret": string;
    /**
     * Stripe.js operation to perform. Today this is handle_next_action. Value enum:
     * "handle_next_action".
     */
    "stripe_js_call": "handle_next_action" | (string & {});
};
export type StripeSetupIntentClientActionPreviousAttributes = {
    /**
     * SetupIntent client secret to pass to Stripe.js handleNextAction. anyOf[1] (Value): string.
     * SetupIntent client secret to pass to Stripe.js handleNextAction. anyOf[2] (Value): null.
     */
    "client_secret"?: ((string) | (null));
    /**
     * Stripe.js operation to perform. Today this is handle_next_action. Value enum:
     * "handle_next_action". anyOf[1] (Value): string. Stripe.js operation to perform. Today this
     * is handle_next_action. Value enum: "handle_next_action". anyOf[2] (Value): null.
     */
    "stripe_js_call"?: (("handle_next_action" | (string & {})) | (null));
};
/**
 * Authority to collect and confirm a card-present payment with the Stripe Terminal SDK on the
 * connected Tap to Pay reader.
 */
export type StripeTerminalPaymentIntentClientAction = {
    /**
     * Card-present PaymentIntent client secret to pass to the Terminal SDK's
     * retrievePaymentIntent, then collect and confirm on the connected Tap to Pay reader.
     */
    "client_secret": string;
    /**
     * Stripe Terminal SDK operation to perform. collect_and_confirm_payment_intent retrieves,
     * collects, and confirms the payment. Value enum: "collect_and_confirm_payment_intent".
     */
    "stripe_terminal_sdk_call": "collect_and_confirm_payment_intent" | (string & {});
};
export type StripeTerminalPaymentIntentClientActionPreviousAttributes = {
    /**
     * Card-present PaymentIntent client secret to pass to the Terminal SDK's
     * retrievePaymentIntent, then collect and confirm on the connected Tap to Pay reader. anyOf[1]
     * (Value): string. Card-present PaymentIntent client secret to pass to the Terminal SDK's
     * retrievePaymentIntent, then collect and confirm on the connected Tap to Pay reader. anyOf[2]
     * (Value): null.
     */
    "client_secret"?: ((string) | (null));
    /**
     * Stripe Terminal SDK operation to perform. collect_and_confirm_payment_intent retrieves,
     * collects, and confirms the payment. Value enum: "collect_and_confirm_payment_intent".
     * anyOf[1] (Value): string. Stripe Terminal SDK operation to perform.
     * collect_and_confirm_payment_intent retrieves, collects, and confirms the payment. Value
     * enum: "collect_and_confirm_payment_intent". anyOf[2] (Value): null.
     */
    "stripe_terminal_sdk_call"?: (("collect_and_confirm_payment_intent" | (string & {})) | (null));
};
/**
 * The subscription offer and billing interval an order line was bought under, with the recurring
 * amount.
 */
export type SubscribedLine = {
    /**
     * Unit of the billing period the line was bought on. Sent with `billing_interval_count`, the
     * pair must be one of the offer's billing interval options. Value enum: "daily", "weekly",
     * "monthly", "yearly".
     */
    "billing_interval": "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /** Number of billing_interval units between charges, from 1 to 365. Format: int32. */
    "billing_interval_count": number;
    /**
     * Line amount for the first renewal, including modifiers and recurring discounts, before
     * shipping and tax. Signup-only discounts are excluded. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "recurring_amount_money"?: MoneyValue;
    /**
     * ID of the subscription offer the line was bought under. Example:
     * "soffer_01KEZF7C00KAA9Y1X1KM70YFAA".
     */
    "subscription_offer_id": string;
};
export type SubscribedLinePreviousAttributes = {
    /**
     * Unit of the billing period the line was bought on. Sent with `billing_interval_count`, the
     * pair must be one of the offer's billing interval options. Value enum: "daily", "weekly",
     * "monthly", "yearly". anyOf[1] (Value): string. Unit of the billing period the line was
     * bought on. Sent with `billing_interval_count`, the pair must be one of the offer's billing
     * interval options. Value enum: "daily", "weekly", "monthly", "yearly". anyOf[2] (Value):
     * null.
     */
    "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
    /**
     * Number of billing_interval units between charges, from 1 to 365. anyOf[1] (Value): integer.
     * Number of billing_interval units between charges, from 1 to 365. Format: int32. anyOf[2]
     * (Value): null.
     */
    "billing_interval_count"?: ((number) | (null));
    /**
     * Line amount for the first renewal, including modifiers and recurring discounts, before
     * shipping and tax. Signup-only discounts are excluded. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "recurring_amount_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * ID of the subscription offer the line was bought under. anyOf[1] (Value): string. ID of the
     * subscription offer the line was bought under. Example: "soffer_01KEZF7C00KAA9Y1X1KM70YFAA".
     * anyOf[2] (Value): null.
     */
    "subscription_offer_id"?: ((string) | (null));
};
/**
 * Makes an order line a subscription purchase, with the subscription offer and billing interval.
 */
export type SubscribedLineRequest = {
    /**
     * Unit of the billing period the line was bought on. Sent with `billing_interval_count`, the
     * pair must be one of the offer's billing interval options. Value enum: "daily", "weekly",
     * "monthly", "yearly".
     */
    "billing_interval": "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /**
     * Number of billing_interval units between charges, from 1 to 365. Format: int32. minimum: 1.
     * maximum: 365.
     */
    "billing_interval_count": number;
    /**
     * Active subscription offer for this catalog variant. minLength: 1. Example:
     * "soffer_01KEZF7C00KAA9Y1X1KM70YFAA".
     */
    "subscription_offer_id": string;
};
/**
 * Makes an order line a subscription purchase, with the subscription offer and billing interval.
 */
export type SubscribedLineRequestModelInput = {
    /**
     * Unit of the billing period the line was bought on. Sent with `billing_interval_count`, the
     * pair must be one of the offer's billing interval options. Value enum: "daily", "weekly",
     * "monthly", "yearly".
     */
    "billing_interval": "daily" | "weekly" | "monthly" | "yearly";
    /**
     * Number of billing_interval units between charges, from 1 to 365. Format: int32. minimum: 1.
     * maximum: 365.
     */
    "billing_interval_count": number;
    /**
     * Active subscription offer for this catalog variant. minLength: 1. Example:
     * "soffer_01KEZF7C00KAA9Y1X1KM70YFAA".
     */
    "subscription_offer_id": string;
};
/** A customer's recurring purchase. */
export type Subscription = {
    /**
     * UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned
     * schedules. Format: int32. minimum: 1. maximum: 31.
     */
    "billing_anchor_day"?: number;
    /**
     * Why billing is delayed, with the first detection time. Flint retries automatically without
     * starting payment recovery. Cleared when billing succeeds, the schedule is replaced, the
     * subscription is paused or canceled, or a card decline starts payment recovery.
     * Customer-session responses use a separate billing_hold shape with a buyer-safe reason. Why
     * subscription billing is delayed, with the time Flint first detected it. A billing hold does
     * not mean the card was declined.
     */
    "billing_hold"?: SubscriptionBillingHold;
    /**
     * How often the subscription bills now. Read with billing_interval_count: monthly with a count
     * of 3 bills quarterly. A change applies from the next renewal that has not been paid;
     * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
     */
    "billing_interval": "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /**
     * Number of billing_interval units between charges. Changes with billing_interval. Format:
     * int32.
     */
    "billing_interval_count": number;
    /**
     * Billing interval and count pairs the subscription can switch to. For a subscription on a
     * plan, they follow the plan's current billing_interval_options. A subscription that came from
     * an offer keeps the pairs the offer had at signup. Prices of lines that ship are per
     * delivery. Each option charges for all deliveries in its period. Changing the interval does
     * not change the per-delivery price. maxItems: 12. uniqueItems: true. [] (Value): {@link
     * SubscriptionIntervalOption}. A billing interval, such as every 2 months, that a plan, offer,
     * or subscription lets buyers choose. Prices of lines that ship are per delivery, and each
     * option charges for all deliveries in its period. Without a delivery cadence there is one
     * delivery per period, so every option bills the same line prices once per period. With a
     * delivery cadence, a longer period bills more deliveries of the lines that ship; other lines
     * bill once per period. For a different price per interval with no delivery cadence, create
     * separate plans.
     */
    "billing_interval_options"?: Array<SubscriptionIntervalOption>;
    /**
     * Who supplies billing dates: flint advances the schedule after each paid renewal; external
     * uses dates you supply. Change it with billing_schedule on PATCH
     * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
     */
    "billing_schedule_owner": "flint" | "external" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "billing_schedule_waiting_started_at"?: string;
    /**
     * True when the subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     */
    "cancel_at_period_end": boolean;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "canceled_at"?: string;
    /**
     * Who asked to cancel, when, and why. Present once a cancellation is requested, whether it
     * takes effect at the end of the billing period or right away. Omitted when no one asked, and
     * removed when a scheduled cancellation is undone. See cancellation_reason for voluntary and
     * payment-related cancellations. The cancellation request behind a scheduled or completed
     * cancellation.
     */
    "cancellation_details"?: SubscriptionCancellationDetails;
    /**
     * Why the subscription is canceled or scheduled to cancel. Uses signup_order_refunded when an
     * automatic inventory refund fully refunds the signup order, end_after_reached when the
     * automatic ending agreement is reached, cancellation_details.requested_by when recorded,
     * payment_failed for other canceled subscriptions without a requester, and other for a
     * scheduled cancellation without a requester. Omitted otherwise. Value enum: "buyer",
     * "merchant", "integration", "payment_failed", "other", "end_after_reached",
     * "signup_order_refunded".
     */
    "cancellation_reason"?: "buyer"
        | "merchant"
        | "integration"
        | "payment_failed"
        | "other"
        | "end_after_reached"
        | "signup_order_refunded"
        | (string & {});
    /**
     * ID of the checkout session that created this subscription. Null when the subscription was
     * created directly or before Flint recorded this link. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "checkout_session_id": string | null;
    /**
     * The signup order's client_reference, copied when Flint creates the subscription. Your server
     * sets this reference when it creates the checkout session or order. For checkout started from
     * a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a
     * claim and verify it before using it to identify the buyer. `null` when no reference was set.
     * Available only to merchant credentials and in webhooks. Always present with merchant
     * credentials. minLength: 1. maxLength: 255.
     */
    "client_reference"?: string | null;
    /**
     * Billing cycles charged so far, including cycles imported with
     * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is this
     * number plus one. Format: uint64. minimum: 0.
     */
    "completed_cycles": number;
    /**
     * When the recorded contract term ends. Does not move when the subscription pauses or changes
     * plan. Flint does not stop the buyer from canceling earlier. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "contract_end_at"?: string;
    /**
     * When the recorded contract term started. Does not move when the subscription pauses or
     * changes plan. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "contract_start_at"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "current_period_end_at"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "current_period_start_at"?: string;
    /**
     * Present only when `expand` includes `customer`; `null` when expanded and there is no related
     * customer. anyOf[1] (Value): {@link ExpandedCustomerSummary}. A customer's summary fields,
     * returned in place of a customer ID when the customer is expanded. anyOf[2] (Value): null.
     */
    "customer"?: ((ExpandedCustomerSummary) | (null));
    /** The customer this subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". */
    "customer_id": string;
    /**
     * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
     * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
     * maximum: 24.
     */
    "deliveries_per_period": number;
    /**
     * Saved delivery preference with the current delivery method display. Write responses use the
     * same display as GET: fixed shipping reflects the current method configuration, and quoted
     * shipping shows the last paid shipping amount when available. A subscription's saved delivery
     * preference: method, destination, recipient, shipping cost, and who last changed it.
     */
    "delivery"?: SubscriptionDelivery;
    /**
     * Current delivery issue that blocks collection. Mutually exclusive with
     * upcoming_delivery_hold. A hold on a subscription's deliveries because its delivery method or
     * destination no longer works, and who can fix it.
     */
    "delivery_hold"?: SubscriptionDeliveryHold;
    /**
     * Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one
     * delivery is made per billing period. Value enum: "daily", "weekly", "monthly", "yearly",
     * null.
     */
    "delivery_interval": "daily" | "weekly" | "monthly" | "yearly" | null | (string & {}) | null;
    /**
     * Number of delivery intervals between deliveries. Null when no separate delivery cadence is
     * set. Format: int32. minimum: 1.
     */
    "delivery_interval_count": number | null;
    /**
     * The fee in the recorded contract terms. Present whenever those terms include a fee. It
     * applies only to a cancellation before contract_end_at. Flint never charges it. Later plan
     * changes do not change this fee. Monetary amount represented as integer minor units plus an
     * ISO 4217 currency code.
     */
    "early_termination_fee_money"?: MoneyValue;
    /**
     * Recorded automatic end condition. Null when no automatic end is set. Cycles count charged
     * billing periods, including imported completed_cycles. Pauses and skips do not use cycles.
     * Already-paid prepaid deliveries continue on their shifted dates, even beyond the end date,
     * and cancellation waits for the last remaining delivery. Skipping defers a delivery without
     * consuming its entitlement. Ending never refunds. anyOf[1] (Value): {@link
     * SubscriptionEndAfter}. The subscription's automatic end condition, measured by charged
     * billing cycles or a saved local calendar date. anyOf[2] (Value): null.
     */
    "end_after": ((SubscriptionEndAfter) | (null) | (unknown));
    /**
     * Projected end under the current schedule and committed plan changes, including an earlier
     * scheduled cancellation. A date limit preserves already-paid entitlement without requiring a
     * future charge schedule. A reached cycle limit uses the last paid period end, or
     * current_period_end_at when no paid history exists; that fallback includes any skip or pause
     * extension. A cycle limit with cycles left needs a future charge schedule unless a known
     * scheduled cancellation determines the end. Paid deliveries extend the end to the last paid
     * delivery when it is later. An indefinite pause with paid deliveries owed makes the end
     * unknown. Null when the end cannot be determined or the subscription is canceled. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "expires_at": string | null;
    /**
     * Caller-owned identifier for this resource in an external system. maxLength: 255. Example:
     * "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Who receives the gift, when this is a gift subscription. customer_id stays the purchaser.
     * Flint clears it when the subscription ends and when the purchaser's data is erased. Null
     * when the subscription isn't a gift. anyOf[1] (Value): {@link SubscriptionGiftRecipient}. Who
     * receives a gift subscription. The customer stays the purchaser, who pays, gets receipts and
     * reminders, and manages the subscription. delivery.recipient stays the ship-to address.
     * anyOf[2] (Value): null.
     */
    "gift_recipient": ((SubscriptionGiftRecipient) | (null));
    /**
     * Present and true when a positive renewal balance remains and the latest failed payment used
     * a different saved card from the one currently bound.
     */
    "has_replacement_renewal_card"?: boolean;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     */
    "idempotency_key": string | null;
    /**
     * Renewal or prepaid delivery waiting for stock. Buyers receive only started_at. A
     * subscription renewal or prepaid delivery waiting for stock.
     */
    "inventory_wait"?: SubscriptionInventoryWait;
    /**
     * True while an active or trialing subscription on an external billing schedule has no next
     * billing date.
     */
    "is_awaiting_billing_schedule"?: boolean;
    /**
     * Latest renewal payment failure while past_due. Omitted when the failed payment used a
     * previous saved card. Buyer responses omit merchant remediation and sensitive decline
     * signals. A summary of why a payment attempt failed, with a normalized error code, a message,
     * the failure time, and remediation.
     */
    "last_payment_error"?: PaymentErrorSummary;
    /**
     * What each renewal bills. Plan edits do not change it. Adding, changing or swapping a line
     * takes that variant's current catalog price, which then stays until the line changes again.
     * [] (Value): {@link SubscriptionLineItem}. An item included in a customer's recurring
     * purchase.
     */
    "line_items": Array<SubscriptionLineItem>;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
     * Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for
     * Flint and are not returned. Writes follow the limits on MetadataInput and
     * MetadataPatchInput; maps written before those limits may not satisfy them.
     */
    "metadata"?: MetadataMap;
    /**
     * The billing date whose payment failed, as an RFC3339 timestamp. Present only while status is
     * past_due. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "missed_billing_at"?: string;
    /**
     * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only
     * while a trialing or active subscription has a billing date and isn't set to cancel at the
     * end of its period. Absent when no renewal is scheduled: a subscription in its final billing
     * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due
     * one reports the failed billing date in missed_billing_at and retries at next_retry_at, an
     * incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to
     * cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "next_billing_at"?: string;
    /**
     * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
     * subscription has an indefinite pause, no delivery is scheduled, or the subscription is
     * canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "next_delivery_at": string | null;
    /**
     * Recorded automatic payment retry time. Null when no retry time is available. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "next_retry_at": string | null;
    /**
     * ID of the latest paid subscription order whose shipment has not been dispatched, including a
     * signup order created by subscription billing. The order keeps its committed delivery
     * destination after preference changes and cancellation. Absent when no such order exists.
     * Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "open_renewal_order_id"?: string;
    /**
     * Unpaid balance of the failed renewal order, including tax, shipping and discounts, after
     * payments and credits. Present only while status is past_due and a positive balance remains.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "outstanding_money"?: MoneyValue;
    /**
     * Why the subscription is paused: merchant for a pause made with your API key or dashboard,
     * buyer for the buyer's own pause, delivery_action_required for a pause during or after a
     * delivery hold, and payment_failed when renewal payment retries ran out and your dunning
     * settings pause the subscription. Omitted when the subscription is not paused. Value enum:
     * "buyer", "delivery_action_required", "merchant", "payment_failed".
     */
    "pause_reason"?: "buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "paused_at"?: string;
    /**
     * The delivery hold that expired and paused the subscription. Null when no stored expiry
     * reason exists, including a manual pause during an active hold, or the subscription is no
     * longer paused for delivery action. anyOf[1] (Value): {@link SubscriptionPausedDeliveryHold}.
     * The delivery hold that expired and paused this subscription. A manual pause during an active
     * hold is not an expiry. This field does not imply a refund. anyOf[2] (Value): null.
     */
    "paused_delivery_hold": ((SubscriptionPausedDeliveryHold) | (null));
    /**
     * The payment link that started this subscription, when there was one. Example:
     * "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     */
    "payment_link_id"?: string;
    /**
     * Present only when `expand` includes `payment_method`; `null` when expanded and there is no
     * related payment method. anyOf[1] (Value): {@link ExpandedPaymentMethodSummary}. A payment
     * method's summary fields, including type, status, and card details, returned when the payment
     * method is expanded. anyOf[2] (Value): null.
     */
    "payment_method"?: ((ExpandedPaymentMethodSummary) | (null));
    /**
     * First charge boundary while no card is bound: the later of trial_end_at and next_billing_at
     * during a trial, or the next billing date for an imported period, even when that cycle's
     * charge is zero. Recomputed when the schedule changes. A trial still without a card at its
     * boundary cancels without an order or payment attempt. At that boundary, an imported
     * subscription with a positive charge that still has no card enters its normal dunning
     * schedule without a payment attempt. For an imported subscription, a zero charge completes
     * the renewal without a card and the deadline advances to the following boundary. Null when a
     * card is bound, collection is not scheduled (paused, canceled, or set to cancel at period
     * end), an active or trialing subscription is in its final end_after cycle, or an external
     * schedule has no known boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "payment_method_due_at": string | null;
    /**
     * Saved payment method used for renewal charges. Null when no card is bound. Bind a card to
     * this subscription with PATCH; changing the customer's default alone does not bind it.
     * Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "payment_method_id": string | null;
    /**
     * The active platform fee rule for the subscription. The rule that sets the platform fee for
     * each payment.
     */
    "platform_fee_rule"?: PlatformFeeRule;
    /**
     * Recurring promotions applying to the next charged cycle. Scheduled attachments are listed in
     * scheduled_promotions. Empty when none apply; signup-only and exhausted promotions are
     * excluded. [] (Value): {@link SubscriptionPromotion}. A recurring promotion applied to a
     * subscription, including its recurrence and remaining discounted cycles.
     */
    "promotions": Array<SubscriptionPromotion>;
    /**
     * Whether this subscription was created to prorate its first anchored paid period. Set at
     * creation and never changes; starting on the anchor day still bills a normal full period.
     */
    "prorate_first_period": boolean;
    /**
     * What one billing period's items cost before discounts, shipping, and tax: each line's price
     * with modifiers, times quantity. It changes when items, quantity, or the plan change; editing
     * the plan doesn't change it. For the next charge, use a subscription preview in next_renewal
     * mode. `null` when a cancellation succeeds but Flint couldn't load the billing snapshot
     * afterward, so the cancel response returns it as null. Retrieve the subscription again to get
     * it. anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. anyOf[2] (Value): null.
     */
    "recurring_subtotal_money": ((MoneyValue) | (null));
    /**
     * Charges left for a cycle limit, bounded by an earlier scheduled cancellation. Null when
     * there is no cycle limit or the subscription is canceled. Format: uint64. minimum: 0.
     */
    "remaining_cycles": number | null;
    /**
     * Paid deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. Format: int32. minimum: 0. maximum: 23.
     */
    "remaining_prepaid_deliveries": number;
    /**
     * When Flint accepted a pending resume request. Set only while paused with a resume Flint has
     * not applied yet. Clears when Flint resumes the subscription or refuses the request. `null`
     * when the subscription isn't paused or no resume request is pending. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "resume_requested_at": string | null;
    /**
     * When the scheduled cancellation takes effect: trial_end_at while trialing,
     * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries extend
     * it to the last paid delivery when it is later. Null when cancel_at_period_end is false or no
     * cancellation time is available. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "scheduled_cancel_at": string | null;
    /**
     * Frozen target terms for the next charged renewal. Null when no plan change is scheduled.
     * Cancel with scheduled_plan_change: null on PATCH; replace through change-plan. anyOf[1]
     * (Value): {@link SubscriptionScheduledPlanChange}. Frozen target terms that apply at the next
     * charged renewal. anyOf[2] (Value): null.
     */
    "scheduled_plan_change": ((SubscriptionScheduledPlanChange) | (null));
    /**
     * Attached promotions whose first_cycle is after the next charged cycle, completed_cycles + 1.
     * Always present; empty when no promotions are scheduled. [] (Value): {@link
     * SubscriptionPromotion}. A recurring promotion applied to a subscription, including its
     * recurrence and remaining discounted cycles.
     */
    "scheduled_promotions": Array<SubscriptionPromotion>;
    /**
     * When a pause with a length (pause_duration_cycles) resumes on its own: that many delivery
     * intervals after paused_at on a prepaid subscription, or billing intervals otherwise. Null
     * when the subscription is not paused or the pause has no length, such as a pause until you
     * resume it or the pause Flint starts when a delivery hold runs out. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "scheduled_resume_at": string | null;
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified. The address where a subscription's service is delivered, with the saved customer
     * address it came from.
     */
    "service_location"?: SubscriptionServiceLocation;
    /**
     * When a scheduled start's first billing period begins. Present only until that first payment
     * succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "starts_at"?: string;
    /**
     * Where the subscription is in its lifecycle. Each value says what it means. Value enum:
     * "trialing", "active", "paused", "past_due", "canceled", "incomplete", "scheduled".
     */
    "status": "trialing"
        | "active"
        | "paused"
        | "past_due"
        | "canceled"
        | "incomplete"
        | "scheduled"
        | (string & {});
    /** Stable identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". */
    "subscription_id": string;
    /**
     * Present only when `expand` includes `subscription_plan`; `null` when expanded and there is
     * no related subscription plan. anyOf[1] (Value): {@link ExpandedSubscriptionPlanSummary}. A
     * subscription plan's summary fields, including name, billing interval, currency, and status,
     * returned when the plan is expanded. anyOf[2] (Value): null.
     */
    "subscription_plan"?: ((ExpandedSubscriptionPlanSummary) | (null));
    /**
     * Subscription plan ID. Omitted when terms_type is subscription_offer. Example:
     * "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id"?: string;
    /**
     * Merchant actions allowed by the subscription's state. A route can still refuse a listed
     * action for a transient reason, such as a renewal already in progress, with its own error.
     * Always present with merchant credentials. [] enum: "cancel", "pause", "resume",
     * "skip_cycle", "renew", "change_plan", "change_quantity". [] (Value): string. Value enum:
     * "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     */
    "supported_actions"?: Array<"cancel"
        | "pause"
        | "resume"
        | "skip_cycle"
        | "renew"
        | "change_plan"
        | "change_quantity"
        | (string & {})>;
    /**
     * The tax the subscription's renewal, setup fee and plan change orders use. `null` when they
     * follow `tax.default_enabled` and `tax.default_calculation` from your settings. Returned only
     * to merchant credentials; omitted for buyer credentials. Always present with merchant
     * credentials. anyOf[1] (Value): {@link SubscriptionTax}. The tax the subscription's renewal,
     * setup fee and plan change orders use. Returned only to merchant credentials; omitted for
     * buyer credentials. anyOf[2] (Value): null.
     */
    "tax"?: ((SubscriptionTax) | (null));
    /**
     * Terms come from the subscription plan in subscription_plan_id, or from subscription offers
     * identified on each offer line by subscription_offer_id. Value enum: "subscription_plan",
     * "subscription_offer".
     */
    "terms_type": "subscription_plan" | "subscription_offer" | (string & {});
    /**
     * ID of the test clock the subscription's customer was created on. The subscription bills at
     * the clock's time. Present only when the customer is on a test clock. Included only in
     * merchant responses and omitted from buyer responses. Example:
     * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     */
    "test_clock_id"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "trial_end_at"?: string;
    /**
     * Delivery issue forecast for the next renewal at renewal_at. Mutually exclusive with
     * delivery_hold. A delivery problem detected for an upcoming renewal that will hold the
     * subscription's delivery, and who can fix it.
     */
    "upcoming_delivery_hold"?: SubscriptionUpcomingDeliveryHold;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Goes up with every change to the subscription, including renewals and other changes Flint
     * makes. Send it as `expected_version` to apply an update only if nothing changed. Format:
     * uint64. minimum: 0.
     */
    "version": number;
};
export type SubscriptionActivatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookSubscription;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "billing_anchor_day"?: ((number) | (null));
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            "billing_interval_count"?: ((number) | (null));
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            "cancel_at_period_end"?: ((boolean) | (null));
            "canceled_at"?: ((string) | (null));
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            "checkout_session_id"?: ((string) | (null));
            "client_reference"?: ((string) | (null));
            "completed_cycles"?: ((number) | (null));
            "contract_end_at"?: ((string) | (null));
            "contract_start_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "current_period_end_at"?: ((string) | (null));
            "current_period_start_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deliveries_per_period"?: ((number) | (null));
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            "delivery_interval_count"?: ((number) | (null));
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            "expires_at"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            "has_replacement_renewal_card"?: ((boolean) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "missed_billing_at"?: ((string) | (null));
            "next_billing_at"?: ((string) | (null));
            "next_delivery_at"?: ((string) | (null));
            "next_retry_at"?: ((string) | (null));
            "open_renewal_order_id"?: ((string) | (null));
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            "paused_at"?: ((string) | (null));
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            "payment_method_due_at"?: ((string) | (null));
            "payment_method_id"?: ((string) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "prorate_first_period"?: ((boolean) | (null));
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            "remaining_cycles"?: ((number) | (null));
            "remaining_prepaid_deliveries"?: ((number) | (null));
            "resume_requested_at"?: ((string) | (null));
            "scheduled_cancel_at"?: ((string) | (null));
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "scheduled_resume_at"?: ((string) | (null));
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            "starts_at"?: ((string) | (null));
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            "test_clock_id"?: ((string) | (null));
            "trial_end_at"?: ((string) | (null));
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "subscription.activated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookSubscription;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "billing_anchor_day"?: ((number) | (null));
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            "billing_interval_count"?: ((number) | (null));
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            "cancel_at_period_end"?: ((boolean) | (null));
            "canceled_at"?: ((string) | (null));
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            "checkout_session_id"?: ((string) | (null));
            "client_reference"?: ((string) | (null));
            "completed_cycles"?: ((number) | (null));
            "contract_end_at"?: ((string) | (null));
            "contract_start_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "current_period_end_at"?: ((string) | (null));
            "current_period_start_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deliveries_per_period"?: ((number) | (null));
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            "delivery_interval_count"?: ((number) | (null));
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            "expires_at"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            "has_replacement_renewal_card"?: ((boolean) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "missed_billing_at"?: ((string) | (null));
            "next_billing_at"?: ((string) | (null));
            "next_delivery_at"?: ((string) | (null));
            "next_retry_at"?: ((string) | (null));
            "open_renewal_order_id"?: ((string) | (null));
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            "paused_at"?: ((string) | (null));
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            "payment_method_due_at"?: ((string) | (null));
            "payment_method_id"?: ((string) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "prorate_first_period"?: ((boolean) | (null));
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            "remaining_cycles"?: ((number) | (null));
            "remaining_prepaid_deliveries"?: ((number) | (null));
            "resume_requested_at"?: ((string) | (null));
            "scheduled_cancel_at"?: ((string) | (null));
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "scheduled_resume_at"?: ((string) | (null));
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            "starts_at"?: ((string) | (null));
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            "test_clock_id"?: ((string) | (null));
            "trial_end_at"?: ((string) | (null));
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "subscription.activated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "subscription.activated";
});
/**
 * The `subscription.activated` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type SubscriptionActivatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookSubscription}. The resource snapshot, without
     * expansions. Webhooks omit no additional fields. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.billing_anchor_day (Optional): integer
     * or null. UTC day of the month used for monthly and yearly billing. Applies only to
     * Flint-owned schedules. previous_attributes.billing_anchor_day.anyOf[1] (Value): integer. UTC
     * day of the month used for monthly and yearly billing. Applies only to Flint-owned schedules.
     * Format: int32. minimum: 1. maximum: 31. previous_attributes.billing_anchor_day.anyOf[2]
     * (Value): null. previous_attributes.billing_hold (Optional): {@link
     * SubscriptionBillingHoldPreviousAttributes} or null. Why billing is delayed, with the first
     * detection time. Flint retries automatically without starting payment recovery. Cleared when
     * billing succeeds, the schedule is replaced, the subscription is paused or canceled, or a
     * card decline starts payment recovery. Customer-session responses use a separate billing_hold
     * shape with a buyer-safe reason. previous_attributes.billing_hold.anyOf[1] (Value): {@link
     * SubscriptionBillingHoldPreviousAttributes}. previous_attributes.billing_hold.anyOf[2]
     * (Value): null. previous_attributes.billing_interval (Optional): string or null. How often
     * the subscription bills now. Read with billing_interval_count: monthly with a count of 3
     * bills quarterly. A change applies from the next renewal that has not been paid;
     * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[1] (Value): string. How often the subscription
     * bills now. Read with billing_interval_count: monthly with a count of 3 bills quarterly. A
     * change applies from the next renewal that has not been paid; next_billing_at does not move.
     * Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_count (Optional): integer or null. Number of
     * billing_interval units between charges. Changes with billing_interval.
     * previous_attributes.billing_interval_count.anyOf[1] (Value): integer. Number of
     * billing_interval units between charges. Changes with billing_interval. Format: int32.
     * previous_attributes.billing_interval_count.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_options (Optional): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * previous_attributes.billing_interval_options.anyOf[1] (Value): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * maxItems: 12. uniqueItems: true. previous_attributes.billing_interval_options.anyOf[1][]
     * (Value): {@link SubscriptionIntervalOptionPreviousAttributes}.
     * previous_attributes.billing_interval_options.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_owner (Optional): string or null. Who supplies billing
     * dates: flint advances the schedule after each paid renewal; external uses dates you supply.
     * Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}. Value enum:
     * "flint", "external". previous_attributes.billing_schedule_owner.anyOf[1] (Value): string.
     * Who supplies billing dates: flint advances the schedule after each paid renewal; external
     * uses dates you supply. Change it with billing_schedule on PATCH
     * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
     * previous_attributes.billing_schedule_owner.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_waiting_started_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.billing_schedule_waiting_started_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.billing_schedule_waiting_started_at.anyOf[2] (Value): null.
     * previous_attributes.cancel_at_period_end (Optional): boolean or null. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[1] (Value): boolean. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[2] (Value): null.
     * previous_attributes.canceled_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.canceled_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.canceled_at.anyOf[2]
     * (Value): null. previous_attributes.cancellation_details (Optional): {@link
     * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when, and
     * why. Present once a cancellation is requested, whether it takes effect at the end of the
     * billing period or right away. Omitted when no one asked, and removed when a scheduled
     * cancellation is undone. See cancellation_reason for voluntary and payment-related
     * cancellations. previous_attributes.cancellation_details.anyOf[1] (Value): {@link
     * SubscriptionCancellationDetailsPreviousAttributes}.
     * previous_attributes.cancellation_details.anyOf[2] (Value): null.
     * previous_attributes.cancellation_reason (Optional): string or null. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[1] (Value): string. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_id (Optional): string or null. ID of the checkout
     * session that created this subscription. Null when the subscription was created directly or
     * before Flint recorded this link. previous_attributes.checkout_session_id.anyOf[1] (Value):
     * string. ID of the checkout session that created this subscription. Null when the
     * subscription was created directly or before Flint recorded this link. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_id.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * minLength: 1. maxLength: 255. previous_attributes.client_reference.anyOf[2] (Value): null.
     * previous_attributes.completed_cycles (Optional): integer or null. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one.
     * previous_attributes.completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
     * previous_attributes.completed_cycles.anyOf[2] (Value): null.
     * previous_attributes.contract_end_at (Optional): string or null. When the recorded contract
     * term ends. Does not move when the subscription pauses or changes plan. Flint does not stop
     * the buyer from canceling earlier. previous_attributes.contract_end_at.anyOf[1] (Value):
     * string. When the recorded contract term ends. Does not move when the subscription pauses or
     * changes plan. Flint does not stop the buyer from canceling earlier. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_end_at.anyOf[2] (Value): null.
     * previous_attributes.contract_start_at (Optional): string or null. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan.
     * previous_attributes.contract_start_at.anyOf[1] (Value): string. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_start_at.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.current_period_end_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.current_period_end_at.anyOf[1] (Value): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_end_at.anyOf[2] (Value): null.
     * previous_attributes.current_period_start_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_start_at.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Present only when `expand` includes `customer`; `null` when expanded and there is
     * no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The customer this
     * subscription bills. previous_attributes.customer_id.anyOf[1] (Value): string. The customer
     * this subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deliveries_per_period (Optional): integer or null. Deliveries paid for
     * by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of
     * lines that ship are per delivery. previous_attributes.deliveries_per_period.anyOf[1]
     * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when no
     * separate delivery cadence is set. Prices of lines that ship are per delivery. Format: int32.
     * minimum: 1. maximum: 24. previous_attributes.deliveries_per_period.anyOf[2] (Value): null.
     * previous_attributes.delivery (Optional): {@link SubscriptionDeliveryPreviousAttributes} or
     * null. Saved delivery preference with the current delivery method display. Write responses
     * use the same display as GET: fixed shipping reflects the current method configuration, and
     * quoted shipping shows the last paid shipping amount when available.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * SubscriptionDeliveryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_hold (Optional): {@link
     * SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery issue that blocks
     * collection. Mutually exclusive with upcoming_delivery_hold.
     * previous_attributes.delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionDeliveryHoldPreviousAttributes}. previous_attributes.delivery_hold.anyOf[2]
     * (Value): null. previous_attributes.delivery_interval (Optional): string or null. Delivery
     * cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is
     * made per billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
     * the plan. Null when no separate delivery cadence is set; one delivery is made per billing
     * period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[2] (Value): null.
     * previous_attributes.delivery_interval_count (Optional): integer or null. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set.
     * previous_attributes.delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set. Format: int32.
     * minimum: 1. previous_attributes.delivery_interval_count.anyOf[2] (Value): null.
     * previous_attributes.early_termination_fee_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. The fee in the recorded contract terms. Present
     * whenever those terms include a fee. It applies only to a cancellation before
     * contract_end_at. Flint never charges it. Later plan changes do not change this fee.
     * previous_attributes.early_termination_fee_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.early_termination_fee_money.anyOf[2]
     * (Value): null. previous_attributes.end_after (Optional): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null) or null. Recorded automatic end condition.
     * Null when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1] (Value): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic end condition. Null
     * when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1].anyOf[1] (Value): {@link
     * SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end condition,
     * measured by charged billing cycles or a saved local calendar date.
     * previous_attributes.end_after.anyOf[1].anyOf[2] (Value): null.
     * previous_attributes.end_after.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Projected end under the current schedule and committed plan
     * changes, including an earlier scheduled cancellation. A date limit preserves already-paid
     * entitlement without requiring a future charge schedule. A reached cycle limit uses the last
     * paid period end, or current_period_end_at when no paid history exists; that fallback
     * includes any skip or pause extension. A cycle limit with cycles left needs a future charge
     * schedule unless a known scheduled cancellation determines the end. Paid deliveries extend
     * the end to the last paid delivery when it is later. An indefinite pause with paid deliveries
     * owed makes the end unknown. Null when the end cannot be determined or the subscription is
     * canceled. previous_attributes.expires_at.anyOf[1] (Value): string. Projected end under the
     * current schedule and committed plan changes, including an earlier scheduled cancellation. A
     * date limit preserves already-paid entitlement without requiring a future charge schedule. A
     * reached cycle limit uses the last paid period end, or current_period_end_at when no paid
     * history exists; that fallback includes any skip or pause extension. A cycle limit with
     * cycles left needs a future charge schedule unless a known scheduled cancellation determines
     * the end. Paid deliveries extend the end to the last paid delivery when it is later. An
     * indefinite pause with paid deliveries owed makes the end unknown. Null when the end cannot
     * be determined or the subscription is canceled. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.expires_at.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.gift_recipient (Optional): {@link
     * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this is a
     * gift subscription. customer_id stays the purchaser. Flint clears it when the subscription
     * ends and when the purchaser's data is erased. Null when the subscription isn't a gift.
     * previous_attributes.gift_recipient.anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientPreviousAttributes}. previous_attributes.gift_recipient.anyOf[2]
     * (Value): null. previous_attributes.has_replacement_renewal_card (Optional): boolean or null.
     * Present and true when a positive renewal balance remains and the latest failed payment used
     * a different saved card from the one currently bound.
     * previous_attributes.has_replacement_renewal_card.anyOf[1] (Value): boolean. Present and true
     * when a positive renewal balance remains and the latest failed payment used a different saved
     * card from the one currently bound. previous_attributes.has_replacement_renewal_card.anyOf[2]
     * (Value): null. previous_attributes.idempotency_key (Optional): string or null. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null.
     * previous_attributes.inventory_wait (Optional): {@link
     * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery waiting
     * for stock. Buyers receive only started_at. previous_attributes.inventory_wait.anyOf[1]
     * (Value): {@link SubscriptionInventoryWaitPreviousAttributes}.
     * previous_attributes.inventory_wait.anyOf[2] (Value): null.
     * previous_attributes.is_awaiting_billing_schedule (Optional): boolean or null. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure while
     * past_due. Omitted when the failed payment used a previous saved card. Buyer responses omit
     * merchant remediation and sensitive decline signals.
     * previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.line_items (Optional): Array of {@link
     * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do not
     * change it. Adding, changing or swapping a line takes that variant's current catalog price,
     * which then stays until the line changes again. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills.
     * Plan edits do not change it. Adding, changing or swapping a line takes that variant's
     * current catalog price, which then stays until the line changes again.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * SubscriptionLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. ID of the merchant this
     * resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the
     * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.missed_billing_at (Optional): string or null. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due.
     * previous_attributes.missed_billing_at.anyOf[1] (Value): string. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.missed_billing_at.anyOf[2]
     * (Value): null. previous_attributes.next_billing_at (Optional): string or null. When Flint
     * next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
     * trialing or active subscription has a billing date and isn't set to cancel at the end of its
     * period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends
     * at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports
     * the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one
     * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
     * scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. previous_attributes.next_billing_at.anyOf[1] (Value): string.
     * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only
     * while a trialing or active subscription has a billing date and isn't set to cancel at the
     * end of its period. Absent when no renewal is scheduled: a subscription in its final billing
     * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due
     * one reports the failed billing date in missed_billing_at and retries at next_retry_at, an
     * incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to
     * cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.next_billing_at.anyOf[2] (Value): null.
     * previous_attributes.next_delivery_at (Optional): string or null. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled.
     * previous_attributes.next_delivery_at.anyOf[1] (Value): string. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.next_delivery_at.anyOf[2]
     * (Value): null. previous_attributes.next_retry_at (Optional): string or null. Recorded
     * automatic payment retry time. Null when no retry time is available.
     * previous_attributes.next_retry_at.anyOf[1] (Value): string. Recorded automatic payment retry
     * time. Null when no retry time is available. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.next_retry_at.anyOf[2] (Value): null.
     * previous_attributes.open_renewal_order_id (Optional): string or null. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists.
     * previous_attributes.open_renewal_order_id.anyOf[1] (Value): string. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.open_renewal_order_id.anyOf[2]
     * (Value): null. previous_attributes.outstanding_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Unpaid balance of the failed renewal order, including
     * tax, shipping and discounts, after payments and credits. Present only while status is
     * past_due and a positive balance remains. previous_attributes.outstanding_money.anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.outstanding_money.anyOf[2] (Value): null.
     * previous_attributes.pause_reason (Optional): string or null. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[1] (Value): string. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[2] (Value): null. previous_attributes.paused_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.paused_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.paused_at.anyOf[2] (Value): null.
     * previous_attributes.paused_delivery_hold (Optional): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that expired
     * and paused the subscription. Null when no stored expiry reason exists, including a manual
     * pause during an active hold, or the subscription is no longer paused for delivery action.
     * previous_attributes.paused_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes}.
     * previous_attributes.paused_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The payment link that
     * started this subscription, when there was one. previous_attributes.payment_link_id.anyOf[1]
     * (Value): string. The payment link that started this subscription, when there was one.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_method (Optional): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_method`; `null` when expanded and there is no related payment method.
     * previous_attributes.payment_method.anyOf[1] (Value): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes}. previous_attributes.payment_method.anyOf[2]
     * (Value): null. previous_attributes.payment_method_due_at (Optional): string or null. First
     * charge boundary while no card is bound: the later of trial_end_at and next_billing_at during
     * a trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. previous_attributes.payment_method_due_at.anyOf[1] (Value): string. First charge
     * boundary while no card is bound: the later of trial_end_at and next_billing_at during a
     * trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.payment_method_due_at.anyOf[2] (Value): null.
     * previous_attributes.payment_method_id (Optional): string or null. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". previous_attributes.payment_method_id.anyOf[2] (Value):
     * null. previous_attributes.platform_fee_rule (Optional): {@link
     * PlatformFeeRulePreviousAttributes} or null. The active platform fee rule for the
     * subscription. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Recurring promotions applying to the next
     * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
     * apply; signup-only and exhausted promotions are excluded.
     * previous_attributes.promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next charged
     * cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none apply;
     * signup-only and exhausted promotions are excluded. previous_attributes.promotions.anyOf[1][]
     * (Value): {@link SubscriptionPromotionPreviousAttributes}.
     * previous_attributes.promotions.anyOf[2] (Value): null.
     * previous_attributes.prorate_first_period (Optional): boolean or null. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[1] (Value): boolean. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[2] (Value): null.
     * previous_attributes.recurring_subtotal_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. What one billing period's items cost before
     * discounts, shipping, and tax: each line's price with modifiers, times quantity. It changes
     * when items, quantity, or the plan change; editing the plan doesn't change it. For the next
     * charge, use a subscription preview in next_renewal mode. `null` when a cancellation succeeds
     * but Flint couldn't load the billing snapshot afterward, so the cancel response returns it as
     * null. Retrieve the subscription again to get it.
     * previous_attributes.recurring_subtotal_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.recurring_subtotal_money.anyOf[2]
     * (Value): null. previous_attributes.remaining_cycles (Optional): integer or null. Charges
     * left for a cycle limit, bounded by an earlier scheduled cancellation. Null when there is no
     * cycle limit or the subscription is canceled. previous_attributes.remaining_cycles.anyOf[1]
     * (Value): integer. Charges left for a cycle limit, bounded by an earlier scheduled
     * cancellation. Null when there is no cycle limit or the subscription is canceled. Format:
     * uint64. minimum: 0. previous_attributes.remaining_cycles.anyOf[2] (Value): null.
     * previous_attributes.remaining_prepaid_deliveries (Optional): integer or null. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. previous_attributes.remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. Format: int32. minimum: 0. maximum: 23.
     * previous_attributes.remaining_prepaid_deliveries.anyOf[2] (Value): null.
     * previous_attributes.resume_requested_at (Optional): string or null. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending.
     * previous_attributes.resume_requested_at.anyOf[1] (Value): string. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.resume_requested_at.anyOf[2] (Value): null.
     * previous_attributes.scheduled_cancel_at (Optional): string or null. When the scheduled
     * cancellation takes effect: trial_end_at while trialing, current_period_end_at while active,
     * or next_retry_at while past_due. Paid deliveries extend it to the last paid delivery when it
     * is later. Null when cancel_at_period_end is false or no cancellation time is available.
     * previous_attributes.scheduled_cancel_at.anyOf[1] (Value): string. When the scheduled
     * cancellation takes effect: trial_end_at while trialing, current_period_end_at while active,
     * or next_retry_at while past_due. Paid deliveries extend it to the last paid delivery when it
     * is later. Null when cancel_at_period_end is false or no cancellation time is available.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.scheduled_cancel_at.anyOf[2] (Value): null.
     * previous_attributes.scheduled_plan_change (Optional): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the next
     * charged renewal. Null when no plan change is scheduled. Cancel with scheduled_plan_change:
     * null on PATCH; replace through change-plan.
     * previous_attributes.scheduled_plan_change.anyOf[1] (Value): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes}.
     * previous_attributes.scheduled_plan_change.anyOf[2] (Value): null.
     * previous_attributes.scheduled_promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle is
     * after the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
     * are scheduled. previous_attributes.scheduled_promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after the
     * next charged cycle, completed_cycles + 1. Always present; empty when no promotions are
     * scheduled. previous_attributes.scheduled_promotions.anyOf[1][] (Value): {@link
     * SubscriptionPromotionPreviousAttributes}. previous_attributes.scheduled_promotions.anyOf[2]
     * (Value): null. previous_attributes.scheduled_resume_at (Optional): string or null. When a
     * pause with a length (pause_duration_cycles) resumes on its own: that many delivery intervals
     * after paused_at on a prepaid subscription, or billing intervals otherwise. Null when the
     * subscription is not paused or the pause has no length, such as a pause until you resume it
     * or the pause Flint starts when a delivery hold runs out.
     * previous_attributes.scheduled_resume_at.anyOf[1] (Value): string. When a pause with a length
     * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at on
     * a prepaid subscription, or billing intervals otherwise. Null when the subscription is not
     * paused or the pause has no length, such as a pause until you resume it or the pause Flint
     * starts when a delivery hold runs out. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.scheduled_resume_at.anyOf[2] (Value): null.
     * previous_attributes.service_location (Optional): {@link
     * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
     * credential that doesn't act for the customer the buyer verified.
     * previous_attributes.service_location.anyOf[1] (Value): {@link
     * SubscriptionServiceLocationPreviousAttributes}.
     * previous_attributes.service_location.anyOf[2] (Value): null. previous_attributes.starts_at
     * (Optional): string or null. When a scheduled start's first billing period begins. Present
     * only until that first payment succeeds. previous_attributes.starts_at.anyOf[1] (Value):
     * string. When a scheduled start's first billing period begins. Present only until that first
     * payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.starts_at.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Where the subscription is in its lifecycle. Each value says what it means.
     * Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
     * "scheduled". previous_attributes.status.anyOf[1] (Value): string. Where the subscription is
     * in its lifecycle. Each value says what it means. Value enum: "trialing", "active", "paused",
     * "past_due", "canceled", "incomplete", "scheduled". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.subscription_id (Optional): string or null. Stable
     * identifier of the subscription. previous_attributes.subscription_id.anyOf[1] (Value):
     * string. Stable identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
     * includes `subscription_plan`; `null` when expanded and there is no related subscription
     * plan. previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. Subscription plan ID.
     * Omitted when terms_type is subscription_offer.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. Subscription plan ID.
     * Omitted when terms_type is subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     * previous_attributes.subscription_plan_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Merchant actions
     * allowed by the subscription's state. A route can still refuse a listed action for a
     * transient reason, such as a renewal already in progress, with its own error. Always present
     * with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew",
     * "change_plan", "change_quantity". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Merchant actions allowed by the subscription's state. A route can still
     * refuse a listed action for a transient reason, such as a renewal already in progress, with
     * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
     * "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "cancel",
     * "pause", "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.tax
     * (Optional): {@link SubscriptionTaxPreviousAttributes} or null. The tax the subscription's
     * renewal, setup fee and plan change orders use. `null` when they follow `tax.default_enabled`
     * and `tax.default_calculation` from your settings. Returned only to merchant credentials;
     * omitted for buyer credentials. Always present with merchant credentials.
     * previous_attributes.tax.anyOf[1] (Value): {@link SubscriptionTaxPreviousAttributes}.
     * previous_attributes.tax.anyOf[2] (Value): null. previous_attributes.terms_type (Optional):
     * string or null. Terms come from the subscription plan in subscription_plan_id, or from
     * subscription offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[1] (Value):
     * string. Terms come from the subscription plan in subscription_plan_id, or from subscription
     * offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[2] (Value):
     * null. previous_attributes.test_clock_id (Optional): string or null. ID of the test clock the
     * subscription's customer was created on. The subscription bills at the clock's time. Present
     * only when the customer is on a test clock. Included only in merchant responses and omitted
     * from buyer responses. previous_attributes.test_clock_id.anyOf[1] (Value): string. ID of the
     * test clock the subscription's customer was created on. The subscription bills at the clock's
     * time. Present only when the customer is on a test clock. Included only in merchant responses
     * and omitted from buyer responses. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     * previous_attributes.test_clock_id.anyOf[2] (Value): null. previous_attributes.trial_end_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.trial_end_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.trial_end_at.anyOf[2] (Value): null.
     * previous_attributes.upcoming_delivery_hold (Optional): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for the
     * next renewal at renewal_at. Mutually exclusive with delivery_hold.
     * previous_attributes.upcoming_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes}.
     * previous_attributes.upcoming_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Goes up with every change to
     * the subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed.
     * previous_attributes.version.anyOf[1] (Value): integer. Goes up with every change to the
     * subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum: 0.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /** The resource snapshot, without expansions. Webhooks omit no additional fields. */
        "object": WebhookSubscription;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. billing_anchor_day (Optional): integer or null.
         * UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned
         * schedules. billing_anchor_day.anyOf[1] (Value): integer. UTC day of the month used for
         * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
         * minimum: 1. maximum: 31. billing_anchor_day.anyOf[2] (Value): null. billing_hold
         * (Optional): {@link SubscriptionBillingHoldPreviousAttributes} or null. Why billing is
         * delayed, with the first detection time. Flint retries automatically without starting
         * payment recovery. Cleared when billing succeeds, the schedule is replaced, the
         * subscription is paused or canceled, or a card decline starts payment recovery.
         * Customer-session responses use a separate billing_hold shape with a buyer-safe reason.
         * billing_hold.anyOf[1] (Value): {@link SubscriptionBillingHoldPreviousAttributes}.
         * billing_hold.anyOf[2] (Value): null. billing_interval (Optional): string or null. How
         * often the subscription bills now. Read with billing_interval_count: monthly with a count
         * of 3 bills quarterly. A change applies from the next renewal that has not been paid;
         * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
         * billing_interval.anyOf[1] (Value): string. How often the subscription bills now. Read
         * with billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
         * from the next renewal that has not been paid; next_billing_at does not move. Value enum:
         * "daily", "weekly", "monthly", "yearly". billing_interval.anyOf[2] (Value): null.
         * billing_interval_count (Optional): integer or null. Number of billing_interval units
         * between charges. Changes with billing_interval. billing_interval_count.anyOf[1] (Value):
         * integer. Number of billing_interval units between charges. Changes with
         * billing_interval. Format: int32. billing_interval_count.anyOf[2] (Value): null.
         * billing_interval_options (Optional): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs
         * the subscription can switch to. For a subscription on a plan, they follow the plan's
         * current billing_interval_options. A subscription that came from an offer keeps the pairs
         * the offer had at signup. Prices of lines that ship are per delivery. Each option charges
         * for all deliveries in its period. Changing the interval does not change the per-delivery
         * price. billing_interval_options.anyOf[1] (Value): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
         * subscription can switch to. For a subscription on a plan, they follow the plan's current
         * billing_interval_options. A subscription that came from an offer keeps the pairs the
         * offer had at signup. Prices of lines that ship are per delivery. Each option charges for
         * all deliveries in its period. Changing the interval does not change the per-delivery
         * price. maxItems: 12. uniqueItems: true. billing_interval_options.anyOf[1][] (Value):
         * {@link SubscriptionIntervalOptionPreviousAttributes}. billing_interval_options.anyOf[2]
         * (Value): null. billing_schedule_owner (Optional): string or null. Who supplies billing
         * dates: flint advances the schedule after each paid renewal; external uses dates you
         * supply. Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}.
         * Value enum: "flint", "external". billing_schedule_owner.anyOf[1] (Value): string. Who
         * supplies billing dates: flint advances the schedule after each paid renewal; external
         * uses dates you supply. Change it with billing_schedule on PATCH
         * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
         * billing_schedule_owner.anyOf[2] (Value): null. billing_schedule_waiting_started_at
         * (Optional): string or null. RFC3339 timestamp.
         * billing_schedule_waiting_started_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". billing_schedule_waiting_started_at.anyOf[2]
         * (Value): null. cancel_at_period_end (Optional): boolean or null. True when the
         * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[1] (Value): boolean. True when the subscription is
         * scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[2] (Value): null. canceled_at (Optional): string or
         * null. RFC3339 timestamp. canceled_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". canceled_at.anyOf[2] (Value): null.
         * cancellation_details (Optional): {@link
         * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when,
         * and why. Present once a cancellation is requested, whether it takes effect at the end of
         * the billing period or right away. Omitted when no one asked, and removed when a
         * scheduled cancellation is undone. See cancellation_reason for voluntary and
         * payment-related cancellations. cancellation_details.anyOf[1] (Value): {@link
         * SubscriptionCancellationDetailsPreviousAttributes}. cancellation_details.anyOf[2]
         * (Value): null. cancellation_reason (Optional): string or null. Why the subscription is
         * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
         * refund fully refunds the signup order, end_after_reached when the automatic ending
         * agreement is reached, cancellation_details.requested_by when recorded, payment_failed
         * for other canceled subscriptions without a requester, and other for a scheduled
         * cancellation without a requester. Omitted otherwise. Value enum: "buyer", "merchant",
         * "integration", "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[1] (Value): string. Why the subscription is canceled or
         * scheduled to cancel. Uses signup_order_refunded when an automatic inventory refund fully
         * refunds the signup order, end_after_reached when the automatic ending agreement is
         * reached, cancellation_details.requested_by when recorded, payment_failed for other
         * canceled subscriptions without a requester, and other for a scheduled cancellation
         * without a requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
         * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[2] (Value): null. checkout_session_id (Optional): string or
         * null. ID of the checkout session that created this subscription. Null when the
         * subscription was created directly or before Flint recorded this link.
         * checkout_session_id.anyOf[1] (Value): string. ID of the checkout session that created
         * this subscription. Null when the subscription was created directly or before Flint
         * recorded this link. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
         * checkout_session_id.anyOf[2] (Value): null. client_reference (Optional): string or null.
         * The signup order's client_reference, copied when Flint creates the subscription. Your
         * server sets this reference when it creates the checkout session or order. For checkout
         * started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. client_reference.anyOf[1] (Value):
         * string. The signup order's client_reference, copied when Flint creates the subscription.
         * Your server sets this reference when it creates the checkout session or order. For
         * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
         * client_reference.anyOf[2] (Value): null. completed_cycles (Optional): integer or null.
         * Billing cycles charged so far, including cycles imported with
         * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is this
         * number plus one. completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
         * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
         * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
         * completed_cycles.anyOf[2] (Value): null. contract_end_at (Optional): string or null.
         * When the recorded contract term ends. Does not move when the subscription pauses or
         * changes plan. Flint does not stop the buyer from canceling earlier.
         * contract_end_at.anyOf[1] (Value): string. When the recorded contract term ends. Does not
         * move when the subscription pauses or changes plan. Flint does not stop the buyer from
         * canceling earlier. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * contract_end_at.anyOf[2] (Value): null. contract_start_at (Optional): string or null.
         * When the recorded contract term started. Does not move when the subscription pauses or
         * changes plan. contract_start_at.anyOf[1] (Value): string. When the recorded contract
         * term started. Does not move when the subscription pauses or changes plan. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". contract_start_at.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. current_period_end_at (Optional): string or null.
         * RFC3339 timestamp. current_period_end_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". current_period_end_at.anyOf[2]
         * (Value): null. current_period_start_at (Optional): string or null. RFC3339 timestamp.
         * current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". current_period_start_at.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The customer
         * this subscription bills. customer_id.anyOf[1] (Value): string. The customer this
         * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2]
         * (Value): null. deliveries_per_period (Optional): integer or null. Deliveries paid for by
         * one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices
         * of lines that ship are per delivery. deliveries_per_period.anyOf[1] (Value): integer.
         * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
         * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
         * maximum: 24. deliveries_per_period.anyOf[2] (Value): null. delivery (Optional): {@link
         * SubscriptionDeliveryPreviousAttributes} or null. Saved delivery preference with the
         * current delivery method display. Write responses use the same display as GET: fixed
         * shipping reflects the current method configuration, and quoted shipping shows the last
         * paid shipping amount when available. delivery.anyOf[1] (Value): {@link
         * SubscriptionDeliveryPreviousAttributes}. delivery.anyOf[2] (Value): null. delivery_hold
         * (Optional): {@link SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery
         * issue that blocks collection. Mutually exclusive with upcoming_delivery_hold.
         * delivery_hold.anyOf[1] (Value): {@link SubscriptionDeliveryHoldPreviousAttributes}.
         * delivery_hold.anyOf[2] (Value): null. delivery_interval (Optional): string or null.
         * Delivery cadence frozen from the plan. Null when no separate delivery cadence is set;
         * one delivery is made per billing period. Value enum: "daily", "weekly", "monthly",
         * "yearly", null. delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
         * the plan. Null when no separate delivery cadence is set; one delivery is made per
         * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
         * delivery_interval.anyOf[2] (Value): null. delivery_interval_count (Optional): integer or
         * null. Number of delivery intervals between deliveries. Null when no separate delivery
         * cadence is set. delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
         * intervals between deliveries. Null when no separate delivery cadence is set. Format:
         * int32. minimum: 1. delivery_interval_count.anyOf[2] (Value): null.
         * early_termination_fee_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * The fee in the recorded contract terms. Present whenever those terms include a fee. It
         * applies only to a cancellation before contract_end_at. Flint never charges it. Later
         * plan changes do not change this fee. early_termination_fee_money.anyOf[1] (Value):
         * {@link MoneyValuePreviousAttributes}. early_termination_fee_money.anyOf[2] (Value):
         * null. end_after (Optional): ({@link SubscriptionEndAfterPreviousAttributes} or null) or
         * null. Recorded automatic end condition. Null when no automatic end is set. Cycles count
         * charged billing periods, including imported completed_cycles. Pauses and skips do not
         * use cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
         * the end date, and cancellation waits for the last remaining delivery. Skipping defers a
         * delivery without consuming its entitlement. Ending never refunds. end_after.anyOf[1]
         * (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic
         * end condition. Null when no automatic end is set. Cycles count charged billing periods,
         * including imported completed_cycles. Pauses and skips do not use cycles. Already-paid
         * prepaid deliveries continue on their shifted dates, even beyond the end date, and
         * cancellation waits for the last remaining delivery. Skipping defers a delivery without
         * consuming its entitlement. Ending never refunds. end_after.anyOf[1].anyOf[1] (Value):
         * {@link SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end
         * condition, measured by charged billing cycles or a saved local calendar date.
         * end_after.anyOf[1].anyOf[2] (Value): null. end_after.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Projected end under the current schedule and committed plan
         * changes, including an earlier scheduled cancellation. A date limit preserves
         * already-paid entitlement without requiring a future charge schedule. A reached cycle
         * limit uses the last paid period end, or current_period_end_at when no paid history
         * exists; that fallback includes any skip or pause extension. A cycle limit with cycles
         * left needs a future charge schedule unless a known scheduled cancellation determines the
         * end. Paid deliveries extend the end to the last paid delivery when it is later. An
         * indefinite pause with paid deliveries owed makes the end unknown. Null when the end
         * cannot be determined or the subscription is canceled. expires_at.anyOf[1] (Value):
         * string. Projected end under the current schedule and committed plan changes, including
         * an earlier scheduled cancellation. A date limit preserves already-paid entitlement
         * without requiring a future charge schedule. A reached cycle limit uses the last paid
         * period end, or current_period_end_at when no paid history exists; that fallback includes
         * any skip or pause extension. A cycle limit with cycles left needs a future charge
         * schedule unless a known scheduled cancellation determines the end. Paid deliveries
         * extend the end to the last paid delivery when it is later. An indefinite pause with paid
         * deliveries owed makes the end unknown. Null when the end cannot be determined or the
         * subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at.anyOf[2] (Value): null. external_reference_id (Optional): string or null.
         * Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. gift_recipient (Optional): {@link
         * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this
         * is a gift subscription. customer_id stays the purchaser. Flint clears it when the
         * subscription ends and when the purchaser's data is erased. Null when the subscription
         * isn't a gift. gift_recipient.anyOf[1] (Value): {@link
         * SubscriptionGiftRecipientPreviousAttributes}. gift_recipient.anyOf[2] (Value): null.
         * has_replacement_renewal_card (Optional): boolean or null. Present and true when a
         * positive renewal balance remains and the latest failed payment used a different saved
         * card from the one currently bound. has_replacement_renewal_card.anyOf[1] (Value):
         * boolean. Present and true when a positive renewal balance remains and the latest failed
         * payment used a different saved card from the one currently bound.
         * has_replacement_renewal_card.anyOf[2] (Value): null. idempotency_key (Optional): string
         * or null. The Idempotency-Key of the request that created this resource. `null` when that
         * request sent no key, Flint created the resource, the reader isn't the caller that
         * created it (another app install, a buyer, or the merchant reading an app's or buyer's
         * record), or the caller that created an older record is unknown. Filter its list with
         * `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me`
         * responses do not include this field. idempotency_key.anyOf[1] (Value): string. The
         * Idempotency-Key of the request that created this resource. `null` when that request sent
         * no key, Flint created the resource, the reader isn't the caller that created it (another
         * app install, a buyer, or the merchant reading an app's or buyer's record), or the caller
         * that created an older record is unknown. Filter its list with `idempotency_key` to find
         * it. Recorded payloads, including replayed responses and webhook events, can return
         * `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions
         * on routes shared with merchants get `null`. `/v1/me` responses do not include this
         * field. idempotency_key.anyOf[2] (Value): null. inventory_wait (Optional): {@link
         * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery
         * waiting for stock. Buyers receive only started_at. inventory_wait.anyOf[1] (Value):
         * {@link SubscriptionInventoryWaitPreviousAttributes}. inventory_wait.anyOf[2] (Value):
         * null. is_awaiting_billing_schedule (Optional): boolean or null. True while an active or
         * trialing subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an active or trialing
         * subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[2] (Value): null. last_payment_error (Optional):
         * {@link PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure
         * while past_due. Omitted when the failed payment used a previous saved card. Buyer
         * responses omit merchant remediation and sensitive decline signals.
         * last_payment_error.anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
         * last_payment_error.anyOf[2] (Value): null. line_items (Optional): Array of {@link
         * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do
         * not change it. Adding, changing or swapping a line takes that variant's current catalog
         * price, which then stays until the line changes again. line_items.anyOf[1] (Value): Array
         * of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits
         * do not change it. Adding, changing or swapping a line takes that variant's current
         * catalog price, which then stays until the line changes again. line_items.anyOf[1][]
         * (Value): {@link SubscriptionLineItemPreviousAttributes}. line_items.anyOf[2] (Value):
         * null. merchant_id (Optional): string or null. ID of the merchant this resource belongs
         * to. merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. missed_billing_at (Optional): string or
         * null. The billing date whose payment failed, as an RFC3339 timestamp. Present only while
         * status is past_due. missed_billing_at.anyOf[1] (Value): string. The billing date whose
         * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". missed_billing_at.anyOf[2] (Value): null.
         * next_billing_at (Optional): string or null. When Flint next starts a scheduled renewal
         * charge, as an RFC3339 timestamp. Present only while a trialing or active subscription
         * has a billing date and isn't set to cancel at the end of its period. Absent when no
         * renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a
         * paused subscription resumes at scheduled_resume_at, a past_due one reports the failed
         * billing date in missed_billing_at and retries at next_retry_at, an incomplete one
         * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends
         * at scheduled_cancel_at, and an external schedule awaiting a date reports
         * is_awaiting_billing_schedule. next_billing_at.anyOf[1] (Value): string. When Flint next
         * starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
         * trialing or active subscription has a billing date and isn't set to cancel at the end of
         * its period. Absent when no renewal is scheduled: a subscription in its final billing
         * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
         * past_due one reports the failed billing date in missed_billing_at and retries at
         * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at
         * starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule
         * awaiting a date reports is_awaiting_billing_schedule. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". next_billing_at.anyOf[2] (Value): null. next_delivery_at
         * (Optional): string or null. When the next prepaid delivery order is due, shifted by a
         * timed pause. Null when the subscription has an indefinite pause, no delivery is
         * scheduled, or the subscription is canceled. next_delivery_at.anyOf[1] (Value): string.
         * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
         * subscription has an indefinite pause, no delivery is scheduled, or the subscription is
         * canceled. Format: date-time. Example: "2026-08-02T16:00:00Z". next_delivery_at.anyOf[2]
         * (Value): null. next_retry_at (Optional): string or null. Recorded automatic payment
         * retry time. Null when no retry time is available. next_retry_at.anyOf[1] (Value):
         * string. Recorded automatic payment retry time. Null when no retry time is available.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". next_retry_at.anyOf[2] (Value):
         * null. open_renewal_order_id (Optional): string or null. ID of the latest paid
         * subscription order whose shipment has not been dispatched, including a signup order
         * created by subscription billing. The order keeps its committed delivery destination
         * after preference changes and cancellation. Absent when no such order exists.
         * open_renewal_order_id.anyOf[1] (Value): string. ID of the latest paid subscription order
         * whose shipment has not been dispatched, including a signup order created by subscription
         * billing. The order keeps its committed delivery destination after preference changes and
         * cancellation. Absent when no such order exists. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". open_renewal_order_id.anyOf[2] (Value): null.
         * outstanding_money (Optional): {@link MoneyValuePreviousAttributes} or null. Unpaid
         * balance of the failed renewal order, including tax, shipping and discounts, after
         * payments and credits. Present only while status is past_due and a positive balance
         * remains. outstanding_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * outstanding_money.anyOf[2] (Value): null. pause_reason (Optional): string or null. Why
         * the subscription is paused: merchant for a pause made with your API key or dashboard,
         * buyer for the buyer's own pause, delivery_action_required for a pause during or after a
         * delivery hold, and payment_failed when renewal payment retries ran out and your dunning
         * settings pause the subscription. Omitted when the subscription is not paused. Value
         * enum: "buyer", "delivery_action_required", "merchant", "payment_failed".
         * pause_reason.anyOf[1] (Value): string. Why the subscription is paused: merchant for a
         * pause made with your API key or dashboard, buyer for the buyer's own pause,
         * delivery_action_required for a pause during or after a delivery hold, and payment_failed
         * when renewal payment retries ran out and your dunning settings pause the subscription.
         * Omitted when the subscription is not paused. Value enum: "buyer",
         * "delivery_action_required", "merchant", "payment_failed". pause_reason.anyOf[2] (Value):
         * null. paused_at (Optional): string or null. RFC3339 timestamp. paused_at.anyOf[1]
         * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * paused_at.anyOf[2] (Value): null. paused_delivery_hold (Optional): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that
         * expired and paused the subscription. Null when no stored expiry reason exists, including
         * a manual pause during an active hold, or the subscription is no longer paused for
         * delivery action. paused_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes}. paused_delivery_hold.anyOf[2]
         * (Value): null. payment_link_id (Optional): string or null. The payment link that started
         * this subscription, when there was one. payment_link_id.anyOf[1] (Value): string. The
         * payment link that started this subscription, when there was one. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_method
         * (Optional): {@link ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only
         * when `expand` includes `payment_method`; `null` when expanded and there is no related
         * payment method. payment_method.anyOf[1] (Value): {@link
         * ExpandedPaymentMethodSummaryPreviousAttributes}. payment_method.anyOf[2] (Value): null.
         * payment_method_due_at (Optional): string or null. First charge boundary while no card is
         * bound: the later of trial_end_at and next_billing_at during a trial, or the next billing
         * date for an imported period, even when that cycle's charge is zero. Recomputed when the
         * schedule changes. A trial still without a card at its boundary cancels without an order
         * or payment attempt. At that boundary, an imported subscription with a positive charge
         * that still has no card enters its normal dunning schedule without a payment attempt. For
         * an imported subscription, a zero charge completes the renewal without a card and the
         * deadline advances to the following boundary. Null when a card is bound, collection is
         * not scheduled (paused, canceled, or set to cancel at period end), an active or trialing
         * subscription is in its final end_after cycle, or an external schedule has no known
         * boundary. payment_method_due_at.anyOf[1] (Value): string. First charge boundary while no
         * card is bound: the later of trial_end_at and next_billing_at during a trial, or the next
         * billing date for an imported period, even when that cycle's charge is zero. Recomputed
         * when the schedule changes. A trial still without a card at its boundary cancels without
         * an order or payment attempt. At that boundary, an imported subscription with a positive
         * charge that still has no card enters its normal dunning schedule without a payment
         * attempt. For an imported subscription, a zero charge completes the renewal without a
         * card and the deadline advances to the following boundary. Null when a card is bound,
         * collection is not scheduled (paused, canceled, or set to cancel at period end), an
         * active or trialing subscription is in its final end_after cycle, or an external schedule
         * has no known boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * payment_method_due_at.anyOf[2] (Value): null. payment_method_id (Optional): string or
         * null. Saved payment method used for renewal charges. Null when no card is bound. Bind a
         * card to this subscription with PATCH; changing the customer's default alone does not
         * bind it. payment_method_id.anyOf[1] (Value): string. Saved payment method used for
         * renewal charges. Null when no card is bound. Bind a card to this subscription with
         * PATCH; changing the customer's default alone does not bind it. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". payment_method_id.anyOf[2] (Value): null.
         * platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes} or null. The
         * active platform fee rule for the subscription. platform_fee_rule.anyOf[1] (Value):
         * {@link PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null.
         * promotions (Optional): Array of {@link SubscriptionPromotionPreviousAttributes} or null.
         * Recurring promotions applying to the next charged cycle. Scheduled attachments are
         * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
         * promotions are excluded. promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
         * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
         * apply; signup-only and exhausted promotions are excluded. promotions.anyOf[1][] (Value):
         * {@link SubscriptionPromotionPreviousAttributes}. promotions.anyOf[2] (Value): null.
         * prorate_first_period (Optional): boolean or null. Whether this subscription was created
         * to prorate its first anchored paid period. Set at creation and never changes; starting
         * on the anchor day still bills a normal full period. prorate_first_period.anyOf[1]
         * (Value): boolean. Whether this subscription was created to prorate its first anchored
         * paid period. Set at creation and never changes; starting on the anchor day still bills a
         * normal full period. prorate_first_period.anyOf[2] (Value): null.
         * recurring_subtotal_money (Optional): {@link MoneyValuePreviousAttributes} or null. What
         * one billing period's items cost before discounts, shipping, and tax: each line's price
         * with modifiers, times quantity. It changes when items, quantity, or the plan change;
         * editing the plan doesn't change it. For the next charge, use a subscription preview in
         * next_renewal mode. `null` when a cancellation succeeds but Flint couldn't load the
         * billing snapshot afterward, so the cancel response returns it as null. Retrieve the
         * subscription again to get it. recurring_subtotal_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. recurring_subtotal_money.anyOf[2] (Value): null.
         * remaining_cycles (Optional): integer or null. Charges left for a cycle limit, bounded by
         * an earlier scheduled cancellation. Null when there is no cycle limit or the subscription
         * is canceled. remaining_cycles.anyOf[1] (Value): integer. Charges left for a cycle limit,
         * bounded by an earlier scheduled cancellation. Null when there is no cycle limit or the
         * subscription is canceled. Format: uint64. minimum: 0. remaining_cycles.anyOf[2] (Value):
         * null. remaining_prepaid_deliveries (Optional): integer or null. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. Format: int32. minimum: 0. maximum: 23. remaining_prepaid_deliveries.anyOf[2]
         * (Value): null. resume_requested_at (Optional): string or null. When Flint accepted a
         * pending resume request. Set only while paused with a resume Flint has not applied yet.
         * Clears when Flint resumes the subscription or refuses the request. `null` when the
         * subscription isn't paused or no resume request is pending. resume_requested_at.anyOf[1]
         * (Value): string. When Flint accepted a pending resume request. Set only while paused
         * with a resume Flint has not applied yet. Clears when Flint resumes the subscription or
         * refuses the request. `null` when the subscription isn't paused or no resume request is
         * pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * resume_requested_at.anyOf[2] (Value): null. scheduled_cancel_at (Optional): string or
         * null. When the scheduled cancellation takes effect: trial_end_at while trialing,
         * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
         * extend it to the last paid delivery when it is later. Null when cancel_at_period_end is
         * false or no cancellation time is available. scheduled_cancel_at.anyOf[1] (Value):
         * string. When the scheduled cancellation takes effect: trial_end_at while trialing,
         * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
         * extend it to the last paid delivery when it is later. Null when cancel_at_period_end is
         * false or no cancellation time is available. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". scheduled_cancel_at.anyOf[2] (Value): null.
         * scheduled_plan_change (Optional): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the
         * next charged renewal. Null when no plan change is scheduled. Cancel with
         * scheduled_plan_change: null on PATCH; replace through change-plan.
         * scheduled_plan_change.anyOf[1] (Value): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes}. scheduled_plan_change.anyOf[2]
         * (Value): null. scheduled_promotions (Optional): Array of {@link
         * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle
         * is after the next charged cycle, completed_cycles + 1. Always present; empty when no
         * promotions are scheduled. scheduled_promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after
         * the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
         * are scheduled. scheduled_promotions.anyOf[1][] (Value): {@link
         * SubscriptionPromotionPreviousAttributes}. scheduled_promotions.anyOf[2] (Value): null.
         * scheduled_resume_at (Optional): string or null. When a pause with a length
         * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at
         * on a prepaid subscription, or billing intervals otherwise. Null when the subscription is
         * not paused or the pause has no length, such as a pause until you resume it or the pause
         * Flint starts when a delivery hold runs out. scheduled_resume_at.anyOf[1] (Value):
         * string. When a pause with a length (pause_duration_cycles) resumes on its own: that many
         * delivery intervals after paused_at on a prepaid subscription, or billing intervals
         * otherwise. Null when the subscription is not paused or the pause has no length, such as
         * a pause until you resume it or the pause Flint starts when a delivery hold runs out.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". scheduled_resume_at.anyOf[2]
         * (Value): null. service_location (Optional): {@link
         * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
         * credential that doesn't act for the customer the buyer verified.
         * service_location.anyOf[1] (Value): {@link
         * SubscriptionServiceLocationPreviousAttributes}. service_location.anyOf[2] (Value): null.
         * starts_at (Optional): string or null. When a scheduled start's first billing period
         * begins. Present only until that first payment succeeds. starts_at.anyOf[1] (Value):
         * string. When a scheduled start's first billing period begins. Present only until that
         * first payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * starts_at.anyOf[2] (Value): null. status (Optional): string or null. Where the
         * subscription is in its lifecycle. Each value says what it means. Value enum: "trialing",
         * "active", "paused", "past_due", "canceled", "incomplete", "scheduled". status.anyOf[1]
         * (Value): string. Where the subscription is in its lifecycle. Each value says what it
         * means. Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
         * "scheduled". status.anyOf[2] (Value): null. subscription_id (Optional): string or null.
         * Stable identifier of the subscription. subscription_id.anyOf[1] (Value): string. Stable
         * identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
         * subscription_id.anyOf[2] (Value): null. subscription_plan (Optional): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. Subscription plan ID. Omitted
         * when terms_type is subscription_offer. subscription_plan_id.anyOf[1] (Value): string.
         * Subscription plan ID. Omitted when terms_type is subscription_offer. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Merchant actions allowed by the
         * subscription's state. A route can still refuse a listed action for a transient reason,
         * such as a renewal already in progress, with its own error. Always present with merchant
         * credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[1] (Value): Array of string. Merchant actions
         * allowed by the subscription's state. A route can still refuse a listed action for a
         * transient reason, such as a renewal already in progress, with its own error. Always
         * present with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle",
         * "renew", "change_plan", "change_quantity". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * SubscriptionTaxPreviousAttributes} or null. The tax the subscription's renewal, setup
         * fee and plan change orders use. `null` when they follow `tax.default_enabled` and
         * `tax.default_calculation` from your settings. Returned only to merchant credentials;
         * omitted for buyer credentials. Always present with merchant credentials. tax.anyOf[1]
         * (Value): {@link SubscriptionTaxPreviousAttributes}. tax.anyOf[2] (Value): null.
         * terms_type (Optional): string or null. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[1] (Value): string. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[2] (Value): null. test_clock_id (Optional): string or null. ID of the
         * test clock the subscription's customer was created on. The subscription bills at the
         * clock's time. Present only when the customer is on a test clock. Included only in
         * merchant responses and omitted from buyer responses. test_clock_id.anyOf[1] (Value):
         * string. ID of the test clock the subscription's customer was created on. The
         * subscription bills at the clock's time. Present only when the customer is on a test
         * clock. Included only in merchant responses and omitted from buyer responses. Example:
         * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". test_clock_id.anyOf[2] (Value): null. trial_end_at
         * (Optional): string or null. RFC3339 timestamp. trial_end_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * trial_end_at.anyOf[2] (Value): null. upcoming_delivery_hold (Optional): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for
         * the next renewal at renewal_at. Mutually exclusive with delivery_hold.
         * upcoming_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. upcoming_delivery_hold.anyOf[2]
         * (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional): integer
         * or null. Goes up with every change to the subscription, including renewals and other
         * changes Flint makes. Send it as `expected_version` to apply an update only if nothing
         * changed. version.anyOf[1] (Value): integer. Goes up with every change to the
         * subscription, including renewals and other changes Flint makes. Send it as
         * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum:
         * 0. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * UTC day of the month used for monthly and yearly billing. Applies only to
             * Flint-owned schedules. anyOf[1] (Value): integer. UTC day of the month used for
             * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
             * minimum: 1. maximum: 31. anyOf[2] (Value): null.
             */
            "billing_anchor_day"?: ((number) | (null));
            /**
             * Why billing is delayed, with the first detection time. Flint retries automatically
             * without starting payment recovery. Cleared when billing succeeds, the schedule is
             * replaced, the subscription is paused or canceled, or a card decline starts payment
             * recovery. Customer-session responses use a separate billing_hold shape with a
             * buyer-safe reason. anyOf[1] (Value): {@link
             * SubscriptionBillingHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            /**
             * How often the subscription bills now. Read with billing_interval_count: monthly with
             * a count of 3 bills quarterly. A change applies from the next renewal that has not
             * been paid; next_billing_at does not move. Value enum: "daily", "weekly", "monthly",
             * "yearly". anyOf[1] (Value): string. How often the subscription bills now. Read with
             * billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
             * from the next renewal that has not been paid; next_billing_at does not move. Value
             * enum: "daily", "weekly", "monthly", "yearly". anyOf[2] (Value): null.
             */
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            /**
             * Number of billing_interval units between charges. Changes with billing_interval.
             * anyOf[1] (Value): integer. Number of billing_interval units between charges. Changes
             * with billing_interval. Format: int32. anyOf[2] (Value): null.
             */
            "billing_interval_count"?: ((number) | (null));
            /**
             * Billing interval and count pairs the subscription can switch to. For a subscription
             * on a plan, they follow the plan's current billing_interval_options. A subscription
             * that came from an offer keeps the pairs the offer had at signup. Prices of lines
             * that ship are per delivery. Each option charges for all deliveries in its period.
             * Changing the interval does not change the per-delivery price. anyOf[1] (Value):
             * Array of {@link SubscriptionIntervalOptionPreviousAttributes}. Billing interval and
             * count pairs the subscription can switch to. For a subscription on a plan, they
             * follow the plan's current billing_interval_options. A subscription that came from an
             * offer keeps the pairs the offer had at signup. Prices of lines that ship are per
             * delivery. Each option charges for all deliveries in its period. Changing the
             * interval does not change the per-delivery price. maxItems: 12. uniqueItems: true.
             * anyOf[1][] (Value): {@link SubscriptionIntervalOptionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            /**
             * Who supplies billing dates: flint advances the schedule after each paid renewal;
             * external uses dates you supply. Change it with billing_schedule on PATCH
             * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[1]
             * (Value): string. Who supplies billing dates: flint advances the schedule after each
             * paid renewal; external uses dates you supply. Change it with billing_schedule on
             * PATCH /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[2]
             * (Value): null.
             */
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            /**
             * True when the subscription is scheduled to cancel at scheduled_cancel_at. Schedule
             * with POST /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and
             * cancel_at_period_end false. anyOf[1] (Value): boolean. True when the subscription is
             * scheduled to cancel at scheduled_cancel_at. Schedule with POST
             * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
             * false. anyOf[2] (Value): null.
             */
            "cancel_at_period_end"?: ((boolean) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "canceled_at"?: ((string) | (null));
            /**
             * Who asked to cancel, when, and why. Present once a cancellation is requested,
             * whether it takes effect at the end of the billing period or right away. Omitted when
             * no one asked, and removed when a scheduled cancellation is undone. See
             * cancellation_reason for voluntary and payment-related cancellations. anyOf[1]
             * (Value): {@link SubscriptionCancellationDetailsPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            /**
             * Why the subscription is canceled or scheduled to cancel. Uses signup_order_refunded
             * when an automatic inventory refund fully refunds the signup order, end_after_reached
             * when the automatic ending agreement is reached, cancellation_details.requested_by
             * when recorded, payment_failed for other canceled subscriptions without a requester,
             * and other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[1] (Value): string. Why the
             * subscription is canceled or scheduled to cancel. Uses signup_order_refunded when an
             * automatic inventory refund fully refunds the signup order, end_after_reached when
             * the automatic ending agreement is reached, cancellation_details.requested_by when
             * recorded, payment_failed for other canceled subscriptions without a requester, and
             * other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[2] (Value): null.
             */
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            /**
             * ID of the checkout session that created this subscription. Null when the
             * subscription was created directly or before Flint recorded this link. anyOf[1]
             * (Value): string. ID of the checkout session that created this subscription. Null
             * when the subscription was created directly or before Flint recorded this link.
             * Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_id"?: ((string) | (null));
            /**
             * The signup order's client_reference, copied when Flint creates the subscription.
             * Your server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. anyOf[1] (Value): string. The
             * signup order's client_reference, copied when Flint creates the subscription. Your
             * server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * Billing cycles charged so far, including cycles imported with
             * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is
             * this number plus one. anyOf[1] (Value): integer. Billing cycles charged so far,
             * including cycles imported with `billing_start.completed_cycles`. The next renewal
             * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "completed_cycles"?: ((number) | (null));
            /**
             * When the recorded contract term ends. Does not move when the subscription pauses or
             * changes plan. Flint does not stop the buyer from canceling earlier. anyOf[1]
             * (Value): string. When the recorded contract term ends. Does not move when the
             * subscription pauses or changes plan. Flint does not stop the buyer from canceling
             * earlier. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_end_at"?: ((string) | (null));
            /**
             * When the recorded contract term started. Does not move when the subscription pauses
             * or changes plan. anyOf[1] (Value): string. When the recorded contract term started.
             * Does not move when the subscription pauses or changes plan. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_start_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_end_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_start_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The customer this subscription bills. anyOf[1] (Value): string. The customer this
             * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value):
             * null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Deliveries paid for by one billing period, from 1 to 24. One when no separate
             * delivery cadence is set. Prices of lines that ship are per delivery. anyOf[1]
             * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when
             * no separate delivery cadence is set. Prices of lines that ship are per delivery.
             * Format: int32. minimum: 1. maximum: 24. anyOf[2] (Value): null.
             */
            "deliveries_per_period"?: ((number) | (null));
            /**
             * Saved delivery preference with the current delivery method display. Write responses
             * use the same display as GET: fixed shipping reflects the current method
             * configuration, and quoted shipping shows the last paid shipping amount when
             * available. anyOf[1] (Value): {@link SubscriptionDeliveryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            /**
             * Current delivery issue that blocks collection. Mutually exclusive with
             * upcoming_delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            /**
             * Delivery cadence frozen from the plan. Null when no separate delivery cadence is
             * set; one delivery is made per billing period. Value enum: "daily", "weekly",
             * "monthly", "yearly", null. anyOf[1] (Value): string. Delivery cadence frozen from
             * the plan. Null when no separate delivery cadence is set; one delivery is made per
             * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null. anyOf[2]
             * (Value): null.
             */
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            /**
             * Number of delivery intervals between deliveries. Null when no separate delivery
             * cadence is set. anyOf[1] (Value): integer. Number of delivery intervals between
             * deliveries. Null when no separate delivery cadence is set. Format: int32. minimum:
             * 1. anyOf[2] (Value): null.
             */
            "delivery_interval_count"?: ((number) | (null));
            /**
             * The fee in the recorded contract terms. Present whenever those terms include a fee.
             * It applies only to a cancellation before contract_end_at. Flint never charges it.
             * Later plan changes do not change this fee. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Recorded automatic end condition. Null when no automatic end is set. Cycles count
             * charged billing periods, including imported completed_cycles. Pauses and skips do
             * not use cycles. Already-paid prepaid deliveries continue on their shifted dates,
             * even beyond the end date, and cancellation waits for the last remaining delivery.
             * Skipping defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1] (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded
             * automatic end condition. Null when no automatic end is set. Cycles count charged
             * billing periods, including imported completed_cycles. Pauses and skips do not use
             * cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
             * the end date, and cancellation waits for the last remaining delivery. Skipping
             * defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1].anyOf[1] (Value): {@link SubscriptionEndAfterPreviousAttributes}. The
             * subscription's automatic end condition, measured by charged billing cycles or a
             * saved local calendar date. anyOf[1].anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            /**
             * Projected end under the current schedule and committed plan changes, including an
             * earlier scheduled cancellation. A date limit preserves already-paid entitlement
             * without requiring a future charge schedule. A reached cycle limit uses the last paid
             * period end, or current_period_end_at when no paid history exists; that fallback
             * includes any skip or pause extension. A cycle limit with cycles left needs a future
             * charge schedule unless a known scheduled cancellation determines the end. Paid
             * deliveries extend the end to the last paid delivery when it is later. An indefinite
             * pause with paid deliveries owed makes the end unknown. Null when the end cannot be
             * determined or the subscription is canceled. anyOf[1] (Value): string. Projected end
             * under the current schedule and committed plan changes, including an earlier
             * scheduled cancellation. A date limit preserves already-paid entitlement without
             * requiring a future charge schedule. A reached cycle limit uses the last paid period
             * end, or current_period_end_at when no paid history exists; that fallback includes
             * any skip or pause extension. A cycle limit with cycles left needs a future charge
             * schedule unless a known scheduled cancellation determines the end. Paid deliveries
             * extend the end to the last paid delivery when it is later. An indefinite pause with
             * paid deliveries owed makes the end unknown. Null when the end cannot be determined
             * or the subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Who receives the gift, when this is a gift subscription. customer_id stays the
             * purchaser. Flint clears it when the subscription ends and when the purchaser's data
             * is erased. Null when the subscription isn't a gift. anyOf[1] (Value): {@link
             * SubscriptionGiftRecipientPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            /**
             * Present and true when a positive renewal balance remains and the latest failed
             * payment used a different saved card from the one currently bound. anyOf[1] (Value):
             * boolean. Present and true when a positive renewal balance remains and the latest
             * failed payment used a different saved card from the one currently bound. anyOf[2]
             * (Value): null.
             */
            "has_replacement_renewal_card"?: ((boolean) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Buyer sessions on routes shared with merchants get
             * `null`. `/v1/me` responses do not include this field. anyOf[1] (Value): string. The
             * Idempotency-Key of the request that created this resource. `null` when that request
             * sent no key, Flint created the resource, the reader isn't the caller that created it
             * (another app install, a buyer, or the merchant reading an app's or buyer's record),
             * or the caller that created an older record is unknown. Filter its list with
             * `idempotency_key` to find it. Recorded payloads, including replayed responses and
             * webhook events, can return `null`. To find a key that a replay returns as `null`,
             * read the resource. Buyer sessions on routes shared with merchants get `null`.
             * `/v1/me` responses do not include this field. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Renewal or prepaid delivery waiting for stock. Buyers receive only started_at.
             * anyOf[1] (Value): {@link SubscriptionInventoryWaitPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            /**
             * True while an active or trialing subscription on an external billing schedule has no
             * next billing date. anyOf[1] (Value): boolean. True while an active or trialing
             * subscription on an external billing schedule has no next billing date. anyOf[2]
             * (Value): null.
             */
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            /**
             * Latest renewal payment failure while past_due. Omitted when the failed payment used
             * a previous saved card. Buyer responses omit merchant remediation and sensitive
             * decline signals. anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * What each renewal bills. Plan edits do not change it. Adding, changing or swapping a
             * line takes that variant's current catalog price, which then stays until the line
             * changes again. anyOf[1] (Value): Array of {@link
             * SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits do not
             * change it. Adding, changing or swapping a line takes that variant's current catalog
             * price, which then stays until the line changes again. anyOf[1][] (Value): {@link
             * SubscriptionLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The billing date whose payment failed, as an RFC3339 timestamp. Present only while
             * status is past_due. anyOf[1] (Value): string. The billing date whose payment failed,
             * as an RFC3339 timestamp. Present only while status is past_due. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "missed_billing_at"?: ((string) | (null));
            /**
             * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present
             * only while a trialing or active subscription has a billing date and isn't set to
             * cancel at the end of its period. Absent when no renewal is scheduled: a subscription
             * in its final billing cycle ends at expires_at, a paused subscription resumes at
             * scheduled_resume_at, a past_due one reports the failed billing date in
             * missed_billing_at and retries at next_retry_at, an incomplete one retries at
             * next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
             * scheduled_cancel_at, and an external schedule awaiting a date reports
             * is_awaiting_billing_schedule. anyOf[1] (Value): string. When Flint next starts a
             * scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or
             * active subscription has a billing date and isn't set to cancel at the end of its
             * period. Absent when no renewal is scheduled: a subscription in its final billing
             * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
             * past_due one reports the failed billing date in missed_billing_at and retries at
             * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins
             * at starts_at, one set to cancel ends at scheduled_cancel_at, and an external
             * schedule awaiting a date reports is_awaiting_billing_schedule. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_billing_at"?: ((string) | (null));
            /**
             * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
             * subscription has an indefinite pause, no delivery is scheduled, or the subscription
             * is canceled. anyOf[1] (Value): string. When the next prepaid delivery order is due,
             * shifted by a timed pause. Null when the subscription has an indefinite pause, no
             * delivery is scheduled, or the subscription is canceled. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_delivery_at"?: ((string) | (null));
            /**
             * Recorded automatic payment retry time. Null when no retry time is available.
             * anyOf[1] (Value): string. Recorded automatic payment retry time. Null when no retry
             * time is available. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "next_retry_at"?: ((string) | (null));
            /**
             * ID of the latest paid subscription order whose shipment has not been dispatched,
             * including a signup order created by subscription billing. The order keeps its
             * committed delivery destination after preference changes and cancellation. Absent
             * when no such order exists. anyOf[1] (Value): string. ID of the latest paid
             * subscription order whose shipment has not been dispatched, including a signup order
             * created by subscription billing. The order keeps its committed delivery destination
             * after preference changes and cancellation. Absent when no such order exists.
             * Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "open_renewal_order_id"?: ((string) | (null));
            /**
             * Unpaid balance of the failed renewal order, including tax, shipping and discounts,
             * after payments and credits. Present only while status is past_due and a positive
             * balance remains. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Why the subscription is paused: merchant for a pause made with your API key or
             * dashboard, buyer for the buyer's own pause, delivery_action_required for a pause
             * during or after a delivery hold, and payment_failed when renewal payment retries ran
             * out and your dunning settings pause the subscription. Omitted when the subscription
             * is not paused. Value enum: "buyer", "delivery_action_required", "merchant",
             * "payment_failed". anyOf[1] (Value): string. Why the subscription is paused: merchant
             * for a pause made with your API key or dashboard, buyer for the buyer's own pause,
             * delivery_action_required for a pause during or after a delivery hold, and
             * payment_failed when renewal payment retries ran out and your dunning settings pause
             * the subscription. Omitted when the subscription is not paused. Value enum: "buyer",
             * "delivery_action_required", "merchant", "payment_failed". anyOf[2] (Value): null.
             */
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paused_at"?: ((string) | (null));
            /**
             * The delivery hold that expired and paused the subscription. Null when no stored
             * expiry reason exists, including a manual pause during an active hold, or the
             * subscription is no longer paused for delivery action. anyOf[1] (Value): {@link
             * SubscriptionPausedDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            /**
             * The payment link that started this subscription, when there was one. anyOf[1]
             * (Value): string. The payment link that started this subscription, when there was
             * one. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `payment_method`; `null` when expanded and there
             * is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            /**
             * First charge boundary while no card is bound: the later of trial_end_at and
             * next_billing_at during a trial, or the next billing date for an imported period,
             * even when that cycle's charge is zero. Recomputed when the schedule changes. A trial
             * still without a card at its boundary cancels without an order or payment attempt. At
             * that boundary, an imported subscription with a positive charge that still has no
             * card enters its normal dunning schedule without a payment attempt. For an imported
             * subscription, a zero charge completes the renewal without a card and the deadline
             * advances to the following boundary. Null when a card is bound, collection is not
             * scheduled (paused, canceled, or set to cancel at period end), an active or trialing
             * subscription is in its final end_after cycle, or an external schedule has no known
             * boundary. anyOf[1] (Value): string. First charge boundary while no card is bound:
             * the later of trial_end_at and next_billing_at during a trial, or the next billing
             * date for an imported period, even when that cycle's charge is zero. Recomputed when
             * the schedule changes. A trial still without a card at its boundary cancels without
             * an order or payment attempt. At that boundary, an imported subscription with a
             * positive charge that still has no card enters its normal dunning schedule without a
             * payment attempt. For an imported subscription, a zero charge completes the renewal
             * without a card and the deadline advances to the following boundary. Null when a card
             * is bound, collection is not scheduled (paused, canceled, or set to cancel at period
             * end), an active or trialing subscription is in its final end_after cycle, or an
             * external schedule has no known boundary. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "payment_method_due_at"?: ((string) | (null));
            /**
             * Saved payment method used for renewal charges. Null when no card is bound. Bind a
             * card to this subscription with PATCH; changing the customer's default alone does not
             * bind it. anyOf[1] (Value): string. Saved payment method used for renewal charges.
             * Null when no card is bound. Bind a card to this subscription with PATCH; changing
             * the customer's default alone does not bind it. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * The active platform fee rule for the subscription. anyOf[1] (Value): {@link
             * PlatformFeeRulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * Recurring promotions applying to the next charged cycle. Scheduled attachments are
             * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
             * promotions are excluded. anyOf[1] (Value): Array of {@link
             * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
             * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when
             * none apply; signup-only and exhausted promotions are excluded. anyOf[1][] (Value):
             * {@link SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * Whether this subscription was created to prorate its first anchored paid period. Set
             * at creation and never changes; starting on the anchor day still bills a normal full
             * period. anyOf[1] (Value): boolean. Whether this subscription was created to prorate
             * its first anchored paid period. Set at creation and never changes; starting on the
             * anchor day still bills a normal full period. anyOf[2] (Value): null.
             */
            "prorate_first_period"?: ((boolean) | (null));
            /**
             * What one billing period's items cost before discounts, shipping, and tax: each
             * line's price with modifiers, times quantity. It changes when items, quantity, or the
             * plan change; editing the plan doesn't change it. For the next charge, use a
             * subscription preview in next_renewal mode. `null` when a cancellation succeeds but
             * Flint couldn't load the billing snapshot afterward, so the cancel response returns
             * it as null. Retrieve the subscription again to get it. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Charges left for a cycle limit, bounded by an earlier scheduled cancellation. Null
             * when there is no cycle limit or the subscription is canceled. anyOf[1] (Value):
             * integer. Charges left for a cycle limit, bounded by an earlier scheduled
             * cancellation. Null when there is no cycle limit or the subscription is canceled.
             * Format: uint64. minimum: 0. anyOf[2] (Value): null.
             */
            "remaining_cycles"?: ((number) | (null));
            /**
             * Paid deliveries whose delivery order Flint hasn't created yet. A paid period starts
             * with deliveries_per_period minus one. When delivery_hold is present and this count
             * is positive, fixing delivery releases an already-paid delivery with shipping waived
             * and no new charge. A next_renewal preview still estimates the next paid billing
             * cycle. Skips, holds, and pauses consume none. Frozen on cancellation. An automatic
             * refund after customer deletion can cover prepaid deliveries from a charge Flint was
             * still recording when the subscription was canceled. anyOf[1] (Value): integer. Paid
             * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
             * deliveries_per_period minus one. When delivery_hold is present and this count is
             * positive, fixing delivery releases an already-paid delivery with shipping waived and
             * no new charge. A next_renewal preview still estimates the next paid billing cycle.
             * Skips, holds, and pauses consume none. Frozen on cancellation. An automatic refund
             * after customer deletion can cover prepaid deliveries from a charge Flint was still
             * recording when the subscription was canceled. Format: int32. minimum: 0. maximum:
             * 23. anyOf[2] (Value): null.
             */
            "remaining_prepaid_deliveries"?: ((number) | (null));
            /**
             * When Flint accepted a pending resume request. Set only while paused with a resume
             * Flint has not applied yet. Clears when Flint resumes the subscription or refuses the
             * request. `null` when the subscription isn't paused or no resume request is pending.
             * anyOf[1] (Value): string. When Flint accepted a pending resume request. Set only
             * while paused with a resume Flint has not applied yet. Clears when Flint resumes the
             * subscription or refuses the request. `null` when the subscription isn't paused or no
             * resume request is pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "resume_requested_at"?: ((string) | (null));
            /**
             * When the scheduled cancellation takes effect: trial_end_at while trialing,
             * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
             * extend it to the last paid delivery when it is later. Null when cancel_at_period_end
             * is false or no cancellation time is available. anyOf[1] (Value): string. When the
             * scheduled cancellation takes effect: trial_end_at while trialing,
             * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
             * extend it to the last paid delivery when it is later. Null when cancel_at_period_end
             * is false or no cancellation time is available. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_cancel_at"?: ((string) | (null));
            /**
             * Frozen target terms for the next charged renewal. Null when no plan change is
             * scheduled. Cancel with scheduled_plan_change: null on PATCH; replace through
             * change-plan. anyOf[1] (Value): {@link
             * SubscriptionScheduledPlanChangePreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            /**
             * Attached promotions whose first_cycle is after the next charged cycle,
             * completed_cycles + 1. Always present; empty when no promotions are scheduled.
             * anyOf[1] (Value): Array of {@link SubscriptionPromotionPreviousAttributes}. Attached
             * promotions whose first_cycle is after the next charged cycle, completed_cycles + 1.
             * Always present; empty when no promotions are scheduled. anyOf[1][] (Value): {@link
             * SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * When a pause with a length (pause_duration_cycles) resumes on its own: that many
             * delivery intervals after paused_at on a prepaid subscription, or billing intervals
             * otherwise. Null when the subscription is not paused or the pause has no length, such
             * as a pause until you resume it or the pause Flint starts when a delivery hold runs
             * out. anyOf[1] (Value): string. When a pause with a length (pause_duration_cycles)
             * resumes on its own: that many delivery intervals after paused_at on a prepaid
             * subscription, or billing intervals otherwise. Null when the subscription is not
             * paused or the pause has no length, such as a pause until you resume it or the pause
             * Flint starts when a delivery hold runs out. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_resume_at"?: ((string) | (null));
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified. anyOf[1] (Value): {@link
             * SubscriptionServiceLocationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            /**
             * When a scheduled start's first billing period begins. Present only until that first
             * payment succeeds. anyOf[1] (Value): string. When a scheduled start's first billing
             * period begins. Present only until that first payment succeeds. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "starts_at"?: ((string) | (null));
            /**
             * Where the subscription is in its lifecycle. Each value says what it means. Value
             * enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
             * "scheduled". anyOf[1] (Value): string. Where the subscription is in its lifecycle.
             * Each value says what it means. Value enum: "trialing", "active", "paused",
             * "past_due", "canceled", "incomplete", "scheduled". anyOf[2] (Value): null.
             */
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            /**
             * Stable identifier of the subscription. anyOf[1] (Value): string. Stable identifier
             * of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value):
             * null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `subscription_plan`; `null` when expanded and
             * there is no related subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * Subscription plan ID. Omitted when terms_type is subscription_offer. anyOf[1]
             * (Value): string. Subscription plan ID. Omitted when terms_type is
             * subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value):
             * null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Merchant actions allowed by the subscription's state. A route can still refuse a
             * listed action for a transient reason, such as a renewal already in progress, with
             * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[1] (Value):
             * Array of string. Merchant actions allowed by the subscription's state. A route can
             * still refuse a listed action for a transient reason, such as a renewal already in
             * progress, with its own error. Always present with merchant credentials. [] enum:
             * "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
             * "change_quantity". anyOf[1][] (Value): string. Value enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            /**
             * The tax the subscription's renewal, setup fee and plan change orders use. `null`
             * when they follow `tax.default_enabled` and `tax.default_calculation` from your
             * settings. Returned only to merchant credentials; omitted for buyer credentials.
             * Always present with merchant credentials. anyOf[1] (Value): {@link
             * SubscriptionTaxPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            /**
             * Terms come from the subscription plan in subscription_plan_id, or from subscription
             * offers identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[1] (Value): string. Terms come from
             * the subscription plan in subscription_plan_id, or from subscription offers
             * identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[2] (Value): null.
             */
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            /**
             * ID of the test clock the subscription's customer was created on. The subscription
             * bills at the clock's time. Present only when the customer is on a test clock.
             * Included only in merchant responses and omitted from buyer responses. anyOf[1]
             * (Value): string. ID of the test clock the subscription's customer was created on.
             * The subscription bills at the clock's time. Present only when the customer is on a
             * test clock. Included only in merchant responses and omitted from buyer responses.
             * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". anyOf[2] (Value): null.
             */
            "test_clock_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "trial_end_at"?: ((string) | (null));
            /**
             * Delivery issue forecast for the next renewal at renewal_at. Mutually exclusive with
             * delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Goes up with every change to the subscription, including renewals and other changes
             * Flint makes. Send it as `expected_version` to apply an update only if nothing
             * changed. anyOf[1] (Value): integer. Goes up with every change to the subscription,
             * including renewals and other changes Flint makes. Send it as `expected_version` to
             * apply an update only if nothing changed. Format: uint64. minimum: 0. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "subscription.activated". */
    "event_type"?: "subscription.activated";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `subscription.activated` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type SubscriptionActivatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookSubscription}. The resource snapshot, without
     * expansions. Webhooks omit no additional fields. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.billing_anchor_day (Optional): integer
     * or null. UTC day of the month used for monthly and yearly billing. Applies only to
     * Flint-owned schedules. previous_attributes.billing_anchor_day.anyOf[1] (Value): integer. UTC
     * day of the month used for monthly and yearly billing. Applies only to Flint-owned schedules.
     * Format: int32. minimum: 1. maximum: 31. previous_attributes.billing_anchor_day.anyOf[2]
     * (Value): null. previous_attributes.billing_hold (Optional): {@link
     * SubscriptionBillingHoldPreviousAttributes} or null. Why billing is delayed, with the first
     * detection time. Flint retries automatically without starting payment recovery. Cleared when
     * billing succeeds, the schedule is replaced, the subscription is paused or canceled, or a
     * card decline starts payment recovery. Customer-session responses use a separate billing_hold
     * shape with a buyer-safe reason. previous_attributes.billing_hold.anyOf[1] (Value): {@link
     * SubscriptionBillingHoldPreviousAttributes}. previous_attributes.billing_hold.anyOf[2]
     * (Value): null. previous_attributes.billing_interval (Optional): string or null. How often
     * the subscription bills now. Read with billing_interval_count: monthly with a count of 3
     * bills quarterly. A change applies from the next renewal that has not been paid;
     * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[1] (Value): string. How often the subscription
     * bills now. Read with billing_interval_count: monthly with a count of 3 bills quarterly. A
     * change applies from the next renewal that has not been paid; next_billing_at does not move.
     * Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_count (Optional): integer or null. Number of
     * billing_interval units between charges. Changes with billing_interval.
     * previous_attributes.billing_interval_count.anyOf[1] (Value): integer. Number of
     * billing_interval units between charges. Changes with billing_interval. Format: int32.
     * previous_attributes.billing_interval_count.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_options (Optional): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * previous_attributes.billing_interval_options.anyOf[1] (Value): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * maxItems: 12. uniqueItems: true. previous_attributes.billing_interval_options.anyOf[1][]
     * (Value): {@link SubscriptionIntervalOptionPreviousAttributes}.
     * previous_attributes.billing_interval_options.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_owner (Optional): string or null. Who supplies billing
     * dates: flint advances the schedule after each paid renewal; external uses dates you supply.
     * Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}. Value enum:
     * "flint", "external". previous_attributes.billing_schedule_owner.anyOf[1] (Value): string.
     * Who supplies billing dates: flint advances the schedule after each paid renewal; external
     * uses dates you supply. Change it with billing_schedule on PATCH
     * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
     * previous_attributes.billing_schedule_owner.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_waiting_started_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.billing_schedule_waiting_started_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.billing_schedule_waiting_started_at.anyOf[2] (Value): null.
     * previous_attributes.cancel_at_period_end (Optional): boolean or null. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[1] (Value): boolean. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[2] (Value): null.
     * previous_attributes.canceled_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.canceled_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.canceled_at.anyOf[2]
     * (Value): null. previous_attributes.cancellation_details (Optional): {@link
     * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when, and
     * why. Present once a cancellation is requested, whether it takes effect at the end of the
     * billing period or right away. Omitted when no one asked, and removed when a scheduled
     * cancellation is undone. See cancellation_reason for voluntary and payment-related
     * cancellations. previous_attributes.cancellation_details.anyOf[1] (Value): {@link
     * SubscriptionCancellationDetailsPreviousAttributes}.
     * previous_attributes.cancellation_details.anyOf[2] (Value): null.
     * previous_attributes.cancellation_reason (Optional): string or null. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[1] (Value): string. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_id (Optional): string or null. ID of the checkout
     * session that created this subscription. Null when the subscription was created directly or
     * before Flint recorded this link. previous_attributes.checkout_session_id.anyOf[1] (Value):
     * string. ID of the checkout session that created this subscription. Null when the
     * subscription was created directly or before Flint recorded this link. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_id.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * minLength: 1. maxLength: 255. previous_attributes.client_reference.anyOf[2] (Value): null.
     * previous_attributes.completed_cycles (Optional): integer or null. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one.
     * previous_attributes.completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
     * previous_attributes.completed_cycles.anyOf[2] (Value): null.
     * previous_attributes.contract_end_at (Optional): string or null. When the recorded contract
     * term ends. Does not move when the subscription pauses or changes plan. Flint does not stop
     * the buyer from canceling earlier. previous_attributes.contract_end_at.anyOf[1] (Value):
     * string. When the recorded contract term ends. Does not move when the subscription pauses or
     * changes plan. Flint does not stop the buyer from canceling earlier. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_end_at.anyOf[2] (Value): null.
     * previous_attributes.contract_start_at (Optional): string or null. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan.
     * previous_attributes.contract_start_at.anyOf[1] (Value): string. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_start_at.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.current_period_end_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.current_period_end_at.anyOf[1] (Value): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_end_at.anyOf[2] (Value): null.
     * previous_attributes.current_period_start_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_start_at.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Present only when `expand` includes `customer`; `null` when expanded and there is
     * no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The customer this
     * subscription bills. previous_attributes.customer_id.anyOf[1] (Value): string. The customer
     * this subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deliveries_per_period (Optional): integer or null. Deliveries paid for
     * by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of
     * lines that ship are per delivery. previous_attributes.deliveries_per_period.anyOf[1]
     * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when no
     * separate delivery cadence is set. Prices of lines that ship are per delivery. Format: int32.
     * minimum: 1. maximum: 24. previous_attributes.deliveries_per_period.anyOf[2] (Value): null.
     * previous_attributes.delivery (Optional): {@link SubscriptionDeliveryPreviousAttributes} or
     * null. Saved delivery preference with the current delivery method display. Write responses
     * use the same display as GET: fixed shipping reflects the current method configuration, and
     * quoted shipping shows the last paid shipping amount when available.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * SubscriptionDeliveryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_hold (Optional): {@link
     * SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery issue that blocks
     * collection. Mutually exclusive with upcoming_delivery_hold.
     * previous_attributes.delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionDeliveryHoldPreviousAttributes}. previous_attributes.delivery_hold.anyOf[2]
     * (Value): null. previous_attributes.delivery_interval (Optional): string or null. Delivery
     * cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is
     * made per billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
     * the plan. Null when no separate delivery cadence is set; one delivery is made per billing
     * period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[2] (Value): null.
     * previous_attributes.delivery_interval_count (Optional): integer or null. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set.
     * previous_attributes.delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set. Format: int32.
     * minimum: 1. previous_attributes.delivery_interval_count.anyOf[2] (Value): null.
     * previous_attributes.early_termination_fee_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. The fee in the recorded contract terms. Present
     * whenever those terms include a fee. It applies only to a cancellation before
     * contract_end_at. Flint never charges it. Later plan changes do not change this fee.
     * previous_attributes.early_termination_fee_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.early_termination_fee_money.anyOf[2]
     * (Value): null. previous_attributes.end_after (Optional): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null) or null. Recorded automatic end condition.
     * Null when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1] (Value): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic end condition. Null
     * when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1].anyOf[1] (Value): {@link
     * SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end condition,
     * measured by charged billing cycles or a saved local calendar date.
     * previous_attributes.end_after.anyOf[1].anyOf[2] (Value): null.
     * previous_attributes.end_after.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Projected end under the current schedule and committed plan
     * changes, including an earlier scheduled cancellation. A date limit preserves already-paid
     * entitlement without requiring a future charge schedule. A reached cycle limit uses the last
     * paid period end, or current_period_end_at when no paid history exists; that fallback
     * includes any skip or pause extension. A cycle limit with cycles left needs a future charge
     * schedule unless a known scheduled cancellation determines the end. Paid deliveries extend
     * the end to the last paid delivery when it is later. An indefinite pause with paid deliveries
     * owed makes the end unknown. Null when the end cannot be determined or the subscription is
     * canceled. previous_attributes.expires_at.anyOf[1] (Value): string. Projected end under the
     * current schedule and committed plan changes, including an earlier scheduled cancellation. A
     * date limit preserves already-paid entitlement without requiring a future charge schedule. A
     * reached cycle limit uses the last paid period end, or current_period_end_at when no paid
     * history exists; that fallback includes any skip or pause extension. A cycle limit with
     * cycles left needs a future charge schedule unless a known scheduled cancellation determines
     * the end. Paid deliveries extend the end to the last paid delivery when it is later. An
     * indefinite pause with paid deliveries owed makes the end unknown. Null when the end cannot
     * be determined or the subscription is canceled. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.expires_at.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.gift_recipient (Optional): {@link
     * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this is a
     * gift subscription. customer_id stays the purchaser. Flint clears it when the subscription
     * ends and when the purchaser's data is erased. Null when the subscription isn't a gift.
     * previous_attributes.gift_recipient.anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientPreviousAttributes}. previous_attributes.gift_recipient.anyOf[2]
     * (Value): null. previous_attributes.has_replacement_renewal_card (Optional): boolean or null.
     * Present and true when a positive renewal balance remains and the latest failed payment used
     * a different saved card from the one currently bound.
     * previous_attributes.has_replacement_renewal_card.anyOf[1] (Value): boolean. Present and true
     * when a positive renewal balance remains and the latest failed payment used a different saved
     * card from the one currently bound. previous_attributes.has_replacement_renewal_card.anyOf[2]
     * (Value): null. previous_attributes.idempotency_key (Optional): string or null. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null.
     * previous_attributes.inventory_wait (Optional): {@link
     * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery waiting
     * for stock. Buyers receive only started_at. previous_attributes.inventory_wait.anyOf[1]
     * (Value): {@link SubscriptionInventoryWaitPreviousAttributes}.
     * previous_attributes.inventory_wait.anyOf[2] (Value): null.
     * previous_attributes.is_awaiting_billing_schedule (Optional): boolean or null. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure while
     * past_due. Omitted when the failed payment used a previous saved card. Buyer responses omit
     * merchant remediation and sensitive decline signals.
     * previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.line_items (Optional): Array of {@link
     * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do not
     * change it. Adding, changing or swapping a line takes that variant's current catalog price,
     * which then stays until the line changes again. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills.
     * Plan edits do not change it. Adding, changing or swapping a line takes that variant's
     * current catalog price, which then stays until the line changes again.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * SubscriptionLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. ID of the merchant this
     * resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the
     * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.missed_billing_at (Optional): string or null. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due.
     * previous_attributes.missed_billing_at.anyOf[1] (Value): string. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.missed_billing_at.anyOf[2]
     * (Value): null. previous_attributes.next_billing_at (Optional): string or null. When Flint
     * next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
     * trialing or active subscription has a billing date and isn't set to cancel at the end of its
     * period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends
     * at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports
     * the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one
     * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
     * scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. previous_attributes.next_billing_at.anyOf[1] (Value): string.
     * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only
     * while a trialing or active subscription has a billing date and isn't set to cancel at the
     * end of its period. Absent when no renewal is scheduled: a subscription in its final billing
     * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due
     * one reports the failed billing date in missed_billing_at and retries at next_retry_at, an
     * incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to
     * cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.next_billing_at.anyOf[2] (Value): null.
     * previous_attributes.next_delivery_at (Optional): string or null. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled.
     * previous_attributes.next_delivery_at.anyOf[1] (Value): string. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.next_delivery_at.anyOf[2]
     * (Value): null. previous_attributes.next_retry_at (Optional): string or null. Recorded
     * automatic payment retry time. Null when no retry time is available.
     * previous_attributes.next_retry_at.anyOf[1] (Value): string. Recorded automatic payment retry
     * time. Null when no retry time is available. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.next_retry_at.anyOf[2] (Value): null.
     * previous_attributes.open_renewal_order_id (Optional): string or null. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists.
     * previous_attributes.open_renewal_order_id.anyOf[1] (Value): string. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.open_renewal_order_id.anyOf[2]
     * (Value): null. previous_attributes.outstanding_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Unpaid balance of the failed renewal order, including
     * tax, shipping and discounts, after payments and credits. Present only while status is
     * past_due and a positive balance remains. previous_attributes.outstanding_money.anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.outstanding_money.anyOf[2] (Value): null.
     * previous_attributes.pause_reason (Optional): string or null. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[1] (Value): string. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[2] (Value): null. previous_attributes.paused_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.paused_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.paused_at.anyOf[2] (Value): null.
     * previous_attributes.paused_delivery_hold (Optional): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that expired
     * and paused the subscription. Null when no stored expiry reason exists, including a manual
     * pause during an active hold, or the subscription is no longer paused for delivery action.
     * previous_attributes.paused_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes}.
     * previous_attributes.paused_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The payment link that
     * started this subscription, when there was one. previous_attributes.payment_link_id.anyOf[1]
     * (Value): string. The payment link that started this subscription, when there was one.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_method (Optional): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_method`; `null` when expanded and there is no related payment method.
     * previous_attributes.payment_method.anyOf[1] (Value): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes}. previous_attributes.payment_method.anyOf[2]
     * (Value): null. previous_attributes.payment_method_due_at (Optional): string or null. First
     * charge boundary while no card is bound: the later of trial_end_at and next_billing_at during
     * a trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. previous_attributes.payment_method_due_at.anyOf[1] (Value): string. First charge
     * boundary while no card is bound: the later of trial_end_at and next_billing_at during a
     * trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.payment_method_due_at.anyOf[2] (Value): null.
     * previous_attributes.payment_method_id (Optional): string or null. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". previous_attributes.payment_method_id.anyOf[2] (Value):
     * null. previous_attributes.platform_fee_rule (Optional): {@link
     * PlatformFeeRulePreviousAttributes} or null. The active platform fee rule for the
     * subscription. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Recurring promotions applying to the next
     * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
     * apply; signup-only and exhausted promotions are excluded.
     * previous_attributes.promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next charged
     * cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none apply;
     * signup-only and exhausted promotions are excluded. previous_attributes.promotions.anyOf[1][]
     * (Value): {@link SubscriptionPromotionPreviousAttributes}.
     * previous_attributes.promotions.anyOf[2] (Value): null.
     * previous_attributes.prorate_first_period (Optional): boolean or null. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[1] (Value): boolean. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[2] (Value): null.
     * previous_attributes.recurring_subtotal_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. What one billing period's items cost before
     * discounts, shipping, and tax: each line's price with modifiers, times quantity. It changes
     * when items, quantity, or the plan change; editing the plan doesn't change it. For the next
     * charge, use a subscription preview in next_renewal mode. `null` when a cancellation succeeds
     * but Flint couldn't load the billing snapshot afterward, so the cancel response returns it as
     * null. Retrieve the subscription again to get it.
     * previous_attributes.recurring_subtotal_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.recurring_subtotal_money.anyOf[2]
     * (Value): null. previous_attributes.remaining_cycles (Optional): integer or null. Charges
     * left for a cycle limit, bounded by an earlier scheduled cancellation. Null when there is no
     * cycle limit or the subscription is canceled. previous_attributes.remaining_cycles.anyOf[1]
     * (Value): integer. Charges left for a cycle limit, bounded by an earlier scheduled
     * cancellation. Null when there is no cycle limit or the subscription is canceled. Format:
     * uint64. minimum: 0. previous_attributes.remaining_cycles.anyOf[2] (Value): null.
     * previous_attributes.remaining_prepaid_deliveries (Optional): integer or null. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. previous_attributes.remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. Format: int32. minimum: 0. maximum: 23.
     * previous_attributes.remaining_prepaid_deliveries.anyOf[2] (Value): null.
     * previous_attributes.resume_requested_at (Optional): string or null. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending.
     * previous_attributes.resume_requested_at.anyOf[1] (Value): string. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.resume_requested_at.anyOf[2] (Value): null.
     * previous_attributes.scheduled_cancel_at (Optional): string or null. When the scheduled
     * cancellation takes effect: trial_end_at while trialing, current_period_end_at while active,
     * or next_retry_at while past_due. Paid deliveries extend it to the last paid delivery when it
     * is later. Null when cancel_at_period_end is false or no cancellation time is available.
     * previous_attributes.scheduled_cancel_at.anyOf[1] (Value): string. When the scheduled
     * cancellation takes effect: trial_end_at while trialing, current_period_end_at while active,
     * or next_retry_at while past_due. Paid deliveries extend it to the last paid delivery when it
     * is later. Null when cancel_at_period_end is false or no cancellation time is available.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.scheduled_cancel_at.anyOf[2] (Value): null.
     * previous_attributes.scheduled_plan_change (Optional): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the next
     * charged renewal. Null when no plan change is scheduled. Cancel with scheduled_plan_change:
     * null on PATCH; replace through change-plan.
     * previous_attributes.scheduled_plan_change.anyOf[1] (Value): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes}.
     * previous_attributes.scheduled_plan_change.anyOf[2] (Value): null.
     * previous_attributes.scheduled_promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle is
     * after the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
     * are scheduled. previous_attributes.scheduled_promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after the
     * next charged cycle, completed_cycles + 1. Always present; empty when no promotions are
     * scheduled. previous_attributes.scheduled_promotions.anyOf[1][] (Value): {@link
     * SubscriptionPromotionPreviousAttributes}. previous_attributes.scheduled_promotions.anyOf[2]
     * (Value): null. previous_attributes.scheduled_resume_at (Optional): string or null. When a
     * pause with a length (pause_duration_cycles) resumes on its own: that many delivery intervals
     * after paused_at on a prepaid subscription, or billing intervals otherwise. Null when the
     * subscription is not paused or the pause has no length, such as a pause until you resume it
     * or the pause Flint starts when a delivery hold runs out.
     * previous_attributes.scheduled_resume_at.anyOf[1] (Value): string. When a pause with a length
     * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at on
     * a prepaid subscription, or billing intervals otherwise. Null when the subscription is not
     * paused or the pause has no length, such as a pause until you resume it or the pause Flint
     * starts when a delivery hold runs out. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.scheduled_resume_at.anyOf[2] (Value): null.
     * previous_attributes.service_location (Optional): {@link
     * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
     * credential that doesn't act for the customer the buyer verified.
     * previous_attributes.service_location.anyOf[1] (Value): {@link
     * SubscriptionServiceLocationPreviousAttributes}.
     * previous_attributes.service_location.anyOf[2] (Value): null. previous_attributes.starts_at
     * (Optional): string or null. When a scheduled start's first billing period begins. Present
     * only until that first payment succeeds. previous_attributes.starts_at.anyOf[1] (Value):
     * string. When a scheduled start's first billing period begins. Present only until that first
     * payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.starts_at.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Where the subscription is in its lifecycle. Each value says what it means.
     * Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
     * "scheduled". previous_attributes.status.anyOf[1] (Value): string. Where the subscription is
     * in its lifecycle. Each value says what it means. Value enum: "trialing", "active", "paused",
     * "past_due", "canceled", "incomplete", "scheduled". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.subscription_id (Optional): string or null. Stable
     * identifier of the subscription. previous_attributes.subscription_id.anyOf[1] (Value):
     * string. Stable identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
     * includes `subscription_plan`; `null` when expanded and there is no related subscription
     * plan. previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. Subscription plan ID.
     * Omitted when terms_type is subscription_offer.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. Subscription plan ID.
     * Omitted when terms_type is subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     * previous_attributes.subscription_plan_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Merchant actions
     * allowed by the subscription's state. A route can still refuse a listed action for a
     * transient reason, such as a renewal already in progress, with its own error. Always present
     * with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew",
     * "change_plan", "change_quantity". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Merchant actions allowed by the subscription's state. A route can still
     * refuse a listed action for a transient reason, such as a renewal already in progress, with
     * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
     * "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "cancel",
     * "pause", "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.tax
     * (Optional): {@link SubscriptionTaxPreviousAttributes} or null. The tax the subscription's
     * renewal, setup fee and plan change orders use. `null` when they follow `tax.default_enabled`
     * and `tax.default_calculation` from your settings. Returned only to merchant credentials;
     * omitted for buyer credentials. Always present with merchant credentials.
     * previous_attributes.tax.anyOf[1] (Value): {@link SubscriptionTaxPreviousAttributes}.
     * previous_attributes.tax.anyOf[2] (Value): null. previous_attributes.terms_type (Optional):
     * string or null. Terms come from the subscription plan in subscription_plan_id, or from
     * subscription offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[1] (Value):
     * string. Terms come from the subscription plan in subscription_plan_id, or from subscription
     * offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[2] (Value):
     * null. previous_attributes.test_clock_id (Optional): string or null. ID of the test clock the
     * subscription's customer was created on. The subscription bills at the clock's time. Present
     * only when the customer is on a test clock. Included only in merchant responses and omitted
     * from buyer responses. previous_attributes.test_clock_id.anyOf[1] (Value): string. ID of the
     * test clock the subscription's customer was created on. The subscription bills at the clock's
     * time. Present only when the customer is on a test clock. Included only in merchant responses
     * and omitted from buyer responses. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     * previous_attributes.test_clock_id.anyOf[2] (Value): null. previous_attributes.trial_end_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.trial_end_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.trial_end_at.anyOf[2] (Value): null.
     * previous_attributes.upcoming_delivery_hold (Optional): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for the
     * next renewal at renewal_at. Mutually exclusive with delivery_hold.
     * previous_attributes.upcoming_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes}.
     * previous_attributes.upcoming_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Goes up with every change to
     * the subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed.
     * previous_attributes.version.anyOf[1] (Value): integer. Goes up with every change to the
     * subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum: 0.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /** The resource snapshot, without expansions. Webhooks omit no additional fields. */
        "object": WebhookSubscription;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. billing_anchor_day (Optional): integer or null.
         * UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned
         * schedules. billing_anchor_day.anyOf[1] (Value): integer. UTC day of the month used for
         * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
         * minimum: 1. maximum: 31. billing_anchor_day.anyOf[2] (Value): null. billing_hold
         * (Optional): {@link SubscriptionBillingHoldPreviousAttributes} or null. Why billing is
         * delayed, with the first detection time. Flint retries automatically without starting
         * payment recovery. Cleared when billing succeeds, the schedule is replaced, the
         * subscription is paused or canceled, or a card decline starts payment recovery.
         * Customer-session responses use a separate billing_hold shape with a buyer-safe reason.
         * billing_hold.anyOf[1] (Value): {@link SubscriptionBillingHoldPreviousAttributes}.
         * billing_hold.anyOf[2] (Value): null. billing_interval (Optional): string or null. How
         * often the subscription bills now. Read with billing_interval_count: monthly with a count
         * of 3 bills quarterly. A change applies from the next renewal that has not been paid;
         * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
         * billing_interval.anyOf[1] (Value): string. How often the subscription bills now. Read
         * with billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
         * from the next renewal that has not been paid; next_billing_at does not move. Value enum:
         * "daily", "weekly", "monthly", "yearly". billing_interval.anyOf[2] (Value): null.
         * billing_interval_count (Optional): integer or null. Number of billing_interval units
         * between charges. Changes with billing_interval. billing_interval_count.anyOf[1] (Value):
         * integer. Number of billing_interval units between charges. Changes with
         * billing_interval. Format: int32. billing_interval_count.anyOf[2] (Value): null.
         * billing_interval_options (Optional): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs
         * the subscription can switch to. For a subscription on a plan, they follow the plan's
         * current billing_interval_options. A subscription that came from an offer keeps the pairs
         * the offer had at signup. Prices of lines that ship are per delivery. Each option charges
         * for all deliveries in its period. Changing the interval does not change the per-delivery
         * price. billing_interval_options.anyOf[1] (Value): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
         * subscription can switch to. For a subscription on a plan, they follow the plan's current
         * billing_interval_options. A subscription that came from an offer keeps the pairs the
         * offer had at signup. Prices of lines that ship are per delivery. Each option charges for
         * all deliveries in its period. Changing the interval does not change the per-delivery
         * price. maxItems: 12. uniqueItems: true. billing_interval_options.anyOf[1][] (Value):
         * {@link SubscriptionIntervalOptionPreviousAttributes}. billing_interval_options.anyOf[2]
         * (Value): null. billing_schedule_owner (Optional): string or null. Who supplies billing
         * dates: flint advances the schedule after each paid renewal; external uses dates you
         * supply. Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}.
         * Value enum: "flint", "external". billing_schedule_owner.anyOf[1] (Value): string. Who
         * supplies billing dates: flint advances the schedule after each paid renewal; external
         * uses dates you supply. Change it with billing_schedule on PATCH
         * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
         * billing_schedule_owner.anyOf[2] (Value): null. billing_schedule_waiting_started_at
         * (Optional): string or null. RFC3339 timestamp.
         * billing_schedule_waiting_started_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". billing_schedule_waiting_started_at.anyOf[2]
         * (Value): null. cancel_at_period_end (Optional): boolean or null. True when the
         * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[1] (Value): boolean. True when the subscription is
         * scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[2] (Value): null. canceled_at (Optional): string or
         * null. RFC3339 timestamp. canceled_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". canceled_at.anyOf[2] (Value): null.
         * cancellation_details (Optional): {@link
         * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when,
         * and why. Present once a cancellation is requested, whether it takes effect at the end of
         * the billing period or right away. Omitted when no one asked, and removed when a
         * scheduled cancellation is undone. See cancellation_reason for voluntary and
         * payment-related cancellations. cancellation_details.anyOf[1] (Value): {@link
         * SubscriptionCancellationDetailsPreviousAttributes}. cancellation_details.anyOf[2]
         * (Value): null. cancellation_reason (Optional): string or null. Why the subscription is
         * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
         * refund fully refunds the signup order, end_after_reached when the automatic ending
         * agreement is reached, cancellation_details.requested_by when recorded, payment_failed
         * for other canceled subscriptions without a requester, and other for a scheduled
         * cancellation without a requester. Omitted otherwise. Value enum: "buyer", "merchant",
         * "integration", "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[1] (Value): string. Why the subscription is canceled or
         * scheduled to cancel. Uses signup_order_refunded when an automatic inventory refund fully
         * refunds the signup order, end_after_reached when the automatic ending agreement is
         * reached, cancellation_details.requested_by when recorded, payment_failed for other
         * canceled subscriptions without a requester, and other for a scheduled cancellation
         * without a requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
         * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[2] (Value): null. checkout_session_id (Optional): string or
         * null. ID of the checkout session that created this subscription. Null when the
         * subscription was created directly or before Flint recorded this link.
         * checkout_session_id.anyOf[1] (Value): string. ID of the checkout session that created
         * this subscription. Null when the subscription was created directly or before Flint
         * recorded this link. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
         * checkout_session_id.anyOf[2] (Value): null. client_reference (Optional): string or null.
         * The signup order's client_reference, copied when Flint creates the subscription. Your
         * server sets this reference when it creates the checkout session or order. For checkout
         * started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. client_reference.anyOf[1] (Value):
         * string. The signup order's client_reference, copied when Flint creates the subscription.
         * Your server sets this reference when it creates the checkout session or order. For
         * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
         * client_reference.anyOf[2] (Value): null. completed_cycles (Optional): integer or null.
         * Billing cycles charged so far, including cycles imported with
         * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is this
         * number plus one. completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
         * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
         * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
         * completed_cycles.anyOf[2] (Value): null. contract_end_at (Optional): string or null.
         * When the recorded contract term ends. Does not move when the subscription pauses or
         * changes plan. Flint does not stop the buyer from canceling earlier.
         * contract_end_at.anyOf[1] (Value): string. When the recorded contract term ends. Does not
         * move when the subscription pauses or changes plan. Flint does not stop the buyer from
         * canceling earlier. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * contract_end_at.anyOf[2] (Value): null. contract_start_at (Optional): string or null.
         * When the recorded contract term started. Does not move when the subscription pauses or
         * changes plan. contract_start_at.anyOf[1] (Value): string. When the recorded contract
         * term started. Does not move when the subscription pauses or changes plan. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". contract_start_at.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. current_period_end_at (Optional): string or null.
         * RFC3339 timestamp. current_period_end_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". current_period_end_at.anyOf[2]
         * (Value): null. current_period_start_at (Optional): string or null. RFC3339 timestamp.
         * current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". current_period_start_at.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The customer
         * this subscription bills. customer_id.anyOf[1] (Value): string. The customer this
         * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2]
         * (Value): null. deliveries_per_period (Optional): integer or null. Deliveries paid for by
         * one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices
         * of lines that ship are per delivery. deliveries_per_period.anyOf[1] (Value): integer.
         * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
         * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
         * maximum: 24. deliveries_per_period.anyOf[2] (Value): null. delivery (Optional): {@link
         * SubscriptionDeliveryPreviousAttributes} or null. Saved delivery preference with the
         * current delivery method display. Write responses use the same display as GET: fixed
         * shipping reflects the current method configuration, and quoted shipping shows the last
         * paid shipping amount when available. delivery.anyOf[1] (Value): {@link
         * SubscriptionDeliveryPreviousAttributes}. delivery.anyOf[2] (Value): null. delivery_hold
         * (Optional): {@link SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery
         * issue that blocks collection. Mutually exclusive with upcoming_delivery_hold.
         * delivery_hold.anyOf[1] (Value): {@link SubscriptionDeliveryHoldPreviousAttributes}.
         * delivery_hold.anyOf[2] (Value): null. delivery_interval (Optional): string or null.
         * Delivery cadence frozen from the plan. Null when no separate delivery cadence is set;
         * one delivery is made per billing period. Value enum: "daily", "weekly", "monthly",
         * "yearly", null. delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
         * the plan. Null when no separate delivery cadence is set; one delivery is made per
         * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
         * delivery_interval.anyOf[2] (Value): null. delivery_interval_count (Optional): integer or
         * null. Number of delivery intervals between deliveries. Null when no separate delivery
         * cadence is set. delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
         * intervals between deliveries. Null when no separate delivery cadence is set. Format:
         * int32. minimum: 1. delivery_interval_count.anyOf[2] (Value): null.
         * early_termination_fee_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * The fee in the recorded contract terms. Present whenever those terms include a fee. It
         * applies only to a cancellation before contract_end_at. Flint never charges it. Later
         * plan changes do not change this fee. early_termination_fee_money.anyOf[1] (Value):
         * {@link MoneyValuePreviousAttributes}. early_termination_fee_money.anyOf[2] (Value):
         * null. end_after (Optional): ({@link SubscriptionEndAfterPreviousAttributes} or null) or
         * null. Recorded automatic end condition. Null when no automatic end is set. Cycles count
         * charged billing periods, including imported completed_cycles. Pauses and skips do not
         * use cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
         * the end date, and cancellation waits for the last remaining delivery. Skipping defers a
         * delivery without consuming its entitlement. Ending never refunds. end_after.anyOf[1]
         * (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic
         * end condition. Null when no automatic end is set. Cycles count charged billing periods,
         * including imported completed_cycles. Pauses and skips do not use cycles. Already-paid
         * prepaid deliveries continue on their shifted dates, even beyond the end date, and
         * cancellation waits for the last remaining delivery. Skipping defers a delivery without
         * consuming its entitlement. Ending never refunds. end_after.anyOf[1].anyOf[1] (Value):
         * {@link SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end
         * condition, measured by charged billing cycles or a saved local calendar date.
         * end_after.anyOf[1].anyOf[2] (Value): null. end_after.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Projected end under the current schedule and committed plan
         * changes, including an earlier scheduled cancellation. A date limit preserves
         * already-paid entitlement without requiring a future charge schedule. A reached cycle
         * limit uses the last paid period end, or current_period_end_at when no paid history
         * exists; that fallback includes any skip or pause extension. A cycle limit with cycles
         * left needs a future charge schedule unless a known scheduled cancellation determines the
         * end. Paid deliveries extend the end to the last paid delivery when it is later. An
         * indefinite pause with paid deliveries owed makes the end unknown. Null when the end
         * cannot be determined or the subscription is canceled. expires_at.anyOf[1] (Value):
         * string. Projected end under the current schedule and committed plan changes, including
         * an earlier scheduled cancellation. A date limit preserves already-paid entitlement
         * without requiring a future charge schedule. A reached cycle limit uses the last paid
         * period end, or current_period_end_at when no paid history exists; that fallback includes
         * any skip or pause extension. A cycle limit with cycles left needs a future charge
         * schedule unless a known scheduled cancellation determines the end. Paid deliveries
         * extend the end to the last paid delivery when it is later. An indefinite pause with paid
         * deliveries owed makes the end unknown. Null when the end cannot be determined or the
         * subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at.anyOf[2] (Value): null. external_reference_id (Optional): string or null.
         * Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. gift_recipient (Optional): {@link
         * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this
         * is a gift subscription. customer_id stays the purchaser. Flint clears it when the
         * subscription ends and when the purchaser's data is erased. Null when the subscription
         * isn't a gift. gift_recipient.anyOf[1] (Value): {@link
         * SubscriptionGiftRecipientPreviousAttributes}. gift_recipient.anyOf[2] (Value): null.
         * has_replacement_renewal_card (Optional): boolean or null. Present and true when a
         * positive renewal balance remains and the latest failed payment used a different saved
         * card from the one currently bound. has_replacement_renewal_card.anyOf[1] (Value):
         * boolean. Present and true when a positive renewal balance remains and the latest failed
         * payment used a different saved card from the one currently bound.
         * has_replacement_renewal_card.anyOf[2] (Value): null. idempotency_key (Optional): string
         * or null. The Idempotency-Key of the request that created this resource. `null` when that
         * request sent no key, Flint created the resource, the reader isn't the caller that
         * created it (another app install, a buyer, or the merchant reading an app's or buyer's
         * record), or the caller that created an older record is unknown. Filter its list with
         * `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me`
         * responses do not include this field. idempotency_key.anyOf[1] (Value): string. The
         * Idempotency-Key of the request that created this resource. `null` when that request sent
         * no key, Flint created the resource, the reader isn't the caller that created it (another
         * app install, a buyer, or the merchant reading an app's or buyer's record), or the caller
         * that created an older record is unknown. Filter its list with `idempotency_key` to find
         * it. Recorded payloads, including replayed responses and webhook events, can return
         * `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions
         * on routes shared with merchants get `null`. `/v1/me` responses do not include this
         * field. idempotency_key.anyOf[2] (Value): null. inventory_wait (Optional): {@link
         * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery
         * waiting for stock. Buyers receive only started_at. inventory_wait.anyOf[1] (Value):
         * {@link SubscriptionInventoryWaitPreviousAttributes}. inventory_wait.anyOf[2] (Value):
         * null. is_awaiting_billing_schedule (Optional): boolean or null. True while an active or
         * trialing subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an active or trialing
         * subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[2] (Value): null. last_payment_error (Optional):
         * {@link PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure
         * while past_due. Omitted when the failed payment used a previous saved card. Buyer
         * responses omit merchant remediation and sensitive decline signals.
         * last_payment_error.anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
         * last_payment_error.anyOf[2] (Value): null. line_items (Optional): Array of {@link
         * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do
         * not change it. Adding, changing or swapping a line takes that variant's current catalog
         * price, which then stays until the line changes again. line_items.anyOf[1] (Value): Array
         * of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits
         * do not change it. Adding, changing or swapping a line takes that variant's current
         * catalog price, which then stays until the line changes again. line_items.anyOf[1][]
         * (Value): {@link SubscriptionLineItemPreviousAttributes}. line_items.anyOf[2] (Value):
         * null. merchant_id (Optional): string or null. ID of the merchant this resource belongs
         * to. merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. missed_billing_at (Optional): string or
         * null. The billing date whose payment failed, as an RFC3339 timestamp. Present only while
         * status is past_due. missed_billing_at.anyOf[1] (Value): string. The billing date whose
         * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". missed_billing_at.anyOf[2] (Value): null.
         * next_billing_at (Optional): string or null. When Flint next starts a scheduled renewal
         * charge, as an RFC3339 timestamp. Present only while a trialing or active subscription
         * has a billing date and isn't set to cancel at the end of its period. Absent when no
         * renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a
         * paused subscription resumes at scheduled_resume_at, a past_due one reports the failed
         * billing date in missed_billing_at and retries at next_retry_at, an incomplete one
         * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends
         * at scheduled_cancel_at, and an external schedule awaiting a date reports
         * is_awaiting_billing_schedule. next_billing_at.anyOf[1] (Value): string. When Flint next
         * starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
         * trialing or active subscription has a billing date and isn't set to cancel at the end of
         * its period. Absent when no renewal is scheduled: a subscription in its final billing
         * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
         * past_due one reports the failed billing date in missed_billing_at and retries at
         * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at
         * starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule
         * awaiting a date reports is_awaiting_billing_schedule. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". next_billing_at.anyOf[2] (Value): null. next_delivery_at
         * (Optional): string or null. When the next prepaid delivery order is due, shifted by a
         * timed pause. Null when the subscription has an indefinite pause, no delivery is
         * scheduled, or the subscription is canceled. next_delivery_at.anyOf[1] (Value): string.
         * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
         * subscription has an indefinite pause, no delivery is scheduled, or the subscription is
         * canceled. Format: date-time. Example: "2026-08-02T16:00:00Z". next_delivery_at.anyOf[2]
         * (Value): null. next_retry_at (Optional): string or null. Recorded automatic payment
         * retry time. Null when no retry time is available. next_retry_at.anyOf[1] (Value):
         * string. Recorded automatic payment retry time. Null when no retry time is available.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". next_retry_at.anyOf[2] (Value):
         * null. open_renewal_order_id (Optional): string or null. ID of the latest paid
         * subscription order whose shipment has not been dispatched, including a signup order
         * created by subscription billing. The order keeps its committed delivery destination
         * after preference changes and cancellation. Absent when no such order exists.
         * open_renewal_order_id.anyOf[1] (Value): string. ID of the latest paid subscription order
         * whose shipment has not been dispatched, including a signup order created by subscription
         * billing. The order keeps its committed delivery destination after preference changes and
         * cancellation. Absent when no such order exists. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". open_renewal_order_id.anyOf[2] (Value): null.
         * outstanding_money (Optional): {@link MoneyValuePreviousAttributes} or null. Unpaid
         * balance of the failed renewal order, including tax, shipping and discounts, after
         * payments and credits. Present only while status is past_due and a positive balance
         * remains. outstanding_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * outstanding_money.anyOf[2] (Value): null. pause_reason (Optional): string or null. Why
         * the subscription is paused: merchant for a pause made with your API key or dashboard,
         * buyer for the buyer's own pause, delivery_action_required for a pause during or after a
         * delivery hold, and payment_failed when renewal payment retries ran out and your dunning
         * settings pause the subscription. Omitted when the subscription is not paused. Value
         * enum: "buyer", "delivery_action_required", "merchant", "payment_failed".
         * pause_reason.anyOf[1] (Value): string. Why the subscription is paused: merchant for a
         * pause made with your API key or dashboard, buyer for the buyer's own pause,
         * delivery_action_required for a pause during or after a delivery hold, and payment_failed
         * when renewal payment retries ran out and your dunning settings pause the subscription.
         * Omitted when the subscription is not paused. Value enum: "buyer",
         * "delivery_action_required", "merchant", "payment_failed". pause_reason.anyOf[2] (Value):
         * null. paused_at (Optional): string or null. RFC3339 timestamp. paused_at.anyOf[1]
         * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * paused_at.anyOf[2] (Value): null. paused_delivery_hold (Optional): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that
         * expired and paused the subscription. Null when no stored expiry reason exists, including
         * a manual pause during an active hold, or the subscription is no longer paused for
         * delivery action. paused_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes}. paused_delivery_hold.anyOf[2]
         * (Value): null. payment_link_id (Optional): string or null. The payment link that started
         * this subscription, when there was one. payment_link_id.anyOf[1] (Value): string. The
         * payment link that started this subscription, when there was one. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_method
         * (Optional): {@link ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only
         * when `expand` includes `payment_method`; `null` when expanded and there is no related
         * payment method. payment_method.anyOf[1] (Value): {@link
         * ExpandedPaymentMethodSummaryPreviousAttributes}. payment_method.anyOf[2] (Value): null.
         * payment_method_due_at (Optional): string or null. First charge boundary while no card is
         * bound: the later of trial_end_at and next_billing_at during a trial, or the next billing
         * date for an imported period, even when that cycle's charge is zero. Recomputed when the
         * schedule changes. A trial still without a card at its boundary cancels without an order
         * or payment attempt. At that boundary, an imported subscription with a positive charge
         * that still has no card enters its normal dunning schedule without a payment attempt. For
         * an imported subscription, a zero charge completes the renewal without a card and the
         * deadline advances to the following boundary. Null when a card is bound, collection is
         * not scheduled (paused, canceled, or set to cancel at period end), an active or trialing
         * subscription is in its final end_after cycle, or an external schedule has no known
         * boundary. payment_method_due_at.anyOf[1] (Value): string. First charge boundary while no
         * card is bound: the later of trial_end_at and next_billing_at during a trial, or the next
         * billing date for an imported period, even when that cycle's charge is zero. Recomputed
         * when the schedule changes. A trial still without a card at its boundary cancels without
         * an order or payment attempt. At that boundary, an imported subscription with a positive
         * charge that still has no card enters its normal dunning schedule without a payment
         * attempt. For an imported subscription, a zero charge completes the renewal without a
         * card and the deadline advances to the following boundary. Null when a card is bound,
         * collection is not scheduled (paused, canceled, or set to cancel at period end), an
         * active or trialing subscription is in its final end_after cycle, or an external schedule
         * has no known boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * payment_method_due_at.anyOf[2] (Value): null. payment_method_id (Optional): string or
         * null. Saved payment method used for renewal charges. Null when no card is bound. Bind a
         * card to this subscription with PATCH; changing the customer's default alone does not
         * bind it. payment_method_id.anyOf[1] (Value): string. Saved payment method used for
         * renewal charges. Null when no card is bound. Bind a card to this subscription with
         * PATCH; changing the customer's default alone does not bind it. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". payment_method_id.anyOf[2] (Value): null.
         * platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes} or null. The
         * active platform fee rule for the subscription. platform_fee_rule.anyOf[1] (Value):
         * {@link PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null.
         * promotions (Optional): Array of {@link SubscriptionPromotionPreviousAttributes} or null.
         * Recurring promotions applying to the next charged cycle. Scheduled attachments are
         * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
         * promotions are excluded. promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
         * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
         * apply; signup-only and exhausted promotions are excluded. promotions.anyOf[1][] (Value):
         * {@link SubscriptionPromotionPreviousAttributes}. promotions.anyOf[2] (Value): null.
         * prorate_first_period (Optional): boolean or null. Whether this subscription was created
         * to prorate its first anchored paid period. Set at creation and never changes; starting
         * on the anchor day still bills a normal full period. prorate_first_period.anyOf[1]
         * (Value): boolean. Whether this subscription was created to prorate its first anchored
         * paid period. Set at creation and never changes; starting on the anchor day still bills a
         * normal full period. prorate_first_period.anyOf[2] (Value): null.
         * recurring_subtotal_money (Optional): {@link MoneyValuePreviousAttributes} or null. What
         * one billing period's items cost before discounts, shipping, and tax: each line's price
         * with modifiers, times quantity. It changes when items, quantity, or the plan change;
         * editing the plan doesn't change it. For the next charge, use a subscription preview in
         * next_renewal mode. `null` when a cancellation succeeds but Flint couldn't load the
         * billing snapshot afterward, so the cancel response returns it as null. Retrieve the
         * subscription again to get it. recurring_subtotal_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. recurring_subtotal_money.anyOf[2] (Value): null.
         * remaining_cycles (Optional): integer or null. Charges left for a cycle limit, bounded by
         * an earlier scheduled cancellation. Null when there is no cycle limit or the subscription
         * is canceled. remaining_cycles.anyOf[1] (Value): integer. Charges left for a cycle limit,
         * bounded by an earlier scheduled cancellation. Null when there is no cycle limit or the
         * subscription is canceled. Format: uint64. minimum: 0. remaining_cycles.anyOf[2] (Value):
         * null. remaining_prepaid_deliveries (Optional): integer or null. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. Format: int32. minimum: 0. maximum: 23. remaining_prepaid_deliveries.anyOf[2]
         * (Value): null. resume_requested_at (Optional): string or null. When Flint accepted a
         * pending resume request. Set only while paused with a resume Flint has not applied yet.
         * Clears when Flint resumes the subscription or refuses the request. `null` when the
         * subscription isn't paused or no resume request is pending. resume_requested_at.anyOf[1]
         * (Value): string. When Flint accepted a pending resume request. Set only while paused
         * with a resume Flint has not applied yet. Clears when Flint resumes the subscription or
         * refuses the request. `null` when the subscription isn't paused or no resume request is
         * pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * resume_requested_at.anyOf[2] (Value): null. scheduled_cancel_at (Optional): string or
         * null. When the scheduled cancellation takes effect: trial_end_at while trialing,
         * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
         * extend it to the last paid delivery when it is later. Null when cancel_at_period_end is
         * false or no cancellation time is available. scheduled_cancel_at.anyOf[1] (Value):
         * string. When the scheduled cancellation takes effect: trial_end_at while trialing,
         * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
         * extend it to the last paid delivery when it is later. Null when cancel_at_period_end is
         * false or no cancellation time is available. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". scheduled_cancel_at.anyOf[2] (Value): null.
         * scheduled_plan_change (Optional): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the
         * next charged renewal. Null when no plan change is scheduled. Cancel with
         * scheduled_plan_change: null on PATCH; replace through change-plan.
         * scheduled_plan_change.anyOf[1] (Value): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes}. scheduled_plan_change.anyOf[2]
         * (Value): null. scheduled_promotions (Optional): Array of {@link
         * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle
         * is after the next charged cycle, completed_cycles + 1. Always present; empty when no
         * promotions are scheduled. scheduled_promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after
         * the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
         * are scheduled. scheduled_promotions.anyOf[1][] (Value): {@link
         * SubscriptionPromotionPreviousAttributes}. scheduled_promotions.anyOf[2] (Value): null.
         * scheduled_resume_at (Optional): string or null. When a pause with a length
         * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at
         * on a prepaid subscription, or billing intervals otherwise. Null when the subscription is
         * not paused or the pause has no length, such as a pause until you resume it or the pause
         * Flint starts when a delivery hold runs out. scheduled_resume_at.anyOf[1] (Value):
         * string. When a pause with a length (pause_duration_cycles) resumes on its own: that many
         * delivery intervals after paused_at on a prepaid subscription, or billing intervals
         * otherwise. Null when the subscription is not paused or the pause has no length, such as
         * a pause until you resume it or the pause Flint starts when a delivery hold runs out.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". scheduled_resume_at.anyOf[2]
         * (Value): null. service_location (Optional): {@link
         * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
         * credential that doesn't act for the customer the buyer verified.
         * service_location.anyOf[1] (Value): {@link
         * SubscriptionServiceLocationPreviousAttributes}. service_location.anyOf[2] (Value): null.
         * starts_at (Optional): string or null. When a scheduled start's first billing period
         * begins. Present only until that first payment succeeds. starts_at.anyOf[1] (Value):
         * string. When a scheduled start's first billing period begins. Present only until that
         * first payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * starts_at.anyOf[2] (Value): null. status (Optional): string or null. Where the
         * subscription is in its lifecycle. Each value says what it means. Value enum: "trialing",
         * "active", "paused", "past_due", "canceled", "incomplete", "scheduled". status.anyOf[1]
         * (Value): string. Where the subscription is in its lifecycle. Each value says what it
         * means. Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
         * "scheduled". status.anyOf[2] (Value): null. subscription_id (Optional): string or null.
         * Stable identifier of the subscription. subscription_id.anyOf[1] (Value): string. Stable
         * identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
         * subscription_id.anyOf[2] (Value): null. subscription_plan (Optional): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. Subscription plan ID. Omitted
         * when terms_type is subscription_offer. subscription_plan_id.anyOf[1] (Value): string.
         * Subscription plan ID. Omitted when terms_type is subscription_offer. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Merchant actions allowed by the
         * subscription's state. A route can still refuse a listed action for a transient reason,
         * such as a renewal already in progress, with its own error. Always present with merchant
         * credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[1] (Value): Array of string. Merchant actions
         * allowed by the subscription's state. A route can still refuse a listed action for a
         * transient reason, such as a renewal already in progress, with its own error. Always
         * present with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle",
         * "renew", "change_plan", "change_quantity". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * SubscriptionTaxPreviousAttributes} or null. The tax the subscription's renewal, setup
         * fee and plan change orders use. `null` when they follow `tax.default_enabled` and
         * `tax.default_calculation` from your settings. Returned only to merchant credentials;
         * omitted for buyer credentials. Always present with merchant credentials. tax.anyOf[1]
         * (Value): {@link SubscriptionTaxPreviousAttributes}. tax.anyOf[2] (Value): null.
         * terms_type (Optional): string or null. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[1] (Value): string. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[2] (Value): null. test_clock_id (Optional): string or null. ID of the
         * test clock the subscription's customer was created on. The subscription bills at the
         * clock's time. Present only when the customer is on a test clock. Included only in
         * merchant responses and omitted from buyer responses. test_clock_id.anyOf[1] (Value):
         * string. ID of the test clock the subscription's customer was created on. The
         * subscription bills at the clock's time. Present only when the customer is on a test
         * clock. Included only in merchant responses and omitted from buyer responses. Example:
         * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". test_clock_id.anyOf[2] (Value): null. trial_end_at
         * (Optional): string or null. RFC3339 timestamp. trial_end_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * trial_end_at.anyOf[2] (Value): null. upcoming_delivery_hold (Optional): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for
         * the next renewal at renewal_at. Mutually exclusive with delivery_hold.
         * upcoming_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. upcoming_delivery_hold.anyOf[2]
         * (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional): integer
         * or null. Goes up with every change to the subscription, including renewals and other
         * changes Flint makes. Send it as `expected_version` to apply an update only if nothing
         * changed. version.anyOf[1] (Value): integer. Goes up with every change to the
         * subscription, including renewals and other changes Flint makes. Send it as
         * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum:
         * 0. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * UTC day of the month used for monthly and yearly billing. Applies only to
             * Flint-owned schedules. anyOf[1] (Value): integer. UTC day of the month used for
             * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
             * minimum: 1. maximum: 31. anyOf[2] (Value): null.
             */
            "billing_anchor_day"?: ((number) | (null));
            /**
             * Why billing is delayed, with the first detection time. Flint retries automatically
             * without starting payment recovery. Cleared when billing succeeds, the schedule is
             * replaced, the subscription is paused or canceled, or a card decline starts payment
             * recovery. Customer-session responses use a separate billing_hold shape with a
             * buyer-safe reason. anyOf[1] (Value): {@link
             * SubscriptionBillingHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            /**
             * How often the subscription bills now. Read with billing_interval_count: monthly with
             * a count of 3 bills quarterly. A change applies from the next renewal that has not
             * been paid; next_billing_at does not move. Value enum: "daily", "weekly", "monthly",
             * "yearly". anyOf[1] (Value): string. How often the subscription bills now. Read with
             * billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
             * from the next renewal that has not been paid; next_billing_at does not move. Value
             * enum: "daily", "weekly", "monthly", "yearly". anyOf[2] (Value): null.
             */
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            /**
             * Number of billing_interval units between charges. Changes with billing_interval.
             * anyOf[1] (Value): integer. Number of billing_interval units between charges. Changes
             * with billing_interval. Format: int32. anyOf[2] (Value): null.
             */
            "billing_interval_count"?: ((number) | (null));
            /**
             * Billing interval and count pairs the subscription can switch to. For a subscription
             * on a plan, they follow the plan's current billing_interval_options. A subscription
             * that came from an offer keeps the pairs the offer had at signup. Prices of lines
             * that ship are per delivery. Each option charges for all deliveries in its period.
             * Changing the interval does not change the per-delivery price. anyOf[1] (Value):
             * Array of {@link SubscriptionIntervalOptionPreviousAttributes}. Billing interval and
             * count pairs the subscription can switch to. For a subscription on a plan, they
             * follow the plan's current billing_interval_options. A subscription that came from an
             * offer keeps the pairs the offer had at signup. Prices of lines that ship are per
             * delivery. Each option charges for all deliveries in its period. Changing the
             * interval does not change the per-delivery price. maxItems: 12. uniqueItems: true.
             * anyOf[1][] (Value): {@link SubscriptionIntervalOptionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            /**
             * Who supplies billing dates: flint advances the schedule after each paid renewal;
             * external uses dates you supply. Change it with billing_schedule on PATCH
             * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[1]
             * (Value): string. Who supplies billing dates: flint advances the schedule after each
             * paid renewal; external uses dates you supply. Change it with billing_schedule on
             * PATCH /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[2]
             * (Value): null.
             */
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            /**
             * True when the subscription is scheduled to cancel at scheduled_cancel_at. Schedule
             * with POST /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and
             * cancel_at_period_end false. anyOf[1] (Value): boolean. True when the subscription is
             * scheduled to cancel at scheduled_cancel_at. Schedule with POST
             * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
             * false. anyOf[2] (Value): null.
             */
            "cancel_at_period_end"?: ((boolean) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "canceled_at"?: ((string) | (null));
            /**
             * Who asked to cancel, when, and why. Present once a cancellation is requested,
             * whether it takes effect at the end of the billing period or right away. Omitted when
             * no one asked, and removed when a scheduled cancellation is undone. See
             * cancellation_reason for voluntary and payment-related cancellations. anyOf[1]
             * (Value): {@link SubscriptionCancellationDetailsPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            /**
             * Why the subscription is canceled or scheduled to cancel. Uses signup_order_refunded
             * when an automatic inventory refund fully refunds the signup order, end_after_reached
             * when the automatic ending agreement is reached, cancellation_details.requested_by
             * when recorded, payment_failed for other canceled subscriptions without a requester,
             * and other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[1] (Value): string. Why the
             * subscription is canceled or scheduled to cancel. Uses signup_order_refunded when an
             * automatic inventory refund fully refunds the signup order, end_after_reached when
             * the automatic ending agreement is reached, cancellation_details.requested_by when
             * recorded, payment_failed for other canceled subscriptions without a requester, and
             * other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[2] (Value): null.
             */
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            /**
             * ID of the checkout session that created this subscription. Null when the
             * subscription was created directly or before Flint recorded this link. anyOf[1]
             * (Value): string. ID of the checkout session that created this subscription. Null
             * when the subscription was created directly or before Flint recorded this link.
             * Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_id"?: ((string) | (null));
            /**
             * The signup order's client_reference, copied when Flint creates the subscription.
             * Your server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. anyOf[1] (Value): string. The
             * signup order's client_reference, copied when Flint creates the subscription. Your
             * server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * Billing cycles charged so far, including cycles imported with
             * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is
             * this number plus one. anyOf[1] (Value): integer. Billing cycles charged so far,
             * including cycles imported with `billing_start.completed_cycles`. The next renewal
             * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "completed_cycles"?: ((number) | (null));
            /**
             * When the recorded contract term ends. Does not move when the subscription pauses or
             * changes plan. Flint does not stop the buyer from canceling earlier. anyOf[1]
             * (Value): string. When the recorded contract term ends. Does not move when the
             * subscription pauses or changes plan. Flint does not stop the buyer from canceling
             * earlier. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_end_at"?: ((string) | (null));
            /**
             * When the recorded contract term started. Does not move when the subscription pauses
             * or changes plan. anyOf[1] (Value): string. When the recorded contract term started.
             * Does not move when the subscription pauses or changes plan. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_start_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_end_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_start_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The customer this subscription bills. anyOf[1] (Value): string. The customer this
             * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value):
             * null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Deliveries paid for by one billing period, from 1 to 24. One when no separate
             * delivery cadence is set. Prices of lines that ship are per delivery. anyOf[1]
             * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when
             * no separate delivery cadence is set. Prices of lines that ship are per delivery.
             * Format: int32. minimum: 1. maximum: 24. anyOf[2] (Value): null.
             */
            "deliveries_per_period"?: ((number) | (null));
            /**
             * Saved delivery preference with the current delivery method display. Write responses
             * use the same display as GET: fixed shipping reflects the current method
             * configuration, and quoted shipping shows the last paid shipping amount when
             * available. anyOf[1] (Value): {@link SubscriptionDeliveryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            /**
             * Current delivery issue that blocks collection. Mutually exclusive with
             * upcoming_delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            /**
             * Delivery cadence frozen from the plan. Null when no separate delivery cadence is
             * set; one delivery is made per billing period. Value enum: "daily", "weekly",
             * "monthly", "yearly", null. anyOf[1] (Value): string. Delivery cadence frozen from
             * the plan. Null when no separate delivery cadence is set; one delivery is made per
             * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null. anyOf[2]
             * (Value): null.
             */
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            /**
             * Number of delivery intervals between deliveries. Null when no separate delivery
             * cadence is set. anyOf[1] (Value): integer. Number of delivery intervals between
             * deliveries. Null when no separate delivery cadence is set. Format: int32. minimum:
             * 1. anyOf[2] (Value): null.
             */
            "delivery_interval_count"?: ((number) | (null));
            /**
             * The fee in the recorded contract terms. Present whenever those terms include a fee.
             * It applies only to a cancellation before contract_end_at. Flint never charges it.
             * Later plan changes do not change this fee. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Recorded automatic end condition. Null when no automatic end is set. Cycles count
             * charged billing periods, including imported completed_cycles. Pauses and skips do
             * not use cycles. Already-paid prepaid deliveries continue on their shifted dates,
             * even beyond the end date, and cancellation waits for the last remaining delivery.
             * Skipping defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1] (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded
             * automatic end condition. Null when no automatic end is set. Cycles count charged
             * billing periods, including imported completed_cycles. Pauses and skips do not use
             * cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
             * the end date, and cancellation waits for the last remaining delivery. Skipping
             * defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1].anyOf[1] (Value): {@link SubscriptionEndAfterPreviousAttributes}. The
             * subscription's automatic end condition, measured by charged billing cycles or a
             * saved local calendar date. anyOf[1].anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            /**
             * Projected end under the current schedule and committed plan changes, including an
             * earlier scheduled cancellation. A date limit preserves already-paid entitlement
             * without requiring a future charge schedule. A reached cycle limit uses the last paid
             * period end, or current_period_end_at when no paid history exists; that fallback
             * includes any skip or pause extension. A cycle limit with cycles left needs a future
             * charge schedule unless a known scheduled cancellation determines the end. Paid
             * deliveries extend the end to the last paid delivery when it is later. An indefinite
             * pause with paid deliveries owed makes the end unknown. Null when the end cannot be
             * determined or the subscription is canceled. anyOf[1] (Value): string. Projected end
             * under the current schedule and committed plan changes, including an earlier
             * scheduled cancellation. A date limit preserves already-paid entitlement without
             * requiring a future charge schedule. A reached cycle limit uses the last paid period
             * end, or current_period_end_at when no paid history exists; that fallback includes
             * any skip or pause extension. A cycle limit with cycles left needs a future charge
             * schedule unless a known scheduled cancellation determines the end. Paid deliveries
             * extend the end to the last paid delivery when it is later. An indefinite pause with
             * paid deliveries owed makes the end unknown. Null when the end cannot be determined
             * or the subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Who receives the gift, when this is a gift subscription. customer_id stays the
             * purchaser. Flint clears it when the subscription ends and when the purchaser's data
             * is erased. Null when the subscription isn't a gift. anyOf[1] (Value): {@link
             * SubscriptionGiftRecipientPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            /**
             * Present and true when a positive renewal balance remains and the latest failed
             * payment used a different saved card from the one currently bound. anyOf[1] (Value):
             * boolean. Present and true when a positive renewal balance remains and the latest
             * failed payment used a different saved card from the one currently bound. anyOf[2]
             * (Value): null.
             */
            "has_replacement_renewal_card"?: ((boolean) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Buyer sessions on routes shared with merchants get
             * `null`. `/v1/me` responses do not include this field. anyOf[1] (Value): string. The
             * Idempotency-Key of the request that created this resource. `null` when that request
             * sent no key, Flint created the resource, the reader isn't the caller that created it
             * (another app install, a buyer, or the merchant reading an app's or buyer's record),
             * or the caller that created an older record is unknown. Filter its list with
             * `idempotency_key` to find it. Recorded payloads, including replayed responses and
             * webhook events, can return `null`. To find a key that a replay returns as `null`,
             * read the resource. Buyer sessions on routes shared with merchants get `null`.
             * `/v1/me` responses do not include this field. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Renewal or prepaid delivery waiting for stock. Buyers receive only started_at.
             * anyOf[1] (Value): {@link SubscriptionInventoryWaitPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            /**
             * True while an active or trialing subscription on an external billing schedule has no
             * next billing date. anyOf[1] (Value): boolean. True while an active or trialing
             * subscription on an external billing schedule has no next billing date. anyOf[2]
             * (Value): null.
             */
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            /**
             * Latest renewal payment failure while past_due. Omitted when the failed payment used
             * a previous saved card. Buyer responses omit merchant remediation and sensitive
             * decline signals. anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * What each renewal bills. Plan edits do not change it. Adding, changing or swapping a
             * line takes that variant's current catalog price, which then stays until the line
             * changes again. anyOf[1] (Value): Array of {@link
             * SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits do not
             * change it. Adding, changing or swapping a line takes that variant's current catalog
             * price, which then stays until the line changes again. anyOf[1][] (Value): {@link
             * SubscriptionLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The billing date whose payment failed, as an RFC3339 timestamp. Present only while
             * status is past_due. anyOf[1] (Value): string. The billing date whose payment failed,
             * as an RFC3339 timestamp. Present only while status is past_due. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "missed_billing_at"?: ((string) | (null));
            /**
             * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present
             * only while a trialing or active subscription has a billing date and isn't set to
             * cancel at the end of its period. Absent when no renewal is scheduled: a subscription
             * in its final billing cycle ends at expires_at, a paused subscription resumes at
             * scheduled_resume_at, a past_due one reports the failed billing date in
             * missed_billing_at and retries at next_retry_at, an incomplete one retries at
             * next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
             * scheduled_cancel_at, and an external schedule awaiting a date reports
             * is_awaiting_billing_schedule. anyOf[1] (Value): string. When Flint next starts a
             * scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or
             * active subscription has a billing date and isn't set to cancel at the end of its
             * period. Absent when no renewal is scheduled: a subscription in its final billing
             * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
             * past_due one reports the failed billing date in missed_billing_at and retries at
             * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins
             * at starts_at, one set to cancel ends at scheduled_cancel_at, and an external
             * schedule awaiting a date reports is_awaiting_billing_schedule. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_billing_at"?: ((string) | (null));
            /**
             * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
             * subscription has an indefinite pause, no delivery is scheduled, or the subscription
             * is canceled. anyOf[1] (Value): string. When the next prepaid delivery order is due,
             * shifted by a timed pause. Null when the subscription has an indefinite pause, no
             * delivery is scheduled, or the subscription is canceled. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_delivery_at"?: ((string) | (null));
            /**
             * Recorded automatic payment retry time. Null when no retry time is available.
             * anyOf[1] (Value): string. Recorded automatic payment retry time. Null when no retry
             * time is available. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "next_retry_at"?: ((string) | (null));
            /**
             * ID of the latest paid subscription order whose shipment has not been dispatched,
             * including a signup order created by subscription billing. The order keeps its
             * committed delivery destination after preference changes and cancellation. Absent
             * when no such order exists. anyOf[1] (Value): string. ID of the latest paid
             * subscription order whose shipment has not been dispatched, including a signup order
             * created by subscription billing. The order keeps its committed delivery destination
             * after preference changes and cancellation. Absent when no such order exists.
             * Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "open_renewal_order_id"?: ((string) | (null));
            /**
             * Unpaid balance of the failed renewal order, including tax, shipping and discounts,
             * after payments and credits. Present only while status is past_due and a positive
             * balance remains. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Why the subscription is paused: merchant for a pause made with your API key or
             * dashboard, buyer for the buyer's own pause, delivery_action_required for a pause
             * during or after a delivery hold, and payment_failed when renewal payment retries ran
             * out and your dunning settings pause the subscription. Omitted when the subscription
             * is not paused. Value enum: "buyer", "delivery_action_required", "merchant",
             * "payment_failed". anyOf[1] (Value): string. Why the subscription is paused: merchant
             * for a pause made with your API key or dashboard, buyer for the buyer's own pause,
             * delivery_action_required for a pause during or after a delivery hold, and
             * payment_failed when renewal payment retries ran out and your dunning settings pause
             * the subscription. Omitted when the subscription is not paused. Value enum: "buyer",
             * "delivery_action_required", "merchant", "payment_failed". anyOf[2] (Value): null.
             */
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paused_at"?: ((string) | (null));
            /**
             * The delivery hold that expired and paused the subscription. Null when no stored
             * expiry reason exists, including a manual pause during an active hold, or the
             * subscription is no longer paused for delivery action. anyOf[1] (Value): {@link
             * SubscriptionPausedDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            /**
             * The payment link that started this subscription, when there was one. anyOf[1]
             * (Value): string. The payment link that started this subscription, when there was
             * one. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `payment_method`; `null` when expanded and there
             * is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            /**
             * First charge boundary while no card is bound: the later of trial_end_at and
             * next_billing_at during a trial, or the next billing date for an imported period,
             * even when that cycle's charge is zero. Recomputed when the schedule changes. A trial
             * still without a card at its boundary cancels without an order or payment attempt. At
             * that boundary, an imported subscription with a positive charge that still has no
             * card enters its normal dunning schedule without a payment attempt. For an imported
             * subscription, a zero charge completes the renewal without a card and the deadline
             * advances to the following boundary. Null when a card is bound, collection is not
             * scheduled (paused, canceled, or set to cancel at period end), an active or trialing
             * subscription is in its final end_after cycle, or an external schedule has no known
             * boundary. anyOf[1] (Value): string. First charge boundary while no card is bound:
             * the later of trial_end_at and next_billing_at during a trial, or the next billing
             * date for an imported period, even when that cycle's charge is zero. Recomputed when
             * the schedule changes. A trial still without a card at its boundary cancels without
             * an order or payment attempt. At that boundary, an imported subscription with a
             * positive charge that still has no card enters its normal dunning schedule without a
             * payment attempt. For an imported subscription, a zero charge completes the renewal
             * without a card and the deadline advances to the following boundary. Null when a card
             * is bound, collection is not scheduled (paused, canceled, or set to cancel at period
             * end), an active or trialing subscription is in its final end_after cycle, or an
             * external schedule has no known boundary. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "payment_method_due_at"?: ((string) | (null));
            /**
             * Saved payment method used for renewal charges. Null when no card is bound. Bind a
             * card to this subscription with PATCH; changing the customer's default alone does not
             * bind it. anyOf[1] (Value): string. Saved payment method used for renewal charges.
             * Null when no card is bound. Bind a card to this subscription with PATCH; changing
             * the customer's default alone does not bind it. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * The active platform fee rule for the subscription. anyOf[1] (Value): {@link
             * PlatformFeeRulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * Recurring promotions applying to the next charged cycle. Scheduled attachments are
             * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
             * promotions are excluded. anyOf[1] (Value): Array of {@link
             * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
             * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when
             * none apply; signup-only and exhausted promotions are excluded. anyOf[1][] (Value):
             * {@link SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * Whether this subscription was created to prorate its first anchored paid period. Set
             * at creation and never changes; starting on the anchor day still bills a normal full
             * period. anyOf[1] (Value): boolean. Whether this subscription was created to prorate
             * its first anchored paid period. Set at creation and never changes; starting on the
             * anchor day still bills a normal full period. anyOf[2] (Value): null.
             */
            "prorate_first_period"?: ((boolean) | (null));
            /**
             * What one billing period's items cost before discounts, shipping, and tax: each
             * line's price with modifiers, times quantity. It changes when items, quantity, or the
             * plan change; editing the plan doesn't change it. For the next charge, use a
             * subscription preview in next_renewal mode. `null` when a cancellation succeeds but
             * Flint couldn't load the billing snapshot afterward, so the cancel response returns
             * it as null. Retrieve the subscription again to get it. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Charges left for a cycle limit, bounded by an earlier scheduled cancellation. Null
             * when there is no cycle limit or the subscription is canceled. anyOf[1] (Value):
             * integer. Charges left for a cycle limit, bounded by an earlier scheduled
             * cancellation. Null when there is no cycle limit or the subscription is canceled.
             * Format: uint64. minimum: 0. anyOf[2] (Value): null.
             */
            "remaining_cycles"?: ((number) | (null));
            /**
             * Paid deliveries whose delivery order Flint hasn't created yet. A paid period starts
             * with deliveries_per_period minus one. When delivery_hold is present and this count
             * is positive, fixing delivery releases an already-paid delivery with shipping waived
             * and no new charge. A next_renewal preview still estimates the next paid billing
             * cycle. Skips, holds, and pauses consume none. Frozen on cancellation. An automatic
             * refund after customer deletion can cover prepaid deliveries from a charge Flint was
             * still recording when the subscription was canceled. anyOf[1] (Value): integer. Paid
             * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
             * deliveries_per_period minus one. When delivery_hold is present and this count is
             * positive, fixing delivery releases an already-paid delivery with shipping waived and
             * no new charge. A next_renewal preview still estimates the next paid billing cycle.
             * Skips, holds, and pauses consume none. Frozen on cancellation. An automatic refund
             * after customer deletion can cover prepaid deliveries from a charge Flint was still
             * recording when the subscription was canceled. Format: int32. minimum: 0. maximum:
             * 23. anyOf[2] (Value): null.
             */
            "remaining_prepaid_deliveries"?: ((number) | (null));
            /**
             * When Flint accepted a pending resume request. Set only while paused with a resume
             * Flint has not applied yet. Clears when Flint resumes the subscription or refuses the
             * request. `null` when the subscription isn't paused or no resume request is pending.
             * anyOf[1] (Value): string. When Flint accepted a pending resume request. Set only
             * while paused with a resume Flint has not applied yet. Clears when Flint resumes the
             * subscription or refuses the request. `null` when the subscription isn't paused or no
             * resume request is pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "resume_requested_at"?: ((string) | (null));
            /**
             * When the scheduled cancellation takes effect: trial_end_at while trialing,
             * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
             * extend it to the last paid delivery when it is later. Null when cancel_at_period_end
             * is false or no cancellation time is available. anyOf[1] (Value): string. When the
             * scheduled cancellation takes effect: trial_end_at while trialing,
             * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
             * extend it to the last paid delivery when it is later. Null when cancel_at_period_end
             * is false or no cancellation time is available. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_cancel_at"?: ((string) | (null));
            /**
             * Frozen target terms for the next charged renewal. Null when no plan change is
             * scheduled. Cancel with scheduled_plan_change: null on PATCH; replace through
             * change-plan. anyOf[1] (Value): {@link
             * SubscriptionScheduledPlanChangePreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            /**
             * Attached promotions whose first_cycle is after the next charged cycle,
             * completed_cycles + 1. Always present; empty when no promotions are scheduled.
             * anyOf[1] (Value): Array of {@link SubscriptionPromotionPreviousAttributes}. Attached
             * promotions whose first_cycle is after the next charged cycle, completed_cycles + 1.
             * Always present; empty when no promotions are scheduled. anyOf[1][] (Value): {@link
             * SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * When a pause with a length (pause_duration_cycles) resumes on its own: that many
             * delivery intervals after paused_at on a prepaid subscription, or billing intervals
             * otherwise. Null when the subscription is not paused or the pause has no length, such
             * as a pause until you resume it or the pause Flint starts when a delivery hold runs
             * out. anyOf[1] (Value): string. When a pause with a length (pause_duration_cycles)
             * resumes on its own: that many delivery intervals after paused_at on a prepaid
             * subscription, or billing intervals otherwise. Null when the subscription is not
             * paused or the pause has no length, such as a pause until you resume it or the pause
             * Flint starts when a delivery hold runs out. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_resume_at"?: ((string) | (null));
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified. anyOf[1] (Value): {@link
             * SubscriptionServiceLocationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            /**
             * When a scheduled start's first billing period begins. Present only until that first
             * payment succeeds. anyOf[1] (Value): string. When a scheduled start's first billing
             * period begins. Present only until that first payment succeeds. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "starts_at"?: ((string) | (null));
            /**
             * Where the subscription is in its lifecycle. Each value says what it means. Value
             * enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
             * "scheduled". anyOf[1] (Value): string. Where the subscription is in its lifecycle.
             * Each value says what it means. Value enum: "trialing", "active", "paused",
             * "past_due", "canceled", "incomplete", "scheduled". anyOf[2] (Value): null.
             */
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            /**
             * Stable identifier of the subscription. anyOf[1] (Value): string. Stable identifier
             * of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value):
             * null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `subscription_plan`; `null` when expanded and
             * there is no related subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * Subscription plan ID. Omitted when terms_type is subscription_offer. anyOf[1]
             * (Value): string. Subscription plan ID. Omitted when terms_type is
             * subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value):
             * null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Merchant actions allowed by the subscription's state. A route can still refuse a
             * listed action for a transient reason, such as a renewal already in progress, with
             * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[1] (Value):
             * Array of string. Merchant actions allowed by the subscription's state. A route can
             * still refuse a listed action for a transient reason, such as a renewal already in
             * progress, with its own error. Always present with merchant credentials. [] enum:
             * "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
             * "change_quantity". anyOf[1][] (Value): string. Value enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            /**
             * The tax the subscription's renewal, setup fee and plan change orders use. `null`
             * when they follow `tax.default_enabled` and `tax.default_calculation` from your
             * settings. Returned only to merchant credentials; omitted for buyer credentials.
             * Always present with merchant credentials. anyOf[1] (Value): {@link
             * SubscriptionTaxPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            /**
             * Terms come from the subscription plan in subscription_plan_id, or from subscription
             * offers identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[1] (Value): string. Terms come from
             * the subscription plan in subscription_plan_id, or from subscription offers
             * identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[2] (Value): null.
             */
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            /**
             * ID of the test clock the subscription's customer was created on. The subscription
             * bills at the clock's time. Present only when the customer is on a test clock.
             * Included only in merchant responses and omitted from buyer responses. anyOf[1]
             * (Value): string. ID of the test clock the subscription's customer was created on.
             * The subscription bills at the clock's time. Present only when the customer is on a
             * test clock. Included only in merchant responses and omitted from buyer responses.
             * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". anyOf[2] (Value): null.
             */
            "test_clock_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "trial_end_at"?: ((string) | (null));
            /**
             * Delivery issue forecast for the next renewal at renewal_at. Mutually exclusive with
             * delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Goes up with every change to the subscription, including renewals and other changes
             * Flint makes. Send it as `expected_version` to apply an update only if nothing
             * changed. anyOf[1] (Value): integer. Goes up with every change to the subscription,
             * including renewals and other changes Flint makes. Send it as `expected_version` to
             * apply an update only if nothing changed. Format: uint64. minimum: 0. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "subscription.activated". */
    "event_type"?: "subscription.activated";
});
/**
 * The verification state of a subscription's delivery address: `verified`, `unverified`,
 * `needs_review`, or `unverifiable`.
 */
export type SubscriptionAddressVerification = {
    /**
     * How far verification of the address got. Each value says what it means. Value enum:
     * "verified", "unverified", "needs_review", "unverifiable".
     */
    "state": "verified" | "unverified" | "needs_review" | "unverifiable" | (string & {});
};
export type SubscriptionAddressVerificationPreviousAttributes = {
    /**
     * How far verification of the address got. Each value says what it means. Value enum:
     * "verified", "unverified", "needs_review", "unverifiable". anyOf[1] (Value): string. How far
     * verification of the address got. Each value says what it means. Value enum: "verified",
     * "unverified", "needs_review", "unverifiable". anyOf[2] (Value): null.
     */
    "state"?: (("verified" | "unverified" | "needs_review" | "unverifiable" | (string & {})) | (null));
};
/**
 * The half-open period [period_start_at, period_end_at) includes its start and excludes its end.
 * Amounts and payments_count use currency; customer and subscription counts span currencies.
 */
export type SubscriptionAnalytics = {
    /**
     * Currencies of succeeded subscription payments captured in the period, plus current active
     * and past_due billing snapshots, regardless of the currency filter. The half-open period
     * [period_start_at, period_end_at) includes its start and excludes its end. Amounts and
     * payments_count use currency; customer and subscription counts span currencies. [] (Value):
     * string.
     */
    "currencies": Array<string>;
    /**
     * ISO 4217 currency for amounts and payment counts. Defaults to the merchant's default
     * currency. The half-open period [period_start_at, period_end_at) includes its start and
     * excludes its end. Amounts and payments_count use currency; customer and subscription counts
     * span currencies. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "currency": string;
    /**
     * Exclusive resolved end instant. Omitted or future request ends resolve to the request time
     * truncated to the second. The half-open period [period_start_at, period_end_at) includes its
     * start and excludes its end. Amounts and payments_count use currency; customer and
     * subscription counts span currencies. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "period_end_at": string;
    /**
     * Inclusive start instant. The half-open period [period_start_at, period_end_at) includes its
     * start and excludes its end. Amounts and payments_count use currency; customer and
     * subscription counts span currencies. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "period_start_at": string;
    /**
     * Current persisted subscription state at computation time, cached briefly. Independent of the
     * requested period end. The half-open period [period_start_at, period_end_at) includes its
     * start and excludes its end. Amounts and payments_count use currency; customer and
     * subscription counts span currencies. The half-open period [period_start_at, period_end_at)
     * includes its start and excludes its end. Amounts and payments_count use currency; customer
     * and subscription counts span currencies.
     */
    "snapshot_metrics": SubscriptionSnapshotMetrics;
    /**
     * Subscription creation, cancellation, and payment capture metrics selected within the
     * requested period. The half-open period [period_start_at, period_end_at) includes its start
     * and excludes its end. Amounts and payments_count use currency; customer and subscription
     * counts span currencies. The half-open period [period_start_at, period_end_at) includes its
     * start and excludes its end. Amounts and payments_count use currency; customer and
     * subscription counts span currencies.
     */
    "window_metrics": SubscriptionWindowMetrics;
};
/** A response containing `SubscriptionAnalytics` data. */
export type SubscriptionAnalyticsResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The half-open period
     * [period_start_at, period_end_at) includes its start and excludes its end. Amounts and
     * payments_count use currency; customer and subscription counts span currencies.
     */
    "data": SubscriptionAnalytics;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/**
 * Why subscription billing is delayed, with the time Flint first detected it. A billing hold does
 * not mean the card was declined.
 */
export type SubscriptionBillingHold = {
    /**
     * When Flint first detected this billing hold. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "detected_at": string;
    /**
     * Why subscription billing cannot proceed. Treat unrecognized values as other. Value enum:
     * "configuration", "retrying", "platform_review", "flint_restriction",
     * "payment_account_disconnected", "automatic_tax_destination_unsupported", "other".
     */
    "reason": "configuration"
        | "retrying"
        | "platform_review"
        | "flint_restriction"
        | "payment_account_disconnected"
        | "automatic_tax_destination_unsupported"
        | "other"
        | (string & {});
    /**
     * When Flint next plans to retry a temporary billing issue, when scheduled. This is not a card
     * decline retry. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "retry_at"?: string;
};
export type SubscriptionBillingHoldPreviousAttributes = {
    /**
     * When Flint first detected this billing hold. anyOf[1] (Value): string. When Flint first
     * detected this billing hold. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
     * (Value): null.
     */
    "detected_at"?: ((string) | (null));
    /**
     * Why subscription billing cannot proceed. Treat unrecognized values as other. Value enum:
     * "configuration", "retrying", "platform_review", "flint_restriction",
     * "payment_account_disconnected", "automatic_tax_destination_unsupported", "other". anyOf[1]
     * (Value): string. Why subscription billing cannot proceed. Treat unrecognized values as
     * other. Value enum: "configuration", "retrying", "platform_review", "flint_restriction",
     * "payment_account_disconnected", "automatic_tax_destination_unsupported", "other". anyOf[2]
     * (Value): null.
     */
    "reason"?: (("configuration"
        | "retrying"
        | "platform_review"
        | "flint_restriction"
        | "payment_account_disconnected"
        | "automatic_tax_destination_unsupported"
        | "other"
        | (string & {}))
        | (null));
    /**
     * When Flint next plans to retry a temporary billing issue, when scheduled. This is not a card
     * decline retry. anyOf[1] (Value): string. When Flint next plans to retry a temporary billing
     * issue, when scheduled. This is not a card decline retry. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "retry_at"?: ((string) | (null));
};
/** The `external` variant of `SubscriptionBillingScheduleInput`. */
export type SubscriptionBillingScheduleInputExternal = {
    /**
     * Who supplies billing dates: `flint` computes each next billing date; `external` waits for
     * you to set `next_billing_at`. Value enum: "external".
     */
    "owner": "external" | (string & {});
};
/** The `external` variant of `SubscriptionBillingScheduleInput`. */
export type SubscriptionBillingScheduleInputExternalInput = {
    /**
     * Who supplies billing dates: `flint` computes each next billing date; `external` waits for
     * you to set `next_billing_at`. Value enum: "external".
     */
    "owner": "external";
};
/** The `flint` variant of `SubscriptionBillingScheduleInput`. */
export type SubscriptionBillingScheduleInputFlint = {
    /**
     * Who supplies billing dates: `flint` computes each next billing date; `external` waits for
     * you to set `next_billing_at`. Value enum: "flint".
     */
    "owner": "flint" | (string & {});
};
/** The `flint` variant of `SubscriptionBillingScheduleInput`. */
export type SubscriptionBillingScheduleInputFlintInput = {
    /**
     * Who supplies billing dates: `flint` computes each next billing date; `external` waits for
     * you to set `next_billing_at`. Value enum: "flint".
     */
    "owner": "flint";
};
/** Who owns the billing schedule when creating a subscription: Flint or an external system. */
export type SubscriptionBillingScheduleRequest = ({
    /**
     * Who supplies billing dates: `flint` computes each next billing date; `external` waits for
     * you to set `next_billing_at`. Value enum: "flint", "external".
     */
    "owner": "flint" | "external" | (string & {});
})
    & ((Exclude<SubscriptionBillingScheduleInputFlint & object, readonly unknown[]>)
    | (Exclude<SubscriptionBillingScheduleInputExternal & object, readonly unknown[]>)
    | (Record<string, unknown>));
/** Who owns the billing schedule when creating a subscription: Flint or an external system. */
export type SubscriptionBillingScheduleRequestInput = ({
    /**
     * Who supplies billing dates: `flint` computes each next billing date; `external` waits for
     * you to set `next_billing_at`. Value enum: "flint", "external".
     */
    "owner": "flint" | "external";
})
    & ((Exclude<SubscriptionBillingScheduleInputFlintInput & object, readonly unknown[]>)
    | (Exclude<SubscriptionBillingScheduleInputExternalInput & object, readonly unknown[]>));
/** The `external` variant of `SubscriptionBillingScheduleUpdateInput`. */
export type SubscriptionBillingScheduleUpdateInputExternal = {
    /**
     * Future date at which Flint attempts the next charge. Omit to preserve the date or send null
     * to clear it. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "next_billing_at"?: string | null;
    /** Who supplies billing dates after this update. Value enum: "external". */
    "owner": "external" | (string & {});
};
/** The `external` variant of `SubscriptionBillingScheduleUpdateInput`. */
export type SubscriptionBillingScheduleUpdateInputExternalInput = {
    /**
     * Future date at which Flint attempts the next charge. Omit to preserve the date or send null
     * to clear it. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "next_billing_at"?: string | globalThis.Date | null;
    /** Who supplies billing dates after this update. Value enum: "external". */
    "owner": "external";
};
/** The `flint` variant of `SubscriptionBillingScheduleUpdateInput`. */
export type SubscriptionBillingScheduleUpdateInputFlint = {
    /**
     * UTC day of the month used for monthly and yearly billing. Overrides the day inferred from a
     * moved next_billing_at. Format: int32. minimum: 1. maximum: 31.
     */
    "billing_anchor_day"?: number;
    /**
     * Future date at which Flint attempts the next charge. Format: date-time. minLength: 1.
     * Example: "2026-08-02T16:00:00Z".
     */
    "next_billing_at": string;
    /** Who supplies billing dates after this update. Value enum: "flint". */
    "owner": "flint" | (string & {});
};
/** The `flint` variant of `SubscriptionBillingScheduleUpdateInput`. */
export type SubscriptionBillingScheduleUpdateInputFlintInput = {
    /**
     * UTC day of the month used for monthly and yearly billing. Overrides the day inferred from a
     * moved next_billing_at. Format: int32. minimum: 1. maximum: 31.
     */
    "billing_anchor_day"?: number;
    /**
     * Future date at which Flint attempts the next charge. Format: date-time. minLength: 1.
     * Example: "2026-08-02T16:00:00Z".
     */
    "next_billing_at": string | globalThis.Date;
    /** Who supplies billing dates after this update. Value enum: "flint". */
    "owner": "flint";
};
/** A closed owner-specific billing schedule update. */
export type SubscriptionBillingScheduleUpdateRequest = ((SubscriptionBillingScheduleUpdateInputFlint)
    | (SubscriptionBillingScheduleUpdateInputExternal)
    | (Record<string, unknown>));
/** A closed owner-specific billing schedule update. */
export type SubscriptionBillingScheduleUpdateRequestInput = ((SubscriptionBillingScheduleUpdateInputFlintInput)
    | (SubscriptionBillingScheduleUpdateInputExternalInput));
/** The `immediate` variant of `SubscriptionBillingStartInput`. */
export type SubscriptionBillingStartInputImmediate = {
    /** Starts billing now, with the plan trial when configured. Value enum: "immediate". */
    "type": "immediate" | (string & {});
};
/** The `immediate` variant of `SubscriptionBillingStartInput`. */
export type SubscriptionBillingStartInputImmediateInput = {
    /** Starts billing now, with the plan trial when configured. Value enum: "immediate". */
    "type": "immediate";
};
/** The `imported` variant of `SubscriptionBillingStartInput`. */
export type SubscriptionBillingStartInputImported = {
    /**
     * Billing cycles already charged on the previous billing system, including the current
     * imported period. Defaults to 1 and must be at least 1. The subscription starts with this
     * completed_cycles count; its next renewal has subscription_cycle one higher. minimum: 1.
     * Default: 1.
     */
    "completed_cycles"?: number;
    /**
     * When the paid period ends on the previous system. Must be in the future. Send this when you
     * know the next charge time. Otherwise, Flint adds one billing interval to period_started_at,
     * using the store time zone for monthly and yearly intervals. Format: date-time. minLength: 1.
     * Example: "2026-08-02T16:00:00Z".
     */
    "period_ends_at"?: string;
    /**
     * Start of the already-running billing period being imported. Format: date-time. minLength: 1.
     * Example: "2026-08-02T16:00:00Z".
     */
    "period_started_at": string;
    /** Continues a billing period already paid for on another system. Value enum: "imported". */
    "type": "imported" | (string & {});
};
/** The `imported` variant of `SubscriptionBillingStartInput`. */
export type SubscriptionBillingStartInputImportedInput = {
    /**
     * Billing cycles already charged on the previous billing system, including the current
     * imported period. Defaults to 1 and must be at least 1. The subscription starts with this
     * completed_cycles count; its next renewal has subscription_cycle one higher. minimum: 1.
     * Default: 1.
     */
    "completed_cycles"?: number;
    /**
     * When the paid period ends on the previous system. Must be in the future. Send this when you
     * know the next charge time. Otherwise, Flint adds one billing interval to period_started_at,
     * using the store time zone for monthly and yearly intervals. Format: date-time. minLength: 1.
     * Example: "2026-08-02T16:00:00Z".
     */
    "period_ends_at"?: string | globalThis.Date;
    /**
     * Start of the already-running billing period being imported. Format: date-time. minLength: 1.
     * Example: "2026-08-02T16:00:00Z".
     */
    "period_started_at": string | globalThis.Date;
    /** Continues a billing period already paid for on another system. Value enum: "imported". */
    "type": "imported";
};
/** The `scheduled` variant of `SubscriptionBillingStartInput`. */
export type SubscriptionBillingStartInputScheduled = {
    /**
     * Future instant when the first billing period starts. Format: date-time. minLength: 1.
     * Example: "2026-08-02T16:00:00Z".
     */
    "starts_at": string;
    /** Starts the first billing period at starts_at. Value enum: "scheduled". */
    "type": "scheduled" | (string & {});
};
/** The `scheduled` variant of `SubscriptionBillingStartInput`. */
export type SubscriptionBillingStartInputScheduledInput = {
    /**
     * Future instant when the first billing period starts. Format: date-time. minLength: 1.
     * Example: "2026-08-02T16:00:00Z".
     */
    "starts_at": string | globalThis.Date;
    /** Starts the first billing period at starts_at. Value enum: "scheduled". */
    "type": "scheduled";
};
/** How billing begins. Send exactly one closed tagged-union branch. */
export type SubscriptionBillingStartRequest = ((SubscriptionBillingStartInputImmediate)
    | (SubscriptionBillingStartInputScheduled)
    | (SubscriptionBillingStartInputImported)
    | (Record<string, unknown>));
/** How billing begins. Send exactly one closed tagged-union branch. */
export type SubscriptionBillingStartRequestInput = ((SubscriptionBillingStartInputImmediateInput)
    | (SubscriptionBillingStartInputScheduledInput)
    | (SubscriptionBillingStartInputImportedInput));
export type SubscriptionCanceledEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookSubscription;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "billing_anchor_day"?: ((number) | (null));
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            "billing_interval_count"?: ((number) | (null));
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            "cancel_at_period_end"?: ((boolean) | (null));
            "canceled_at"?: ((string) | (null));
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            "checkout_session_id"?: ((string) | (null));
            "client_reference"?: ((string) | (null));
            "completed_cycles"?: ((number) | (null));
            "contract_end_at"?: ((string) | (null));
            "contract_start_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "current_period_end_at"?: ((string) | (null));
            "current_period_start_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deliveries_per_period"?: ((number) | (null));
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            "delivery_interval_count"?: ((number) | (null));
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            "expires_at"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            "has_replacement_renewal_card"?: ((boolean) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "missed_billing_at"?: ((string) | (null));
            "next_billing_at"?: ((string) | (null));
            "next_delivery_at"?: ((string) | (null));
            "next_retry_at"?: ((string) | (null));
            "open_renewal_order_id"?: ((string) | (null));
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            "paused_at"?: ((string) | (null));
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            "payment_method_due_at"?: ((string) | (null));
            "payment_method_id"?: ((string) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "prorate_first_period"?: ((boolean) | (null));
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            "remaining_cycles"?: ((number) | (null));
            "remaining_prepaid_deliveries"?: ((number) | (null));
            "resume_requested_at"?: ((string) | (null));
            "scheduled_cancel_at"?: ((string) | (null));
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "scheduled_resume_at"?: ((string) | (null));
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            "starts_at"?: ((string) | (null));
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            "test_clock_id"?: ((string) | (null));
            "trial_end_at"?: ((string) | (null));
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "subscription.canceled";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "actor"?: ReturnActor;
        "object": WebhookSubscription;
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "billing_anchor_day"?: ((number) | (null));
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            "billing_interval_count"?: ((number) | (null));
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            "cancel_at_period_end"?: ((boolean) | (null));
            "canceled_at"?: ((string) | (null));
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            "checkout_session_id"?: ((string) | (null));
            "client_reference"?: ((string) | (null));
            "completed_cycles"?: ((number) | (null));
            "contract_end_at"?: ((string) | (null));
            "contract_start_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "current_period_end_at"?: ((string) | (null));
            "current_period_start_at"?: ((string) | (null));
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            "customer_id"?: ((string) | (null));
            "deliveries_per_period"?: ((number) | (null));
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            "delivery_interval_count"?: ((number) | (null));
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            "expires_at"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            "has_replacement_renewal_card"?: ((boolean) | (null));
            "idempotency_key"?: ((string) | (null));
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
            "merchant_id"?: ((string) | (null));
            "metadata"?: ((MetadataMap) | (null));
            "missed_billing_at"?: ((string) | (null));
            "next_billing_at"?: ((string) | (null));
            "next_delivery_at"?: ((string) | (null));
            "next_retry_at"?: ((string) | (null));
            "open_renewal_order_id"?: ((string) | (null));
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            "paused_at"?: ((string) | (null));
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            "payment_link_id"?: ((string) | (null));
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            "payment_method_due_at"?: ((string) | (null));
            "payment_method_id"?: ((string) | (null));
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "prorate_first_period"?: ((boolean) | (null));
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            "remaining_cycles"?: ((number) | (null));
            "remaining_prepaid_deliveries"?: ((number) | (null));
            "resume_requested_at"?: ((string) | (null));
            "scheduled_cancel_at"?: ((string) | (null));
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            "scheduled_resume_at"?: ((string) | (null));
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            "starts_at"?: ((string) | (null));
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            "subscription_id"?: ((string) | (null));
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            "subscription_plan_id"?: ((string) | (null));
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            "test_clock_id"?: ((string) | (null));
            "trial_end_at"?: ((string) | (null));
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "subscription.canceled";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "subscription.canceled";
});
/**
 * The `subscription.canceled` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type SubscriptionCanceledInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookSubscription}. The resource snapshot, without
     * expansions. Webhooks omit no additional fields. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.billing_anchor_day (Optional): integer
     * or null. UTC day of the month used for monthly and yearly billing. Applies only to
     * Flint-owned schedules. previous_attributes.billing_anchor_day.anyOf[1] (Value): integer. UTC
     * day of the month used for monthly and yearly billing. Applies only to Flint-owned schedules.
     * Format: int32. minimum: 1. maximum: 31. previous_attributes.billing_anchor_day.anyOf[2]
     * (Value): null. previous_attributes.billing_hold (Optional): {@link
     * SubscriptionBillingHoldPreviousAttributes} or null. Why billing is delayed, with the first
     * detection time. Flint retries automatically without starting payment recovery. Cleared when
     * billing succeeds, the schedule is replaced, the subscription is paused or canceled, or a
     * card decline starts payment recovery. Customer-session responses use a separate billing_hold
     * shape with a buyer-safe reason. previous_attributes.billing_hold.anyOf[1] (Value): {@link
     * SubscriptionBillingHoldPreviousAttributes}. previous_attributes.billing_hold.anyOf[2]
     * (Value): null. previous_attributes.billing_interval (Optional): string or null. How often
     * the subscription bills now. Read with billing_interval_count: monthly with a count of 3
     * bills quarterly. A change applies from the next renewal that has not been paid;
     * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[1] (Value): string. How often the subscription
     * bills now. Read with billing_interval_count: monthly with a count of 3 bills quarterly. A
     * change applies from the next renewal that has not been paid; next_billing_at does not move.
     * Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_count (Optional): integer or null. Number of
     * billing_interval units between charges. Changes with billing_interval.
     * previous_attributes.billing_interval_count.anyOf[1] (Value): integer. Number of
     * billing_interval units between charges. Changes with billing_interval. Format: int32.
     * previous_attributes.billing_interval_count.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_options (Optional): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * previous_attributes.billing_interval_options.anyOf[1] (Value): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * maxItems: 12. uniqueItems: true. previous_attributes.billing_interval_options.anyOf[1][]
     * (Value): {@link SubscriptionIntervalOptionPreviousAttributes}.
     * previous_attributes.billing_interval_options.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_owner (Optional): string or null. Who supplies billing
     * dates: flint advances the schedule after each paid renewal; external uses dates you supply.
     * Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}. Value enum:
     * "flint", "external". previous_attributes.billing_schedule_owner.anyOf[1] (Value): string.
     * Who supplies billing dates: flint advances the schedule after each paid renewal; external
     * uses dates you supply. Change it with billing_schedule on PATCH
     * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
     * previous_attributes.billing_schedule_owner.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_waiting_started_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.billing_schedule_waiting_started_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.billing_schedule_waiting_started_at.anyOf[2] (Value): null.
     * previous_attributes.cancel_at_period_end (Optional): boolean or null. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[1] (Value): boolean. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[2] (Value): null.
     * previous_attributes.canceled_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.canceled_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.canceled_at.anyOf[2]
     * (Value): null. previous_attributes.cancellation_details (Optional): {@link
     * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when, and
     * why. Present once a cancellation is requested, whether it takes effect at the end of the
     * billing period or right away. Omitted when no one asked, and removed when a scheduled
     * cancellation is undone. See cancellation_reason for voluntary and payment-related
     * cancellations. previous_attributes.cancellation_details.anyOf[1] (Value): {@link
     * SubscriptionCancellationDetailsPreviousAttributes}.
     * previous_attributes.cancellation_details.anyOf[2] (Value): null.
     * previous_attributes.cancellation_reason (Optional): string or null. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[1] (Value): string. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_id (Optional): string or null. ID of the checkout
     * session that created this subscription. Null when the subscription was created directly or
     * before Flint recorded this link. previous_attributes.checkout_session_id.anyOf[1] (Value):
     * string. ID of the checkout session that created this subscription. Null when the
     * subscription was created directly or before Flint recorded this link. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_id.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * minLength: 1. maxLength: 255. previous_attributes.client_reference.anyOf[2] (Value): null.
     * previous_attributes.completed_cycles (Optional): integer or null. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one.
     * previous_attributes.completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
     * previous_attributes.completed_cycles.anyOf[2] (Value): null.
     * previous_attributes.contract_end_at (Optional): string or null. When the recorded contract
     * term ends. Does not move when the subscription pauses or changes plan. Flint does not stop
     * the buyer from canceling earlier. previous_attributes.contract_end_at.anyOf[1] (Value):
     * string. When the recorded contract term ends. Does not move when the subscription pauses or
     * changes plan. Flint does not stop the buyer from canceling earlier. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_end_at.anyOf[2] (Value): null.
     * previous_attributes.contract_start_at (Optional): string or null. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan.
     * previous_attributes.contract_start_at.anyOf[1] (Value): string. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_start_at.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.current_period_end_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.current_period_end_at.anyOf[1] (Value): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_end_at.anyOf[2] (Value): null.
     * previous_attributes.current_period_start_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_start_at.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Present only when `expand` includes `customer`; `null` when expanded and there is
     * no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The customer this
     * subscription bills. previous_attributes.customer_id.anyOf[1] (Value): string. The customer
     * this subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deliveries_per_period (Optional): integer or null. Deliveries paid for
     * by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of
     * lines that ship are per delivery. previous_attributes.deliveries_per_period.anyOf[1]
     * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when no
     * separate delivery cadence is set. Prices of lines that ship are per delivery. Format: int32.
     * minimum: 1. maximum: 24. previous_attributes.deliveries_per_period.anyOf[2] (Value): null.
     * previous_attributes.delivery (Optional): {@link SubscriptionDeliveryPreviousAttributes} or
     * null. Saved delivery preference with the current delivery method display. Write responses
     * use the same display as GET: fixed shipping reflects the current method configuration, and
     * quoted shipping shows the last paid shipping amount when available.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * SubscriptionDeliveryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_hold (Optional): {@link
     * SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery issue that blocks
     * collection. Mutually exclusive with upcoming_delivery_hold.
     * previous_attributes.delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionDeliveryHoldPreviousAttributes}. previous_attributes.delivery_hold.anyOf[2]
     * (Value): null. previous_attributes.delivery_interval (Optional): string or null. Delivery
     * cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is
     * made per billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
     * the plan. Null when no separate delivery cadence is set; one delivery is made per billing
     * period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[2] (Value): null.
     * previous_attributes.delivery_interval_count (Optional): integer or null. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set.
     * previous_attributes.delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set. Format: int32.
     * minimum: 1. previous_attributes.delivery_interval_count.anyOf[2] (Value): null.
     * previous_attributes.early_termination_fee_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. The fee in the recorded contract terms. Present
     * whenever those terms include a fee. It applies only to a cancellation before
     * contract_end_at. Flint never charges it. Later plan changes do not change this fee.
     * previous_attributes.early_termination_fee_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.early_termination_fee_money.anyOf[2]
     * (Value): null. previous_attributes.end_after (Optional): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null) or null. Recorded automatic end condition.
     * Null when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1] (Value): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic end condition. Null
     * when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1].anyOf[1] (Value): {@link
     * SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end condition,
     * measured by charged billing cycles or a saved local calendar date.
     * previous_attributes.end_after.anyOf[1].anyOf[2] (Value): null.
     * previous_attributes.end_after.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Projected end under the current schedule and committed plan
     * changes, including an earlier scheduled cancellation. A date limit preserves already-paid
     * entitlement without requiring a future charge schedule. A reached cycle limit uses the last
     * paid period end, or current_period_end_at when no paid history exists; that fallback
     * includes any skip or pause extension. A cycle limit with cycles left needs a future charge
     * schedule unless a known scheduled cancellation determines the end. Paid deliveries extend
     * the end to the last paid delivery when it is later. An indefinite pause with paid deliveries
     * owed makes the end unknown. Null when the end cannot be determined or the subscription is
     * canceled. previous_attributes.expires_at.anyOf[1] (Value): string. Projected end under the
     * current schedule and committed plan changes, including an earlier scheduled cancellation. A
     * date limit preserves already-paid entitlement without requiring a future charge schedule. A
     * reached cycle limit uses the last paid period end, or current_period_end_at when no paid
     * history exists; that fallback includes any skip or pause extension. A cycle limit with
     * cycles left needs a future charge schedule unless a known scheduled cancellation determines
     * the end. Paid deliveries extend the end to the last paid delivery when it is later. An
     * indefinite pause with paid deliveries owed makes the end unknown. Null when the end cannot
     * be determined or the subscription is canceled. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.expires_at.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.gift_recipient (Optional): {@link
     * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this is a
     * gift subscription. customer_id stays the purchaser. Flint clears it when the subscription
     * ends and when the purchaser's data is erased. Null when the subscription isn't a gift.
     * previous_attributes.gift_recipient.anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientPreviousAttributes}. previous_attributes.gift_recipient.anyOf[2]
     * (Value): null. previous_attributes.has_replacement_renewal_card (Optional): boolean or null.
     * Present and true when a positive renewal balance remains and the latest failed payment used
     * a different saved card from the one currently bound.
     * previous_attributes.has_replacement_renewal_card.anyOf[1] (Value): boolean. Present and true
     * when a positive renewal balance remains and the latest failed payment used a different saved
     * card from the one currently bound. previous_attributes.has_replacement_renewal_card.anyOf[2]
     * (Value): null. previous_attributes.idempotency_key (Optional): string or null. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null.
     * previous_attributes.inventory_wait (Optional): {@link
     * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery waiting
     * for stock. Buyers receive only started_at. previous_attributes.inventory_wait.anyOf[1]
     * (Value): {@link SubscriptionInventoryWaitPreviousAttributes}.
     * previous_attributes.inventory_wait.anyOf[2] (Value): null.
     * previous_attributes.is_awaiting_billing_schedule (Optional): boolean or null. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure while
     * past_due. Omitted when the failed payment used a previous saved card. Buyer responses omit
     * merchant remediation and sensitive decline signals.
     * previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.line_items (Optional): Array of {@link
     * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do not
     * change it. Adding, changing or swapping a line takes that variant's current catalog price,
     * which then stays until the line changes again. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills.
     * Plan edits do not change it. Adding, changing or swapping a line takes that variant's
     * current catalog price, which then stays until the line changes again.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * SubscriptionLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. ID of the merchant this
     * resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the
     * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.missed_billing_at (Optional): string or null. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due.
     * previous_attributes.missed_billing_at.anyOf[1] (Value): string. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.missed_billing_at.anyOf[2]
     * (Value): null. previous_attributes.next_billing_at (Optional): string or null. When Flint
     * next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
     * trialing or active subscription has a billing date and isn't set to cancel at the end of its
     * period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends
     * at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports
     * the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one
     * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
     * scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. previous_attributes.next_billing_at.anyOf[1] (Value): string.
     * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only
     * while a trialing or active subscription has a billing date and isn't set to cancel at the
     * end of its period. Absent when no renewal is scheduled: a subscription in its final billing
     * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due
     * one reports the failed billing date in missed_billing_at and retries at next_retry_at, an
     * incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to
     * cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.next_billing_at.anyOf[2] (Value): null.
     * previous_attributes.next_delivery_at (Optional): string or null. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled.
     * previous_attributes.next_delivery_at.anyOf[1] (Value): string. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.next_delivery_at.anyOf[2]
     * (Value): null. previous_attributes.next_retry_at (Optional): string or null. Recorded
     * automatic payment retry time. Null when no retry time is available.
     * previous_attributes.next_retry_at.anyOf[1] (Value): string. Recorded automatic payment retry
     * time. Null when no retry time is available. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.next_retry_at.anyOf[2] (Value): null.
     * previous_attributes.open_renewal_order_id (Optional): string or null. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists.
     * previous_attributes.open_renewal_order_id.anyOf[1] (Value): string. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.open_renewal_order_id.anyOf[2]
     * (Value): null. previous_attributes.outstanding_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Unpaid balance of the failed renewal order, including
     * tax, shipping and discounts, after payments and credits. Present only while status is
     * past_due and a positive balance remains. previous_attributes.outstanding_money.anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.outstanding_money.anyOf[2] (Value): null.
     * previous_attributes.pause_reason (Optional): string or null. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[1] (Value): string. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[2] (Value): null. previous_attributes.paused_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.paused_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.paused_at.anyOf[2] (Value): null.
     * previous_attributes.paused_delivery_hold (Optional): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that expired
     * and paused the subscription. Null when no stored expiry reason exists, including a manual
     * pause during an active hold, or the subscription is no longer paused for delivery action.
     * previous_attributes.paused_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes}.
     * previous_attributes.paused_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The payment link that
     * started this subscription, when there was one. previous_attributes.payment_link_id.anyOf[1]
     * (Value): string. The payment link that started this subscription, when there was one.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_method (Optional): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_method`; `null` when expanded and there is no related payment method.
     * previous_attributes.payment_method.anyOf[1] (Value): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes}. previous_attributes.payment_method.anyOf[2]
     * (Value): null. previous_attributes.payment_method_due_at (Optional): string or null. First
     * charge boundary while no card is bound: the later of trial_end_at and next_billing_at during
     * a trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. previous_attributes.payment_method_due_at.anyOf[1] (Value): string. First charge
     * boundary while no card is bound: the later of trial_end_at and next_billing_at during a
     * trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.payment_method_due_at.anyOf[2] (Value): null.
     * previous_attributes.payment_method_id (Optional): string or null. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". previous_attributes.payment_method_id.anyOf[2] (Value):
     * null. previous_attributes.platform_fee_rule (Optional): {@link
     * PlatformFeeRulePreviousAttributes} or null. The active platform fee rule for the
     * subscription. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Recurring promotions applying to the next
     * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
     * apply; signup-only and exhausted promotions are excluded.
     * previous_attributes.promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next charged
     * cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none apply;
     * signup-only and exhausted promotions are excluded. previous_attributes.promotions.anyOf[1][]
     * (Value): {@link SubscriptionPromotionPreviousAttributes}.
     * previous_attributes.promotions.anyOf[2] (Value): null.
     * previous_attributes.prorate_first_period (Optional): boolean or null. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[1] (Value): boolean. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[2] (Value): null.
     * previous_attributes.recurring_subtotal_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. What one billing period's items cost before
     * discounts, shipping, and tax: each line's price with modifiers, times quantity. It changes
     * when items, quantity, or the plan change; editing the plan doesn't change it. For the next
     * charge, use a subscription preview in next_renewal mode. `null` when a cancellation succeeds
     * but Flint couldn't load the billing snapshot afterward, so the cancel response returns it as
     * null. Retrieve the subscription again to get it.
     * previous_attributes.recurring_subtotal_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.recurring_subtotal_money.anyOf[2]
     * (Value): null. previous_attributes.remaining_cycles (Optional): integer or null. Charges
     * left for a cycle limit, bounded by an earlier scheduled cancellation. Null when there is no
     * cycle limit or the subscription is canceled. previous_attributes.remaining_cycles.anyOf[1]
     * (Value): integer. Charges left for a cycle limit, bounded by an earlier scheduled
     * cancellation. Null when there is no cycle limit or the subscription is canceled. Format:
     * uint64. minimum: 0. previous_attributes.remaining_cycles.anyOf[2] (Value): null.
     * previous_attributes.remaining_prepaid_deliveries (Optional): integer or null. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. previous_attributes.remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. Format: int32. minimum: 0. maximum: 23.
     * previous_attributes.remaining_prepaid_deliveries.anyOf[2] (Value): null.
     * previous_attributes.resume_requested_at (Optional): string or null. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending.
     * previous_attributes.resume_requested_at.anyOf[1] (Value): string. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.resume_requested_at.anyOf[2] (Value): null.
     * previous_attributes.scheduled_cancel_at (Optional): string or null. When the scheduled
     * cancellation takes effect: trial_end_at while trialing, current_period_end_at while active,
     * or next_retry_at while past_due. Paid deliveries extend it to the last paid delivery when it
     * is later. Null when cancel_at_period_end is false or no cancellation time is available.
     * previous_attributes.scheduled_cancel_at.anyOf[1] (Value): string. When the scheduled
     * cancellation takes effect: trial_end_at while trialing, current_period_end_at while active,
     * or next_retry_at while past_due. Paid deliveries extend it to the last paid delivery when it
     * is later. Null when cancel_at_period_end is false or no cancellation time is available.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.scheduled_cancel_at.anyOf[2] (Value): null.
     * previous_attributes.scheduled_plan_change (Optional): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the next
     * charged renewal. Null when no plan change is scheduled. Cancel with scheduled_plan_change:
     * null on PATCH; replace through change-plan.
     * previous_attributes.scheduled_plan_change.anyOf[1] (Value): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes}.
     * previous_attributes.scheduled_plan_change.anyOf[2] (Value): null.
     * previous_attributes.scheduled_promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle is
     * after the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
     * are scheduled. previous_attributes.scheduled_promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after the
     * next charged cycle, completed_cycles + 1. Always present; empty when no promotions are
     * scheduled. previous_attributes.scheduled_promotions.anyOf[1][] (Value): {@link
     * SubscriptionPromotionPreviousAttributes}. previous_attributes.scheduled_promotions.anyOf[2]
     * (Value): null. previous_attributes.scheduled_resume_at (Optional): string or null. When a
     * pause with a length (pause_duration_cycles) resumes on its own: that many delivery intervals
     * after paused_at on a prepaid subscription, or billing intervals otherwise. Null when the
     * subscription is not paused or the pause has no length, such as a pause until you resume it
     * or the pause Flint starts when a delivery hold runs out.
     * previous_attributes.scheduled_resume_at.anyOf[1] (Value): string. When a pause with a length
     * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at on
     * a prepaid subscription, or billing intervals otherwise. Null when the subscription is not
     * paused or the pause has no length, such as a pause until you resume it or the pause Flint
     * starts when a delivery hold runs out. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.scheduled_resume_at.anyOf[2] (Value): null.
     * previous_attributes.service_location (Optional): {@link
     * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
     * credential that doesn't act for the customer the buyer verified.
     * previous_attributes.service_location.anyOf[1] (Value): {@link
     * SubscriptionServiceLocationPreviousAttributes}.
     * previous_attributes.service_location.anyOf[2] (Value): null. previous_attributes.starts_at
     * (Optional): string or null. When a scheduled start's first billing period begins. Present
     * only until that first payment succeeds. previous_attributes.starts_at.anyOf[1] (Value):
     * string. When a scheduled start's first billing period begins. Present only until that first
     * payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.starts_at.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Where the subscription is in its lifecycle. Each value says what it means.
     * Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
     * "scheduled". previous_attributes.status.anyOf[1] (Value): string. Where the subscription is
     * in its lifecycle. Each value says what it means. Value enum: "trialing", "active", "paused",
     * "past_due", "canceled", "incomplete", "scheduled". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.subscription_id (Optional): string or null. Stable
     * identifier of the subscription. previous_attributes.subscription_id.anyOf[1] (Value):
     * string. Stable identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
     * includes `subscription_plan`; `null` when expanded and there is no related subscription
     * plan. previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. Subscription plan ID.
     * Omitted when terms_type is subscription_offer.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. Subscription plan ID.
     * Omitted when terms_type is subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     * previous_attributes.subscription_plan_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Merchant actions
     * allowed by the subscription's state. A route can still refuse a listed action for a
     * transient reason, such as a renewal already in progress, with its own error. Always present
     * with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew",
     * "change_plan", "change_quantity". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Merchant actions allowed by the subscription's state. A route can still
     * refuse a listed action for a transient reason, such as a renewal already in progress, with
     * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
     * "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "cancel",
     * "pause", "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.tax
     * (Optional): {@link SubscriptionTaxPreviousAttributes} or null. The tax the subscription's
     * renewal, setup fee and plan change orders use. `null` when they follow `tax.default_enabled`
     * and `tax.default_calculation` from your settings. Returned only to merchant credentials;
     * omitted for buyer credentials. Always present with merchant credentials.
     * previous_attributes.tax.anyOf[1] (Value): {@link SubscriptionTaxPreviousAttributes}.
     * previous_attributes.tax.anyOf[2] (Value): null. previous_attributes.terms_type (Optional):
     * string or null. Terms come from the subscription plan in subscription_plan_id, or from
     * subscription offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[1] (Value):
     * string. Terms come from the subscription plan in subscription_plan_id, or from subscription
     * offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[2] (Value):
     * null. previous_attributes.test_clock_id (Optional): string or null. ID of the test clock the
     * subscription's customer was created on. The subscription bills at the clock's time. Present
     * only when the customer is on a test clock. Included only in merchant responses and omitted
     * from buyer responses. previous_attributes.test_clock_id.anyOf[1] (Value): string. ID of the
     * test clock the subscription's customer was created on. The subscription bills at the clock's
     * time. Present only when the customer is on a test clock. Included only in merchant responses
     * and omitted from buyer responses. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     * previous_attributes.test_clock_id.anyOf[2] (Value): null. previous_attributes.trial_end_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.trial_end_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.trial_end_at.anyOf[2] (Value): null.
     * previous_attributes.upcoming_delivery_hold (Optional): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for the
     * next renewal at renewal_at. Mutually exclusive with delivery_hold.
     * previous_attributes.upcoming_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes}.
     * previous_attributes.upcoming_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Goes up with every change to
     * the subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed.
     * previous_attributes.version.anyOf[1] (Value): integer. Goes up with every change to the
     * subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum: 0.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /** The resource snapshot, without expansions. Webhooks omit no additional fields. */
        "object": WebhookSubscription;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. billing_anchor_day (Optional): integer or null.
         * UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned
         * schedules. billing_anchor_day.anyOf[1] (Value): integer. UTC day of the month used for
         * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
         * minimum: 1. maximum: 31. billing_anchor_day.anyOf[2] (Value): null. billing_hold
         * (Optional): {@link SubscriptionBillingHoldPreviousAttributes} or null. Why billing is
         * delayed, with the first detection time. Flint retries automatically without starting
         * payment recovery. Cleared when billing succeeds, the schedule is replaced, the
         * subscription is paused or canceled, or a card decline starts payment recovery.
         * Customer-session responses use a separate billing_hold shape with a buyer-safe reason.
         * billing_hold.anyOf[1] (Value): {@link SubscriptionBillingHoldPreviousAttributes}.
         * billing_hold.anyOf[2] (Value): null. billing_interval (Optional): string or null. How
         * often the subscription bills now. Read with billing_interval_count: monthly with a count
         * of 3 bills quarterly. A change applies from the next renewal that has not been paid;
         * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
         * billing_interval.anyOf[1] (Value): string. How often the subscription bills now. Read
         * with billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
         * from the next renewal that has not been paid; next_billing_at does not move. Value enum:
         * "daily", "weekly", "monthly", "yearly". billing_interval.anyOf[2] (Value): null.
         * billing_interval_count (Optional): integer or null. Number of billing_interval units
         * between charges. Changes with billing_interval. billing_interval_count.anyOf[1] (Value):
         * integer. Number of billing_interval units between charges. Changes with
         * billing_interval. Format: int32. billing_interval_count.anyOf[2] (Value): null.
         * billing_interval_options (Optional): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs
         * the subscription can switch to. For a subscription on a plan, they follow the plan's
         * current billing_interval_options. A subscription that came from an offer keeps the pairs
         * the offer had at signup. Prices of lines that ship are per delivery. Each option charges
         * for all deliveries in its period. Changing the interval does not change the per-delivery
         * price. billing_interval_options.anyOf[1] (Value): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
         * subscription can switch to. For a subscription on a plan, they follow the plan's current
         * billing_interval_options. A subscription that came from an offer keeps the pairs the
         * offer had at signup. Prices of lines that ship are per delivery. Each option charges for
         * all deliveries in its period. Changing the interval does not change the per-delivery
         * price. maxItems: 12. uniqueItems: true. billing_interval_options.anyOf[1][] (Value):
         * {@link SubscriptionIntervalOptionPreviousAttributes}. billing_interval_options.anyOf[2]
         * (Value): null. billing_schedule_owner (Optional): string or null. Who supplies billing
         * dates: flint advances the schedule after each paid renewal; external uses dates you
         * supply. Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}.
         * Value enum: "flint", "external". billing_schedule_owner.anyOf[1] (Value): string. Who
         * supplies billing dates: flint advances the schedule after each paid renewal; external
         * uses dates you supply. Change it with billing_schedule on PATCH
         * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
         * billing_schedule_owner.anyOf[2] (Value): null. billing_schedule_waiting_started_at
         * (Optional): string or null. RFC3339 timestamp.
         * billing_schedule_waiting_started_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". billing_schedule_waiting_started_at.anyOf[2]
         * (Value): null. cancel_at_period_end (Optional): boolean or null. True when the
         * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[1] (Value): boolean. True when the subscription is
         * scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[2] (Value): null. canceled_at (Optional): string or
         * null. RFC3339 timestamp. canceled_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". canceled_at.anyOf[2] (Value): null.
         * cancellation_details (Optional): {@link
         * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when,
         * and why. Present once a cancellation is requested, whether it takes effect at the end of
         * the billing period or right away. Omitted when no one asked, and removed when a
         * scheduled cancellation is undone. See cancellation_reason for voluntary and
         * payment-related cancellations. cancellation_details.anyOf[1] (Value): {@link
         * SubscriptionCancellationDetailsPreviousAttributes}. cancellation_details.anyOf[2]
         * (Value): null. cancellation_reason (Optional): string or null. Why the subscription is
         * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
         * refund fully refunds the signup order, end_after_reached when the automatic ending
         * agreement is reached, cancellation_details.requested_by when recorded, payment_failed
         * for other canceled subscriptions without a requester, and other for a scheduled
         * cancellation without a requester. Omitted otherwise. Value enum: "buyer", "merchant",
         * "integration", "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[1] (Value): string. Why the subscription is canceled or
         * scheduled to cancel. Uses signup_order_refunded when an automatic inventory refund fully
         * refunds the signup order, end_after_reached when the automatic ending agreement is
         * reached, cancellation_details.requested_by when recorded, payment_failed for other
         * canceled subscriptions without a requester, and other for a scheduled cancellation
         * without a requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
         * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[2] (Value): null. checkout_session_id (Optional): string or
         * null. ID of the checkout session that created this subscription. Null when the
         * subscription was created directly or before Flint recorded this link.
         * checkout_session_id.anyOf[1] (Value): string. ID of the checkout session that created
         * this subscription. Null when the subscription was created directly or before Flint
         * recorded this link. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
         * checkout_session_id.anyOf[2] (Value): null. client_reference (Optional): string or null.
         * The signup order's client_reference, copied when Flint creates the subscription. Your
         * server sets this reference when it creates the checkout session or order. For checkout
         * started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. client_reference.anyOf[1] (Value):
         * string. The signup order's client_reference, copied when Flint creates the subscription.
         * Your server sets this reference when it creates the checkout session or order. For
         * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
         * client_reference.anyOf[2] (Value): null. completed_cycles (Optional): integer or null.
         * Billing cycles charged so far, including cycles imported with
         * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is this
         * number plus one. completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
         * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
         * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
         * completed_cycles.anyOf[2] (Value): null. contract_end_at (Optional): string or null.
         * When the recorded contract term ends. Does not move when the subscription pauses or
         * changes plan. Flint does not stop the buyer from canceling earlier.
         * contract_end_at.anyOf[1] (Value): string. When the recorded contract term ends. Does not
         * move when the subscription pauses or changes plan. Flint does not stop the buyer from
         * canceling earlier. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * contract_end_at.anyOf[2] (Value): null. contract_start_at (Optional): string or null.
         * When the recorded contract term started. Does not move when the subscription pauses or
         * changes plan. contract_start_at.anyOf[1] (Value): string. When the recorded contract
         * term started. Does not move when the subscription pauses or changes plan. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". contract_start_at.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. current_period_end_at (Optional): string or null.
         * RFC3339 timestamp. current_period_end_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". current_period_end_at.anyOf[2]
         * (Value): null. current_period_start_at (Optional): string or null. RFC3339 timestamp.
         * current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". current_period_start_at.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The customer
         * this subscription bills. customer_id.anyOf[1] (Value): string. The customer this
         * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2]
         * (Value): null. deliveries_per_period (Optional): integer or null. Deliveries paid for by
         * one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices
         * of lines that ship are per delivery. deliveries_per_period.anyOf[1] (Value): integer.
         * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
         * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
         * maximum: 24. deliveries_per_period.anyOf[2] (Value): null. delivery (Optional): {@link
         * SubscriptionDeliveryPreviousAttributes} or null. Saved delivery preference with the
         * current delivery method display. Write responses use the same display as GET: fixed
         * shipping reflects the current method configuration, and quoted shipping shows the last
         * paid shipping amount when available. delivery.anyOf[1] (Value): {@link
         * SubscriptionDeliveryPreviousAttributes}. delivery.anyOf[2] (Value): null. delivery_hold
         * (Optional): {@link SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery
         * issue that blocks collection. Mutually exclusive with upcoming_delivery_hold.
         * delivery_hold.anyOf[1] (Value): {@link SubscriptionDeliveryHoldPreviousAttributes}.
         * delivery_hold.anyOf[2] (Value): null. delivery_interval (Optional): string or null.
         * Delivery cadence frozen from the plan. Null when no separate delivery cadence is set;
         * one delivery is made per billing period. Value enum: "daily", "weekly", "monthly",
         * "yearly", null. delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
         * the plan. Null when no separate delivery cadence is set; one delivery is made per
         * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
         * delivery_interval.anyOf[2] (Value): null. delivery_interval_count (Optional): integer or
         * null. Number of delivery intervals between deliveries. Null when no separate delivery
         * cadence is set. delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
         * intervals between deliveries. Null when no separate delivery cadence is set. Format:
         * int32. minimum: 1. delivery_interval_count.anyOf[2] (Value): null.
         * early_termination_fee_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * The fee in the recorded contract terms. Present whenever those terms include a fee. It
         * applies only to a cancellation before contract_end_at. Flint never charges it. Later
         * plan changes do not change this fee. early_termination_fee_money.anyOf[1] (Value):
         * {@link MoneyValuePreviousAttributes}. early_termination_fee_money.anyOf[2] (Value):
         * null. end_after (Optional): ({@link SubscriptionEndAfterPreviousAttributes} or null) or
         * null. Recorded automatic end condition. Null when no automatic end is set. Cycles count
         * charged billing periods, including imported completed_cycles. Pauses and skips do not
         * use cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
         * the end date, and cancellation waits for the last remaining delivery. Skipping defers a
         * delivery without consuming its entitlement. Ending never refunds. end_after.anyOf[1]
         * (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic
         * end condition. Null when no automatic end is set. Cycles count charged billing periods,
         * including imported completed_cycles. Pauses and skips do not use cycles. Already-paid
         * prepaid deliveries continue on their shifted dates, even beyond the end date, and
         * cancellation waits for the last remaining delivery. Skipping defers a delivery without
         * consuming its entitlement. Ending never refunds. end_after.anyOf[1].anyOf[1] (Value):
         * {@link SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end
         * condition, measured by charged billing cycles or a saved local calendar date.
         * end_after.anyOf[1].anyOf[2] (Value): null. end_after.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Projected end under the current schedule and committed plan
         * changes, including an earlier scheduled cancellation. A date limit preserves
         * already-paid entitlement without requiring a future charge schedule. A reached cycle
         * limit uses the last paid period end, or current_period_end_at when no paid history
         * exists; that fallback includes any skip or pause extension. A cycle limit with cycles
         * left needs a future charge schedule unless a known scheduled cancellation determines the
         * end. Paid deliveries extend the end to the last paid delivery when it is later. An
         * indefinite pause with paid deliveries owed makes the end unknown. Null when the end
         * cannot be determined or the subscription is canceled. expires_at.anyOf[1] (Value):
         * string. Projected end under the current schedule and committed plan changes, including
         * an earlier scheduled cancellation. A date limit preserves already-paid entitlement
         * without requiring a future charge schedule. A reached cycle limit uses the last paid
         * period end, or current_period_end_at when no paid history exists; that fallback includes
         * any skip or pause extension. A cycle limit with cycles left needs a future charge
         * schedule unless a known scheduled cancellation determines the end. Paid deliveries
         * extend the end to the last paid delivery when it is later. An indefinite pause with paid
         * deliveries owed makes the end unknown. Null when the end cannot be determined or the
         * subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at.anyOf[2] (Value): null. external_reference_id (Optional): string or null.
         * Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. gift_recipient (Optional): {@link
         * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this
         * is a gift subscription. customer_id stays the purchaser. Flint clears it when the
         * subscription ends and when the purchaser's data is erased. Null when the subscription
         * isn't a gift. gift_recipient.anyOf[1] (Value): {@link
         * SubscriptionGiftRecipientPreviousAttributes}. gift_recipient.anyOf[2] (Value): null.
         * has_replacement_renewal_card (Optional): boolean or null. Present and true when a
         * positive renewal balance remains and the latest failed payment used a different saved
         * card from the one currently bound. has_replacement_renewal_card.anyOf[1] (Value):
         * boolean. Present and true when a positive renewal balance remains and the latest failed
         * payment used a different saved card from the one currently bound.
         * has_replacement_renewal_card.anyOf[2] (Value): null. idempotency_key (Optional): string
         * or null. The Idempotency-Key of the request that created this resource. `null` when that
         * request sent no key, Flint created the resource, the reader isn't the caller that
         * created it (another app install, a buyer, or the merchant reading an app's or buyer's
         * record), or the caller that created an older record is unknown. Filter its list with
         * `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me`
         * responses do not include this field. idempotency_key.anyOf[1] (Value): string. The
         * Idempotency-Key of the request that created this resource. `null` when that request sent
         * no key, Flint created the resource, the reader isn't the caller that created it (another
         * app install, a buyer, or the merchant reading an app's or buyer's record), or the caller
         * that created an older record is unknown. Filter its list with `idempotency_key` to find
         * it. Recorded payloads, including replayed responses and webhook events, can return
         * `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions
         * on routes shared with merchants get `null`. `/v1/me` responses do not include this
         * field. idempotency_key.anyOf[2] (Value): null. inventory_wait (Optional): {@link
         * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery
         * waiting for stock. Buyers receive only started_at. inventory_wait.anyOf[1] (Value):
         * {@link SubscriptionInventoryWaitPreviousAttributes}. inventory_wait.anyOf[2] (Value):
         * null. is_awaiting_billing_schedule (Optional): boolean or null. True while an active or
         * trialing subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an active or trialing
         * subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[2] (Value): null. last_payment_error (Optional):
         * {@link PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure
         * while past_due. Omitted when the failed payment used a previous saved card. Buyer
         * responses omit merchant remediation and sensitive decline signals.
         * last_payment_error.anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
         * last_payment_error.anyOf[2] (Value): null. line_items (Optional): Array of {@link
         * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do
         * not change it. Adding, changing or swapping a line takes that variant's current catalog
         * price, which then stays until the line changes again. line_items.anyOf[1] (Value): Array
         * of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits
         * do not change it. Adding, changing or swapping a line takes that variant's current
         * catalog price, which then stays until the line changes again. line_items.anyOf[1][]
         * (Value): {@link SubscriptionLineItemPreviousAttributes}. line_items.anyOf[2] (Value):
         * null. merchant_id (Optional): string or null. ID of the merchant this resource belongs
         * to. merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. missed_billing_at (Optional): string or
         * null. The billing date whose payment failed, as an RFC3339 timestamp. Present only while
         * status is past_due. missed_billing_at.anyOf[1] (Value): string. The billing date whose
         * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". missed_billing_at.anyOf[2] (Value): null.
         * next_billing_at (Optional): string or null. When Flint next starts a scheduled renewal
         * charge, as an RFC3339 timestamp. Present only while a trialing or active subscription
         * has a billing date and isn't set to cancel at the end of its period. Absent when no
         * renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a
         * paused subscription resumes at scheduled_resume_at, a past_due one reports the failed
         * billing date in missed_billing_at and retries at next_retry_at, an incomplete one
         * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends
         * at scheduled_cancel_at, and an external schedule awaiting a date reports
         * is_awaiting_billing_schedule. next_billing_at.anyOf[1] (Value): string. When Flint next
         * starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
         * trialing or active subscription has a billing date and isn't set to cancel at the end of
         * its period. Absent when no renewal is scheduled: a subscription in its final billing
         * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
         * past_due one reports the failed billing date in missed_billing_at and retries at
         * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at
         * starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule
         * awaiting a date reports is_awaiting_billing_schedule. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". next_billing_at.anyOf[2] (Value): null. next_delivery_at
         * (Optional): string or null. When the next prepaid delivery order is due, shifted by a
         * timed pause. Null when the subscription has an indefinite pause, no delivery is
         * scheduled, or the subscription is canceled. next_delivery_at.anyOf[1] (Value): string.
         * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
         * subscription has an indefinite pause, no delivery is scheduled, or the subscription is
         * canceled. Format: date-time. Example: "2026-08-02T16:00:00Z". next_delivery_at.anyOf[2]
         * (Value): null. next_retry_at (Optional): string or null. Recorded automatic payment
         * retry time. Null when no retry time is available. next_retry_at.anyOf[1] (Value):
         * string. Recorded automatic payment retry time. Null when no retry time is available.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". next_retry_at.anyOf[2] (Value):
         * null. open_renewal_order_id (Optional): string or null. ID of the latest paid
         * subscription order whose shipment has not been dispatched, including a signup order
         * created by subscription billing. The order keeps its committed delivery destination
         * after preference changes and cancellation. Absent when no such order exists.
         * open_renewal_order_id.anyOf[1] (Value): string. ID of the latest paid subscription order
         * whose shipment has not been dispatched, including a signup order created by subscription
         * billing. The order keeps its committed delivery destination after preference changes and
         * cancellation. Absent when no such order exists. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". open_renewal_order_id.anyOf[2] (Value): null.
         * outstanding_money (Optional): {@link MoneyValuePreviousAttributes} or null. Unpaid
         * balance of the failed renewal order, including tax, shipping and discounts, after
         * payments and credits. Present only while status is past_due and a positive balance
         * remains. outstanding_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * outstanding_money.anyOf[2] (Value): null. pause_reason (Optional): string or null. Why
         * the subscription is paused: merchant for a pause made with your API key or dashboard,
         * buyer for the buyer's own pause, delivery_action_required for a pause during or after a
         * delivery hold, and payment_failed when renewal payment retries ran out and your dunning
         * settings pause the subscription. Omitted when the subscription is not paused. Value
         * enum: "buyer", "delivery_action_required", "merchant", "payment_failed".
         * pause_reason.anyOf[1] (Value): string. Why the subscription is paused: merchant for a
         * pause made with your API key or dashboard, buyer for the buyer's own pause,
         * delivery_action_required for a pause during or after a delivery hold, and payment_failed
         * when renewal payment retries ran out and your dunning settings pause the subscription.
         * Omitted when the subscription is not paused. Value enum: "buyer",
         * "delivery_action_required", "merchant", "payment_failed". pause_reason.anyOf[2] (Value):
         * null. paused_at (Optional): string or null. RFC3339 timestamp. paused_at.anyOf[1]
         * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * paused_at.anyOf[2] (Value): null. paused_delivery_hold (Optional): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that
         * expired and paused the subscription. Null when no stored expiry reason exists, including
         * a manual pause during an active hold, or the subscription is no longer paused for
         * delivery action. paused_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes}. paused_delivery_hold.anyOf[2]
         * (Value): null. payment_link_id (Optional): string or null. The payment link that started
         * this subscription, when there was one. payment_link_id.anyOf[1] (Value): string. The
         * payment link that started this subscription, when there was one. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_method
         * (Optional): {@link ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only
         * when `expand` includes `payment_method`; `null` when expanded and there is no related
         * payment method. payment_method.anyOf[1] (Value): {@link
         * ExpandedPaymentMethodSummaryPreviousAttributes}. payment_method.anyOf[2] (Value): null.
         * payment_method_due_at (Optional): string or null. First charge boundary while no card is
         * bound: the later of trial_end_at and next_billing_at during a trial, or the next billing
         * date for an imported period, even when that cycle's charge is zero. Recomputed when the
         * schedule changes. A trial still without a card at its boundary cancels without an order
         * or payment attempt. At that boundary, an imported subscription with a positive charge
         * that still has no card enters its normal dunning schedule without a payment attempt. For
         * an imported subscription, a zero charge completes the renewal without a card and the
         * deadline advances to the following boundary. Null when a card is bound, collection is
         * not scheduled (paused, canceled, or set to cancel at period end), an active or trialing
         * subscription is in its final end_after cycle, or an external schedule has no known
         * boundary. payment_method_due_at.anyOf[1] (Value): string. First charge boundary while no
         * card is bound: the later of trial_end_at and next_billing_at during a trial, or the next
         * billing date for an imported period, even when that cycle's charge is zero. Recomputed
         * when the schedule changes. A trial still without a card at its boundary cancels without
         * an order or payment attempt. At that boundary, an imported subscription with a positive
         * charge that still has no card enters its normal dunning schedule without a payment
         * attempt. For an imported subscription, a zero charge completes the renewal without a
         * card and the deadline advances to the following boundary. Null when a card is bound,
         * collection is not scheduled (paused, canceled, or set to cancel at period end), an
         * active or trialing subscription is in its final end_after cycle, or an external schedule
         * has no known boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * payment_method_due_at.anyOf[2] (Value): null. payment_method_id (Optional): string or
         * null. Saved payment method used for renewal charges. Null when no card is bound. Bind a
         * card to this subscription with PATCH; changing the customer's default alone does not
         * bind it. payment_method_id.anyOf[1] (Value): string. Saved payment method used for
         * renewal charges. Null when no card is bound. Bind a card to this subscription with
         * PATCH; changing the customer's default alone does not bind it. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". payment_method_id.anyOf[2] (Value): null.
         * platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes} or null. The
         * active platform fee rule for the subscription. platform_fee_rule.anyOf[1] (Value):
         * {@link PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null.
         * promotions (Optional): Array of {@link SubscriptionPromotionPreviousAttributes} or null.
         * Recurring promotions applying to the next charged cycle. Scheduled attachments are
         * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
         * promotions are excluded. promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
         * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
         * apply; signup-only and exhausted promotions are excluded. promotions.anyOf[1][] (Value):
         * {@link SubscriptionPromotionPreviousAttributes}. promotions.anyOf[2] (Value): null.
         * prorate_first_period (Optional): boolean or null. Whether this subscription was created
         * to prorate its first anchored paid period. Set at creation and never changes; starting
         * on the anchor day still bills a normal full period. prorate_first_period.anyOf[1]
         * (Value): boolean. Whether this subscription was created to prorate its first anchored
         * paid period. Set at creation and never changes; starting on the anchor day still bills a
         * normal full period. prorate_first_period.anyOf[2] (Value): null.
         * recurring_subtotal_money (Optional): {@link MoneyValuePreviousAttributes} or null. What
         * one billing period's items cost before discounts, shipping, and tax: each line's price
         * with modifiers, times quantity. It changes when items, quantity, or the plan change;
         * editing the plan doesn't change it. For the next charge, use a subscription preview in
         * next_renewal mode. `null` when a cancellation succeeds but Flint couldn't load the
         * billing snapshot afterward, so the cancel response returns it as null. Retrieve the
         * subscription again to get it. recurring_subtotal_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. recurring_subtotal_money.anyOf[2] (Value): null.
         * remaining_cycles (Optional): integer or null. Charges left for a cycle limit, bounded by
         * an earlier scheduled cancellation. Null when there is no cycle limit or the subscription
         * is canceled. remaining_cycles.anyOf[1] (Value): integer. Charges left for a cycle limit,
         * bounded by an earlier scheduled cancellation. Null when there is no cycle limit or the
         * subscription is canceled. Format: uint64. minimum: 0. remaining_cycles.anyOf[2] (Value):
         * null. remaining_prepaid_deliveries (Optional): integer or null. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. Format: int32. minimum: 0. maximum: 23. remaining_prepaid_deliveries.anyOf[2]
         * (Value): null. resume_requested_at (Optional): string or null. When Flint accepted a
         * pending resume request. Set only while paused with a resume Flint has not applied yet.
         * Clears when Flint resumes the subscription or refuses the request. `null` when the
         * subscription isn't paused or no resume request is pending. resume_requested_at.anyOf[1]
         * (Value): string. When Flint accepted a pending resume request. Set only while paused
         * with a resume Flint has not applied yet. Clears when Flint resumes the subscription or
         * refuses the request. `null` when the subscription isn't paused or no resume request is
         * pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * resume_requested_at.anyOf[2] (Value): null. scheduled_cancel_at (Optional): string or
         * null. When the scheduled cancellation takes effect: trial_end_at while trialing,
         * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
         * extend it to the last paid delivery when it is later. Null when cancel_at_period_end is
         * false or no cancellation time is available. scheduled_cancel_at.anyOf[1] (Value):
         * string. When the scheduled cancellation takes effect: trial_end_at while trialing,
         * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
         * extend it to the last paid delivery when it is later. Null when cancel_at_period_end is
         * false or no cancellation time is available. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". scheduled_cancel_at.anyOf[2] (Value): null.
         * scheduled_plan_change (Optional): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the
         * next charged renewal. Null when no plan change is scheduled. Cancel with
         * scheduled_plan_change: null on PATCH; replace through change-plan.
         * scheduled_plan_change.anyOf[1] (Value): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes}. scheduled_plan_change.anyOf[2]
         * (Value): null. scheduled_promotions (Optional): Array of {@link
         * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle
         * is after the next charged cycle, completed_cycles + 1. Always present; empty when no
         * promotions are scheduled. scheduled_promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after
         * the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
         * are scheduled. scheduled_promotions.anyOf[1][] (Value): {@link
         * SubscriptionPromotionPreviousAttributes}. scheduled_promotions.anyOf[2] (Value): null.
         * scheduled_resume_at (Optional): string or null. When a pause with a length
         * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at
         * on a prepaid subscription, or billing intervals otherwise. Null when the subscription is
         * not paused or the pause has no length, such as a pause until you resume it or the pause
         * Flint starts when a delivery hold runs out. scheduled_resume_at.anyOf[1] (Value):
         * string. When a pause with a length (pause_duration_cycles) resumes on its own: that many
         * delivery intervals after paused_at on a prepaid subscription, or billing intervals
         * otherwise. Null when the subscription is not paused or the pause has no length, such as
         * a pause until you resume it or the pause Flint starts when a delivery hold runs out.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". scheduled_resume_at.anyOf[2]
         * (Value): null. service_location (Optional): {@link
         * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
         * credential that doesn't act for the customer the buyer verified.
         * service_location.anyOf[1] (Value): {@link
         * SubscriptionServiceLocationPreviousAttributes}. service_location.anyOf[2] (Value): null.
         * starts_at (Optional): string or null. When a scheduled start's first billing period
         * begins. Present only until that first payment succeeds. starts_at.anyOf[1] (Value):
         * string. When a scheduled start's first billing period begins. Present only until that
         * first payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * starts_at.anyOf[2] (Value): null. status (Optional): string or null. Where the
         * subscription is in its lifecycle. Each value says what it means. Value enum: "trialing",
         * "active", "paused", "past_due", "canceled", "incomplete", "scheduled". status.anyOf[1]
         * (Value): string. Where the subscription is in its lifecycle. Each value says what it
         * means. Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
         * "scheduled". status.anyOf[2] (Value): null. subscription_id (Optional): string or null.
         * Stable identifier of the subscription. subscription_id.anyOf[1] (Value): string. Stable
         * identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
         * subscription_id.anyOf[2] (Value): null. subscription_plan (Optional): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. Subscription plan ID. Omitted
         * when terms_type is subscription_offer. subscription_plan_id.anyOf[1] (Value): string.
         * Subscription plan ID. Omitted when terms_type is subscription_offer. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Merchant actions allowed by the
         * subscription's state. A route can still refuse a listed action for a transient reason,
         * such as a renewal already in progress, with its own error. Always present with merchant
         * credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[1] (Value): Array of string. Merchant actions
         * allowed by the subscription's state. A route can still refuse a listed action for a
         * transient reason, such as a renewal already in progress, with its own error. Always
         * present with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle",
         * "renew", "change_plan", "change_quantity". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * SubscriptionTaxPreviousAttributes} or null. The tax the subscription's renewal, setup
         * fee and plan change orders use. `null` when they follow `tax.default_enabled` and
         * `tax.default_calculation` from your settings. Returned only to merchant credentials;
         * omitted for buyer credentials. Always present with merchant credentials. tax.anyOf[1]
         * (Value): {@link SubscriptionTaxPreviousAttributes}. tax.anyOf[2] (Value): null.
         * terms_type (Optional): string or null. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[1] (Value): string. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[2] (Value): null. test_clock_id (Optional): string or null. ID of the
         * test clock the subscription's customer was created on. The subscription bills at the
         * clock's time. Present only when the customer is on a test clock. Included only in
         * merchant responses and omitted from buyer responses. test_clock_id.anyOf[1] (Value):
         * string. ID of the test clock the subscription's customer was created on. The
         * subscription bills at the clock's time. Present only when the customer is on a test
         * clock. Included only in merchant responses and omitted from buyer responses. Example:
         * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". test_clock_id.anyOf[2] (Value): null. trial_end_at
         * (Optional): string or null. RFC3339 timestamp. trial_end_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * trial_end_at.anyOf[2] (Value): null. upcoming_delivery_hold (Optional): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for
         * the next renewal at renewal_at. Mutually exclusive with delivery_hold.
         * upcoming_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. upcoming_delivery_hold.anyOf[2]
         * (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional): integer
         * or null. Goes up with every change to the subscription, including renewals and other
         * changes Flint makes. Send it as `expected_version` to apply an update only if nothing
         * changed. version.anyOf[1] (Value): integer. Goes up with every change to the
         * subscription, including renewals and other changes Flint makes. Send it as
         * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum:
         * 0. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * UTC day of the month used for monthly and yearly billing. Applies only to
             * Flint-owned schedules. anyOf[1] (Value): integer. UTC day of the month used for
             * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
             * minimum: 1. maximum: 31. anyOf[2] (Value): null.
             */
            "billing_anchor_day"?: ((number) | (null));
            /**
             * Why billing is delayed, with the first detection time. Flint retries automatically
             * without starting payment recovery. Cleared when billing succeeds, the schedule is
             * replaced, the subscription is paused or canceled, or a card decline starts payment
             * recovery. Customer-session responses use a separate billing_hold shape with a
             * buyer-safe reason. anyOf[1] (Value): {@link
             * SubscriptionBillingHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            /**
             * How often the subscription bills now. Read with billing_interval_count: monthly with
             * a count of 3 bills quarterly. A change applies from the next renewal that has not
             * been paid; next_billing_at does not move. Value enum: "daily", "weekly", "monthly",
             * "yearly". anyOf[1] (Value): string. How often the subscription bills now. Read with
             * billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
             * from the next renewal that has not been paid; next_billing_at does not move. Value
             * enum: "daily", "weekly", "monthly", "yearly". anyOf[2] (Value): null.
             */
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            /**
             * Number of billing_interval units between charges. Changes with billing_interval.
             * anyOf[1] (Value): integer. Number of billing_interval units between charges. Changes
             * with billing_interval. Format: int32. anyOf[2] (Value): null.
             */
            "billing_interval_count"?: ((number) | (null));
            /**
             * Billing interval and count pairs the subscription can switch to. For a subscription
             * on a plan, they follow the plan's current billing_interval_options. A subscription
             * that came from an offer keeps the pairs the offer had at signup. Prices of lines
             * that ship are per delivery. Each option charges for all deliveries in its period.
             * Changing the interval does not change the per-delivery price. anyOf[1] (Value):
             * Array of {@link SubscriptionIntervalOptionPreviousAttributes}. Billing interval and
             * count pairs the subscription can switch to. For a subscription on a plan, they
             * follow the plan's current billing_interval_options. A subscription that came from an
             * offer keeps the pairs the offer had at signup. Prices of lines that ship are per
             * delivery. Each option charges for all deliveries in its period. Changing the
             * interval does not change the per-delivery price. maxItems: 12. uniqueItems: true.
             * anyOf[1][] (Value): {@link SubscriptionIntervalOptionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            /**
             * Who supplies billing dates: flint advances the schedule after each paid renewal;
             * external uses dates you supply. Change it with billing_schedule on PATCH
             * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[1]
             * (Value): string. Who supplies billing dates: flint advances the schedule after each
             * paid renewal; external uses dates you supply. Change it with billing_schedule on
             * PATCH /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[2]
             * (Value): null.
             */
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            /**
             * True when the subscription is scheduled to cancel at scheduled_cancel_at. Schedule
             * with POST /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and
             * cancel_at_period_end false. anyOf[1] (Value): boolean. True when the subscription is
             * scheduled to cancel at scheduled_cancel_at. Schedule with POST
             * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
             * false. anyOf[2] (Value): null.
             */
            "cancel_at_period_end"?: ((boolean) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "canceled_at"?: ((string) | (null));
            /**
             * Who asked to cancel, when, and why. Present once a cancellation is requested,
             * whether it takes effect at the end of the billing period or right away. Omitted when
             * no one asked, and removed when a scheduled cancellation is undone. See
             * cancellation_reason for voluntary and payment-related cancellations. anyOf[1]
             * (Value): {@link SubscriptionCancellationDetailsPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            /**
             * Why the subscription is canceled or scheduled to cancel. Uses signup_order_refunded
             * when an automatic inventory refund fully refunds the signup order, end_after_reached
             * when the automatic ending agreement is reached, cancellation_details.requested_by
             * when recorded, payment_failed for other canceled subscriptions without a requester,
             * and other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[1] (Value): string. Why the
             * subscription is canceled or scheduled to cancel. Uses signup_order_refunded when an
             * automatic inventory refund fully refunds the signup order, end_after_reached when
             * the automatic ending agreement is reached, cancellation_details.requested_by when
             * recorded, payment_failed for other canceled subscriptions without a requester, and
             * other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[2] (Value): null.
             */
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            /**
             * ID of the checkout session that created this subscription. Null when the
             * subscription was created directly or before Flint recorded this link. anyOf[1]
             * (Value): string. ID of the checkout session that created this subscription. Null
             * when the subscription was created directly or before Flint recorded this link.
             * Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_id"?: ((string) | (null));
            /**
             * The signup order's client_reference, copied when Flint creates the subscription.
             * Your server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. anyOf[1] (Value): string. The
             * signup order's client_reference, copied when Flint creates the subscription. Your
             * server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * Billing cycles charged so far, including cycles imported with
             * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is
             * this number plus one. anyOf[1] (Value): integer. Billing cycles charged so far,
             * including cycles imported with `billing_start.completed_cycles`. The next renewal
             * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "completed_cycles"?: ((number) | (null));
            /**
             * When the recorded contract term ends. Does not move when the subscription pauses or
             * changes plan. Flint does not stop the buyer from canceling earlier. anyOf[1]
             * (Value): string. When the recorded contract term ends. Does not move when the
             * subscription pauses or changes plan. Flint does not stop the buyer from canceling
             * earlier. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_end_at"?: ((string) | (null));
            /**
             * When the recorded contract term started. Does not move when the subscription pauses
             * or changes plan. anyOf[1] (Value): string. When the recorded contract term started.
             * Does not move when the subscription pauses or changes plan. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_start_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_end_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_start_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The customer this subscription bills. anyOf[1] (Value): string. The customer this
             * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value):
             * null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Deliveries paid for by one billing period, from 1 to 24. One when no separate
             * delivery cadence is set. Prices of lines that ship are per delivery. anyOf[1]
             * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when
             * no separate delivery cadence is set. Prices of lines that ship are per delivery.
             * Format: int32. minimum: 1. maximum: 24. anyOf[2] (Value): null.
             */
            "deliveries_per_period"?: ((number) | (null));
            /**
             * Saved delivery preference with the current delivery method display. Write responses
             * use the same display as GET: fixed shipping reflects the current method
             * configuration, and quoted shipping shows the last paid shipping amount when
             * available. anyOf[1] (Value): {@link SubscriptionDeliveryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            /**
             * Current delivery issue that blocks collection. Mutually exclusive with
             * upcoming_delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            /**
             * Delivery cadence frozen from the plan. Null when no separate delivery cadence is
             * set; one delivery is made per billing period. Value enum: "daily", "weekly",
             * "monthly", "yearly", null. anyOf[1] (Value): string. Delivery cadence frozen from
             * the plan. Null when no separate delivery cadence is set; one delivery is made per
             * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null. anyOf[2]
             * (Value): null.
             */
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            /**
             * Number of delivery intervals between deliveries. Null when no separate delivery
             * cadence is set. anyOf[1] (Value): integer. Number of delivery intervals between
             * deliveries. Null when no separate delivery cadence is set. Format: int32. minimum:
             * 1. anyOf[2] (Value): null.
             */
            "delivery_interval_count"?: ((number) | (null));
            /**
             * The fee in the recorded contract terms. Present whenever those terms include a fee.
             * It applies only to a cancellation before contract_end_at. Flint never charges it.
             * Later plan changes do not change this fee. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Recorded automatic end condition. Null when no automatic end is set. Cycles count
             * charged billing periods, including imported completed_cycles. Pauses and skips do
             * not use cycles. Already-paid prepaid deliveries continue on their shifted dates,
             * even beyond the end date, and cancellation waits for the last remaining delivery.
             * Skipping defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1] (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded
             * automatic end condition. Null when no automatic end is set. Cycles count charged
             * billing periods, including imported completed_cycles. Pauses and skips do not use
             * cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
             * the end date, and cancellation waits for the last remaining delivery. Skipping
             * defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1].anyOf[1] (Value): {@link SubscriptionEndAfterPreviousAttributes}. The
             * subscription's automatic end condition, measured by charged billing cycles or a
             * saved local calendar date. anyOf[1].anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            /**
             * Projected end under the current schedule and committed plan changes, including an
             * earlier scheduled cancellation. A date limit preserves already-paid entitlement
             * without requiring a future charge schedule. A reached cycle limit uses the last paid
             * period end, or current_period_end_at when no paid history exists; that fallback
             * includes any skip or pause extension. A cycle limit with cycles left needs a future
             * charge schedule unless a known scheduled cancellation determines the end. Paid
             * deliveries extend the end to the last paid delivery when it is later. An indefinite
             * pause with paid deliveries owed makes the end unknown. Null when the end cannot be
             * determined or the subscription is canceled. anyOf[1] (Value): string. Projected end
             * under the current schedule and committed plan changes, including an earlier
             * scheduled cancellation. A date limit preserves already-paid entitlement without
             * requiring a future charge schedule. A reached cycle limit uses the last paid period
             * end, or current_period_end_at when no paid history exists; that fallback includes
             * any skip or pause extension. A cycle limit with cycles left needs a future charge
             * schedule unless a known scheduled cancellation determines the end. Paid deliveries
             * extend the end to the last paid delivery when it is later. An indefinite pause with
             * paid deliveries owed makes the end unknown. Null when the end cannot be determined
             * or the subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Who receives the gift, when this is a gift subscription. customer_id stays the
             * purchaser. Flint clears it when the subscription ends and when the purchaser's data
             * is erased. Null when the subscription isn't a gift. anyOf[1] (Value): {@link
             * SubscriptionGiftRecipientPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            /**
             * Present and true when a positive renewal balance remains and the latest failed
             * payment used a different saved card from the one currently bound. anyOf[1] (Value):
             * boolean. Present and true when a positive renewal balance remains and the latest
             * failed payment used a different saved card from the one currently bound. anyOf[2]
             * (Value): null.
             */
            "has_replacement_renewal_card"?: ((boolean) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Buyer sessions on routes shared with merchants get
             * `null`. `/v1/me` responses do not include this field. anyOf[1] (Value): string. The
             * Idempotency-Key of the request that created this resource. `null` when that request
             * sent no key, Flint created the resource, the reader isn't the caller that created it
             * (another app install, a buyer, or the merchant reading an app's or buyer's record),
             * or the caller that created an older record is unknown. Filter its list with
             * `idempotency_key` to find it. Recorded payloads, including replayed responses and
             * webhook events, can return `null`. To find a key that a replay returns as `null`,
             * read the resource. Buyer sessions on routes shared with merchants get `null`.
             * `/v1/me` responses do not include this field. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Renewal or prepaid delivery waiting for stock. Buyers receive only started_at.
             * anyOf[1] (Value): {@link SubscriptionInventoryWaitPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            /**
             * True while an active or trialing subscription on an external billing schedule has no
             * next billing date. anyOf[1] (Value): boolean. True while an active or trialing
             * subscription on an external billing schedule has no next billing date. anyOf[2]
             * (Value): null.
             */
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            /**
             * Latest renewal payment failure while past_due. Omitted when the failed payment used
             * a previous saved card. Buyer responses omit merchant remediation and sensitive
             * decline signals. anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * What each renewal bills. Plan edits do not change it. Adding, changing or swapping a
             * line takes that variant's current catalog price, which then stays until the line
             * changes again. anyOf[1] (Value): Array of {@link
             * SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits do not
             * change it. Adding, changing or swapping a line takes that variant's current catalog
             * price, which then stays until the line changes again. anyOf[1][] (Value): {@link
             * SubscriptionLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The billing date whose payment failed, as an RFC3339 timestamp. Present only while
             * status is past_due. anyOf[1] (Value): string. The billing date whose payment failed,
             * as an RFC3339 timestamp. Present only while status is past_due. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "missed_billing_at"?: ((string) | (null));
            /**
             * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present
             * only while a trialing or active subscription has a billing date and isn't set to
             * cancel at the end of its period. Absent when no renewal is scheduled: a subscription
             * in its final billing cycle ends at expires_at, a paused subscription resumes at
             * scheduled_resume_at, a past_due one reports the failed billing date in
             * missed_billing_at and retries at next_retry_at, an incomplete one retries at
             * next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
             * scheduled_cancel_at, and an external schedule awaiting a date reports
             * is_awaiting_billing_schedule. anyOf[1] (Value): string. When Flint next starts a
             * scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or
             * active subscription has a billing date and isn't set to cancel at the end of its
             * period. Absent when no renewal is scheduled: a subscription in its final billing
             * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
             * past_due one reports the failed billing date in missed_billing_at and retries at
             * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins
             * at starts_at, one set to cancel ends at scheduled_cancel_at, and an external
             * schedule awaiting a date reports is_awaiting_billing_schedule. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_billing_at"?: ((string) | (null));
            /**
             * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
             * subscription has an indefinite pause, no delivery is scheduled, or the subscription
             * is canceled. anyOf[1] (Value): string. When the next prepaid delivery order is due,
             * shifted by a timed pause. Null when the subscription has an indefinite pause, no
             * delivery is scheduled, or the subscription is canceled. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_delivery_at"?: ((string) | (null));
            /**
             * Recorded automatic payment retry time. Null when no retry time is available.
             * anyOf[1] (Value): string. Recorded automatic payment retry time. Null when no retry
             * time is available. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "next_retry_at"?: ((string) | (null));
            /**
             * ID of the latest paid subscription order whose shipment has not been dispatched,
             * including a signup order created by subscription billing. The order keeps its
             * committed delivery destination after preference changes and cancellation. Absent
             * when no such order exists. anyOf[1] (Value): string. ID of the latest paid
             * subscription order whose shipment has not been dispatched, including a signup order
             * created by subscription billing. The order keeps its committed delivery destination
             * after preference changes and cancellation. Absent when no such order exists.
             * Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "open_renewal_order_id"?: ((string) | (null));
            /**
             * Unpaid balance of the failed renewal order, including tax, shipping and discounts,
             * after payments and credits. Present only while status is past_due and a positive
             * balance remains. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Why the subscription is paused: merchant for a pause made with your API key or
             * dashboard, buyer for the buyer's own pause, delivery_action_required for a pause
             * during or after a delivery hold, and payment_failed when renewal payment retries ran
             * out and your dunning settings pause the subscription. Omitted when the subscription
             * is not paused. Value enum: "buyer", "delivery_action_required", "merchant",
             * "payment_failed". anyOf[1] (Value): string. Why the subscription is paused: merchant
             * for a pause made with your API key or dashboard, buyer for the buyer's own pause,
             * delivery_action_required for a pause during or after a delivery hold, and
             * payment_failed when renewal payment retries ran out and your dunning settings pause
             * the subscription. Omitted when the subscription is not paused. Value enum: "buyer",
             * "delivery_action_required", "merchant", "payment_failed". anyOf[2] (Value): null.
             */
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paused_at"?: ((string) | (null));
            /**
             * The delivery hold that expired and paused the subscription. Null when no stored
             * expiry reason exists, including a manual pause during an active hold, or the
             * subscription is no longer paused for delivery action. anyOf[1] (Value): {@link
             * SubscriptionPausedDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            /**
             * The payment link that started this subscription, when there was one. anyOf[1]
             * (Value): string. The payment link that started this subscription, when there was
             * one. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `payment_method`; `null` when expanded and there
             * is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            /**
             * First charge boundary while no card is bound: the later of trial_end_at and
             * next_billing_at during a trial, or the next billing date for an imported period,
             * even when that cycle's charge is zero. Recomputed when the schedule changes. A trial
             * still without a card at its boundary cancels without an order or payment attempt. At
             * that boundary, an imported subscription with a positive charge that still has no
             * card enters its normal dunning schedule without a payment attempt. For an imported
             * subscription, a zero charge completes the renewal without a card and the deadline
             * advances to the following boundary. Null when a card is bound, collection is not
             * scheduled (paused, canceled, or set to cancel at period end), an active or trialing
             * subscription is in its final end_after cycle, or an external schedule has no known
             * boundary. anyOf[1] (Value): string. First charge boundary while no card is bound:
             * the later of trial_end_at and next_billing_at during a trial, or the next billing
             * date for an imported period, even when that cycle's charge is zero. Recomputed when
             * the schedule changes. A trial still without a card at its boundary cancels without
             * an order or payment attempt. At that boundary, an imported subscription with a
             * positive charge that still has no card enters its normal dunning schedule without a
             * payment attempt. For an imported subscription, a zero charge completes the renewal
             * without a card and the deadline advances to the following boundary. Null when a card
             * is bound, collection is not scheduled (paused, canceled, or set to cancel at period
             * end), an active or trialing subscription is in its final end_after cycle, or an
             * external schedule has no known boundary. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "payment_method_due_at"?: ((string) | (null));
            /**
             * Saved payment method used for renewal charges. Null when no card is bound. Bind a
             * card to this subscription with PATCH; changing the customer's default alone does not
             * bind it. anyOf[1] (Value): string. Saved payment method used for renewal charges.
             * Null when no card is bound. Bind a card to this subscription with PATCH; changing
             * the customer's default alone does not bind it. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * The active platform fee rule for the subscription. anyOf[1] (Value): {@link
             * PlatformFeeRulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * Recurring promotions applying to the next charged cycle. Scheduled attachments are
             * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
             * promotions are excluded. anyOf[1] (Value): Array of {@link
             * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
             * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when
             * none apply; signup-only and exhausted promotions are excluded. anyOf[1][] (Value):
             * {@link SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * Whether this subscription was created to prorate its first anchored paid period. Set
             * at creation and never changes; starting on the anchor day still bills a normal full
             * period. anyOf[1] (Value): boolean. Whether this subscription was created to prorate
             * its first anchored paid period. Set at creation and never changes; starting on the
             * anchor day still bills a normal full period. anyOf[2] (Value): null.
             */
            "prorate_first_period"?: ((boolean) | (null));
            /**
             * What one billing period's items cost before discounts, shipping, and tax: each
             * line's price with modifiers, times quantity. It changes when items, quantity, or the
             * plan change; editing the plan doesn't change it. For the next charge, use a
             * subscription preview in next_renewal mode. `null` when a cancellation succeeds but
             * Flint couldn't load the billing snapshot afterward, so the cancel response returns
             * it as null. Retrieve the subscription again to get it. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Charges left for a cycle limit, bounded by an earlier scheduled cancellation. Null
             * when there is no cycle limit or the subscription is canceled. anyOf[1] (Value):
             * integer. Charges left for a cycle limit, bounded by an earlier scheduled
             * cancellation. Null when there is no cycle limit or the subscription is canceled.
             * Format: uint64. minimum: 0. anyOf[2] (Value): null.
             */
            "remaining_cycles"?: ((number) | (null));
            /**
             * Paid deliveries whose delivery order Flint hasn't created yet. A paid period starts
             * with deliveries_per_period minus one. When delivery_hold is present and this count
             * is positive, fixing delivery releases an already-paid delivery with shipping waived
             * and no new charge. A next_renewal preview still estimates the next paid billing
             * cycle. Skips, holds, and pauses consume none. Frozen on cancellation. An automatic
             * refund after customer deletion can cover prepaid deliveries from a charge Flint was
             * still recording when the subscription was canceled. anyOf[1] (Value): integer. Paid
             * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
             * deliveries_per_period minus one. When delivery_hold is present and this count is
             * positive, fixing delivery releases an already-paid delivery with shipping waived and
             * no new charge. A next_renewal preview still estimates the next paid billing cycle.
             * Skips, holds, and pauses consume none. Frozen on cancellation. An automatic refund
             * after customer deletion can cover prepaid deliveries from a charge Flint was still
             * recording when the subscription was canceled. Format: int32. minimum: 0. maximum:
             * 23. anyOf[2] (Value): null.
             */
            "remaining_prepaid_deliveries"?: ((number) | (null));
            /**
             * When Flint accepted a pending resume request. Set only while paused with a resume
             * Flint has not applied yet. Clears when Flint resumes the subscription or refuses the
             * request. `null` when the subscription isn't paused or no resume request is pending.
             * anyOf[1] (Value): string. When Flint accepted a pending resume request. Set only
             * while paused with a resume Flint has not applied yet. Clears when Flint resumes the
             * subscription or refuses the request. `null` when the subscription isn't paused or no
             * resume request is pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "resume_requested_at"?: ((string) | (null));
            /**
             * When the scheduled cancellation takes effect: trial_end_at while trialing,
             * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
             * extend it to the last paid delivery when it is later. Null when cancel_at_period_end
             * is false or no cancellation time is available. anyOf[1] (Value): string. When the
             * scheduled cancellation takes effect: trial_end_at while trialing,
             * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
             * extend it to the last paid delivery when it is later. Null when cancel_at_period_end
             * is false or no cancellation time is available. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_cancel_at"?: ((string) | (null));
            /**
             * Frozen target terms for the next charged renewal. Null when no plan change is
             * scheduled. Cancel with scheduled_plan_change: null on PATCH; replace through
             * change-plan. anyOf[1] (Value): {@link
             * SubscriptionScheduledPlanChangePreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            /**
             * Attached promotions whose first_cycle is after the next charged cycle,
             * completed_cycles + 1. Always present; empty when no promotions are scheduled.
             * anyOf[1] (Value): Array of {@link SubscriptionPromotionPreviousAttributes}. Attached
             * promotions whose first_cycle is after the next charged cycle, completed_cycles + 1.
             * Always present; empty when no promotions are scheduled. anyOf[1][] (Value): {@link
             * SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * When a pause with a length (pause_duration_cycles) resumes on its own: that many
             * delivery intervals after paused_at on a prepaid subscription, or billing intervals
             * otherwise. Null when the subscription is not paused or the pause has no length, such
             * as a pause until you resume it or the pause Flint starts when a delivery hold runs
             * out. anyOf[1] (Value): string. When a pause with a length (pause_duration_cycles)
             * resumes on its own: that many delivery intervals after paused_at on a prepaid
             * subscription, or billing intervals otherwise. Null when the subscription is not
             * paused or the pause has no length, such as a pause until you resume it or the pause
             * Flint starts when a delivery hold runs out. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_resume_at"?: ((string) | (null));
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified. anyOf[1] (Value): {@link
             * SubscriptionServiceLocationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            /**
             * When a scheduled start's first billing period begins. Present only until that first
             * payment succeeds. anyOf[1] (Value): string. When a scheduled start's first billing
             * period begins. Present only until that first payment succeeds. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "starts_at"?: ((string) | (null));
            /**
             * Where the subscription is in its lifecycle. Each value says what it means. Value
             * enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
             * "scheduled". anyOf[1] (Value): string. Where the subscription is in its lifecycle.
             * Each value says what it means. Value enum: "trialing", "active", "paused",
             * "past_due", "canceled", "incomplete", "scheduled". anyOf[2] (Value): null.
             */
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            /**
             * Stable identifier of the subscription. anyOf[1] (Value): string. Stable identifier
             * of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value):
             * null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `subscription_plan`; `null` when expanded and
             * there is no related subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * Subscription plan ID. Omitted when terms_type is subscription_offer. anyOf[1]
             * (Value): string. Subscription plan ID. Omitted when terms_type is
             * subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value):
             * null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Merchant actions allowed by the subscription's state. A route can still refuse a
             * listed action for a transient reason, such as a renewal already in progress, with
             * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[1] (Value):
             * Array of string. Merchant actions allowed by the subscription's state. A route can
             * still refuse a listed action for a transient reason, such as a renewal already in
             * progress, with its own error. Always present with merchant credentials. [] enum:
             * "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
             * "change_quantity". anyOf[1][] (Value): string. Value enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            /**
             * The tax the subscription's renewal, setup fee and plan change orders use. `null`
             * when they follow `tax.default_enabled` and `tax.default_calculation` from your
             * settings. Returned only to merchant credentials; omitted for buyer credentials.
             * Always present with merchant credentials. anyOf[1] (Value): {@link
             * SubscriptionTaxPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            /**
             * Terms come from the subscription plan in subscription_plan_id, or from subscription
             * offers identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[1] (Value): string. Terms come from
             * the subscription plan in subscription_plan_id, or from subscription offers
             * identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[2] (Value): null.
             */
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            /**
             * ID of the test clock the subscription's customer was created on. The subscription
             * bills at the clock's time. Present only when the customer is on a test clock.
             * Included only in merchant responses and omitted from buyer responses. anyOf[1]
             * (Value): string. ID of the test clock the subscription's customer was created on.
             * The subscription bills at the clock's time. Present only when the customer is on a
             * test clock. Included only in merchant responses and omitted from buyer responses.
             * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". anyOf[2] (Value): null.
             */
            "test_clock_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "trial_end_at"?: ((string) | (null));
            /**
             * Delivery issue forecast for the next renewal at renewal_at. Mutually exclusive with
             * delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Goes up with every change to the subscription, including renewals and other changes
             * Flint makes. Send it as `expected_version` to apply an update only if nothing
             * changed. anyOf[1] (Value): integer. Goes up with every change to the subscription,
             * including renewals and other changes Flint makes. Send it as `expected_version` to
             * apply an update only if nothing changed. Format: uint64. minimum: 0. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "subscription.canceled". */
    "event_type"?: "subscription.canceled";
    /**
     *  environment_grant_id (Required): string. The grant authorizing delivery from this merchant
     * environment. Example: "egrt_01KEZF7C00MQQDDB7YWGXV3MXY". merchant_id (Required): string. The
     * merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". mode (Required):
     * string. Whether the installed merchant event came from live mode or a sandbox. Value enum:
     * "test", "live". partner_app_install_id (Required): string. The install connecting the
     * merchant to the partner app. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". sandbox_id
     * (Optional): string. The sandbox the event came from, present only in test mode. Example:
     * "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "source"?: ({
        /**
         * The grant authorizing delivery from this merchant environment. Example:
         * "egrt_01KEZF7C00MQQDDB7YWGXV3MXY".
         */
        "environment_grant_id": string;
        /** The merchant the event concerns. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
        "merchant_id": string;
        /**
         * Whether the installed merchant event came from live mode or a sandbox. Value enum:
         * "test", "live".
         */
        "mode": "test" | "live" | (string & {});
        /**
         * The install connecting the merchant to the partner app. Example:
         * "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
         */
        "partner_app_install_id": string;
        /**
         * The sandbox the event came from, present only in test mode. Example:
         * "test_01KEZF7C00JC77HTMTB2XHNPE0".
         */
        "sandbox_id"?: string;
    });
});
/**
 * The `subscription.canceled` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type SubscriptionCanceledMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  actor (Optional): {@link ReturnActor}. Who caused this event, captured when the change
     * commits. Omitted when the event predates actor attribution or attribution is unavailable.
     * Who performed a return action: a buyer, merchant, integration, or the system, with an
     * optional ID. object (Required): {@link WebhookSubscription}. The resource snapshot, without
     * expansions. Webhooks omit no additional fields. previous_attributes (Optional): object.
     * Previous values of changed top-level fields in data.object, at this delivery's API version.
     * Nested changes include the whole previous top-level value. A value is null when the field
     * was absent before the change. Omitted when Flint did not record the previous state,
     * including synthetic test events. previous_attributes.billing_anchor_day (Optional): integer
     * or null. UTC day of the month used for monthly and yearly billing. Applies only to
     * Flint-owned schedules. previous_attributes.billing_anchor_day.anyOf[1] (Value): integer. UTC
     * day of the month used for monthly and yearly billing. Applies only to Flint-owned schedules.
     * Format: int32. minimum: 1. maximum: 31. previous_attributes.billing_anchor_day.anyOf[2]
     * (Value): null. previous_attributes.billing_hold (Optional): {@link
     * SubscriptionBillingHoldPreviousAttributes} or null. Why billing is delayed, with the first
     * detection time. Flint retries automatically without starting payment recovery. Cleared when
     * billing succeeds, the schedule is replaced, the subscription is paused or canceled, or a
     * card decline starts payment recovery. Customer-session responses use a separate billing_hold
     * shape with a buyer-safe reason. previous_attributes.billing_hold.anyOf[1] (Value): {@link
     * SubscriptionBillingHoldPreviousAttributes}. previous_attributes.billing_hold.anyOf[2]
     * (Value): null. previous_attributes.billing_interval (Optional): string or null. How often
     * the subscription bills now. Read with billing_interval_count: monthly with a count of 3
     * bills quarterly. A change applies from the next renewal that has not been paid;
     * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[1] (Value): string. How often the subscription
     * bills now. Read with billing_interval_count: monthly with a count of 3 bills quarterly. A
     * change applies from the next renewal that has not been paid; next_billing_at does not move.
     * Value enum: "daily", "weekly", "monthly", "yearly".
     * previous_attributes.billing_interval.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_count (Optional): integer or null. Number of
     * billing_interval units between charges. Changes with billing_interval.
     * previous_attributes.billing_interval_count.anyOf[1] (Value): integer. Number of
     * billing_interval units between charges. Changes with billing_interval. Format: int32.
     * previous_attributes.billing_interval_count.anyOf[2] (Value): null.
     * previous_attributes.billing_interval_options (Optional): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * previous_attributes.billing_interval_options.anyOf[1] (Value): Array of {@link
     * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
     * subscription can switch to. For a subscription on a plan, they follow the plan's current
     * billing_interval_options. A subscription that came from an offer keeps the pairs the offer
     * had at signup. Prices of lines that ship are per delivery. Each option charges for all
     * deliveries in its period. Changing the interval does not change the per-delivery price.
     * maxItems: 12. uniqueItems: true. previous_attributes.billing_interval_options.anyOf[1][]
     * (Value): {@link SubscriptionIntervalOptionPreviousAttributes}.
     * previous_attributes.billing_interval_options.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_owner (Optional): string or null. Who supplies billing
     * dates: flint advances the schedule after each paid renewal; external uses dates you supply.
     * Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}. Value enum:
     * "flint", "external". previous_attributes.billing_schedule_owner.anyOf[1] (Value): string.
     * Who supplies billing dates: flint advances the schedule after each paid renewal; external
     * uses dates you supply. Change it with billing_schedule on PATCH
     * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
     * previous_attributes.billing_schedule_owner.anyOf[2] (Value): null.
     * previous_attributes.billing_schedule_waiting_started_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.billing_schedule_waiting_started_at.anyOf[1] (Value): string.
     * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.billing_schedule_waiting_started_at.anyOf[2] (Value): null.
     * previous_attributes.cancel_at_period_end (Optional): boolean or null. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[1] (Value): boolean. True when the
     * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
     * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end false.
     * previous_attributes.cancel_at_period_end.anyOf[2] (Value): null.
     * previous_attributes.canceled_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.canceled_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.canceled_at.anyOf[2]
     * (Value): null. previous_attributes.cancellation_details (Optional): {@link
     * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when, and
     * why. Present once a cancellation is requested, whether it takes effect at the end of the
     * billing period or right away. Omitted when no one asked, and removed when a scheduled
     * cancellation is undone. See cancellation_reason for voluntary and payment-related
     * cancellations. previous_attributes.cancellation_details.anyOf[1] (Value): {@link
     * SubscriptionCancellationDetailsPreviousAttributes}.
     * previous_attributes.cancellation_details.anyOf[2] (Value): null.
     * previous_attributes.cancellation_reason (Optional): string or null. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[1] (Value): string. Why the subscription is
     * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
     * refund fully refunds the signup order, end_after_reached when the automatic ending agreement
     * is reached, cancellation_details.requested_by when recorded, payment_failed for other
     * canceled subscriptions without a requester, and other for a scheduled cancellation without a
     * requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
     * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
     * previous_attributes.cancellation_reason.anyOf[2] (Value): null.
     * previous_attributes.checkout_session_id (Optional): string or null. ID of the checkout
     * session that created this subscription. Null when the subscription was created directly or
     * before Flint recorded this link. previous_attributes.checkout_session_id.anyOf[1] (Value):
     * string. ID of the checkout session that created this subscription. Null when the
     * subscription was created directly or before Flint recorded this link. Example:
     * "cs_01KEZF7C004JRWFW43H037MQRN". previous_attributes.checkout_session_id.anyOf[2] (Value):
     * null. previous_attributes.client_reference (Optional): string or null. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * previous_attributes.client_reference.anyOf[1] (Value): string. The signup order's
     * client_reference, copied when Flint creates the subscription. Your server sets this
     * reference when it creates the checkout session or order. For checkout started from a payment
     * link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and
     * verify it before using it to identify the buyer. `null` when no reference was set. Available
     * only to merchant credentials and in webhooks. Always present with merchant credentials.
     * minLength: 1. maxLength: 255. previous_attributes.client_reference.anyOf[2] (Value): null.
     * previous_attributes.completed_cycles (Optional): integer or null. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one.
     * previous_attributes.completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
     * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
     * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
     * previous_attributes.completed_cycles.anyOf[2] (Value): null.
     * previous_attributes.contract_end_at (Optional): string or null. When the recorded contract
     * term ends. Does not move when the subscription pauses or changes plan. Flint does not stop
     * the buyer from canceling earlier. previous_attributes.contract_end_at.anyOf[1] (Value):
     * string. When the recorded contract term ends. Does not move when the subscription pauses or
     * changes plan. Flint does not stop the buyer from canceling earlier. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_end_at.anyOf[2] (Value): null.
     * previous_attributes.contract_start_at (Optional): string or null. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan.
     * previous_attributes.contract_start_at.anyOf[1] (Value): string. When the recorded contract
     * term started. Does not move when the subscription pauses or changes plan. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". previous_attributes.contract_start_at.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value):
     * null. previous_attributes.current_period_end_at (Optional): string or null. RFC3339
     * timestamp. previous_attributes.current_period_end_at.anyOf[1] (Value): string. RFC3339
     * timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_end_at.anyOf[2] (Value): null.
     * previous_attributes.current_period_start_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.current_period_start_at.anyOf[2] (Value): null.
     * previous_attributes.customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes}
     * or null. Present only when `expand` includes `customer`; `null` when expanded and there is
     * no related customer. previous_attributes.customer.anyOf[1] (Value): {@link
     * ExpandedCustomerSummaryPreviousAttributes}. previous_attributes.customer.anyOf[2] (Value):
     * null. previous_attributes.customer_id (Optional): string or null. The customer this
     * subscription bills. previous_attributes.customer_id.anyOf[1] (Value): string. The customer
     * this subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * previous_attributes.customer_id.anyOf[2] (Value): null.
     * previous_attributes.deliveries_per_period (Optional): integer or null. Deliveries paid for
     * by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of
     * lines that ship are per delivery. previous_attributes.deliveries_per_period.anyOf[1]
     * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when no
     * separate delivery cadence is set. Prices of lines that ship are per delivery. Format: int32.
     * minimum: 1. maximum: 24. previous_attributes.deliveries_per_period.anyOf[2] (Value): null.
     * previous_attributes.delivery (Optional): {@link SubscriptionDeliveryPreviousAttributes} or
     * null. Saved delivery preference with the current delivery method display. Write responses
     * use the same display as GET: fixed shipping reflects the current method configuration, and
     * quoted shipping shows the last paid shipping amount when available.
     * previous_attributes.delivery.anyOf[1] (Value): {@link
     * SubscriptionDeliveryPreviousAttributes}. previous_attributes.delivery.anyOf[2] (Value):
     * null. previous_attributes.delivery_hold (Optional): {@link
     * SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery issue that blocks
     * collection. Mutually exclusive with upcoming_delivery_hold.
     * previous_attributes.delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionDeliveryHoldPreviousAttributes}. previous_attributes.delivery_hold.anyOf[2]
     * (Value): null. previous_attributes.delivery_interval (Optional): string or null. Delivery
     * cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is
     * made per billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
     * the plan. Null when no separate delivery cadence is set; one delivery is made per billing
     * period. Value enum: "daily", "weekly", "monthly", "yearly", null.
     * previous_attributes.delivery_interval.anyOf[2] (Value): null.
     * previous_attributes.delivery_interval_count (Optional): integer or null. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set.
     * previous_attributes.delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
     * intervals between deliveries. Null when no separate delivery cadence is set. Format: int32.
     * minimum: 1. previous_attributes.delivery_interval_count.anyOf[2] (Value): null.
     * previous_attributes.early_termination_fee_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. The fee in the recorded contract terms. Present
     * whenever those terms include a fee. It applies only to a cancellation before
     * contract_end_at. Flint never charges it. Later plan changes do not change this fee.
     * previous_attributes.early_termination_fee_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.early_termination_fee_money.anyOf[2]
     * (Value): null. previous_attributes.end_after (Optional): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null) or null. Recorded automatic end condition.
     * Null when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1] (Value): ({@link
     * SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic end condition. Null
     * when no automatic end is set. Cycles count charged billing periods, including imported
     * completed_cycles. Pauses and skips do not use cycles. Already-paid prepaid deliveries
     * continue on their shifted dates, even beyond the end date, and cancellation waits for the
     * last remaining delivery. Skipping defers a delivery without consuming its entitlement.
     * Ending never refunds. previous_attributes.end_after.anyOf[1].anyOf[1] (Value): {@link
     * SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end condition,
     * measured by charged billing cycles or a saved local calendar date.
     * previous_attributes.end_after.anyOf[1].anyOf[2] (Value): null.
     * previous_attributes.end_after.anyOf[2] (Value): null. previous_attributes.expires_at
     * (Optional): string or null. Projected end under the current schedule and committed plan
     * changes, including an earlier scheduled cancellation. A date limit preserves already-paid
     * entitlement without requiring a future charge schedule. A reached cycle limit uses the last
     * paid period end, or current_period_end_at when no paid history exists; that fallback
     * includes any skip or pause extension. A cycle limit with cycles left needs a future charge
     * schedule unless a known scheduled cancellation determines the end. Paid deliveries extend
     * the end to the last paid delivery when it is later. An indefinite pause with paid deliveries
     * owed makes the end unknown. Null when the end cannot be determined or the subscription is
     * canceled. previous_attributes.expires_at.anyOf[1] (Value): string. Projected end under the
     * current schedule and committed plan changes, including an earlier scheduled cancellation. A
     * date limit preserves already-paid entitlement without requiring a future charge schedule. A
     * reached cycle limit uses the last paid period end, or current_period_end_at when no paid
     * history exists; that fallback includes any skip or pause extension. A cycle limit with
     * cycles left needs a future charge schedule unless a known scheduled cancellation determines
     * the end. Paid deliveries extend the end to the last paid delivery when it is later. An
     * indefinite pause with paid deliveries owed makes the end unknown. Null when the end cannot
     * be determined or the subscription is canceled. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.expires_at.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. maxLength: 255. Example: "warehouse-1842".
     * previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.gift_recipient (Optional): {@link
     * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this is a
     * gift subscription. customer_id stays the purchaser. Flint clears it when the subscription
     * ends and when the purchaser's data is erased. Null when the subscription isn't a gift.
     * previous_attributes.gift_recipient.anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientPreviousAttributes}. previous_attributes.gift_recipient.anyOf[2]
     * (Value): null. previous_attributes.has_replacement_renewal_card (Optional): boolean or null.
     * Present and true when a positive renewal balance remains and the latest failed payment used
     * a different saved card from the one currently bound.
     * previous_attributes.has_replacement_renewal_card.anyOf[1] (Value): boolean. Present and true
     * when a positive renewal balance remains and the latest failed payment used a different saved
     * card from the one currently bound. previous_attributes.has_replacement_renewal_card.anyOf[2]
     * (Value): null. previous_attributes.idempotency_key (Optional): string or null. The
     * Idempotency-Key of the request that created this resource. `null` when that request sent no
     * key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource. Buyer sessions on routes
     * shared with merchants get `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. Buyer sessions on routes shared with merchants get
     * `null`. `/v1/me` responses do not include this field.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null.
     * previous_attributes.inventory_wait (Optional): {@link
     * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery waiting
     * for stock. Buyers receive only started_at. previous_attributes.inventory_wait.anyOf[1]
     * (Value): {@link SubscriptionInventoryWaitPreviousAttributes}.
     * previous_attributes.inventory_wait.anyOf[2] (Value): null.
     * previous_attributes.is_awaiting_billing_schedule (Optional): boolean or null. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an
     * active or trialing subscription on an external billing schedule has no next billing date.
     * previous_attributes.is_awaiting_billing_schedule.anyOf[2] (Value): null.
     * previous_attributes.last_payment_error (Optional): {@link
     * PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure while
     * past_due. Omitted when the failed payment used a previous saved card. Buyer responses omit
     * merchant remediation and sensitive decline signals.
     * previous_attributes.last_payment_error.anyOf[1] (Value): {@link
     * PaymentErrorSummaryPreviousAttributes}. previous_attributes.last_payment_error.anyOf[2]
     * (Value): null. previous_attributes.line_items (Optional): Array of {@link
     * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do not
     * change it. Adding, changing or swapping a line takes that variant's current catalog price,
     * which then stays until the line changes again. previous_attributes.line_items.anyOf[1]
     * (Value): Array of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills.
     * Plan edits do not change it. Adding, changing or swapping a line takes that variant's
     * current catalog price, which then stays until the line changes again.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * SubscriptionLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.merchant_id (Optional): string or null. ID of the merchant this
     * resource belongs to. previous_attributes.merchant_id.anyOf[1] (Value): string. ID of the
     * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata
     * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
     * `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1]
     * (Value): {@link MetadataMap}. previous_attributes.metadata.anyOf[2] (Value): null.
     * previous_attributes.missed_billing_at (Optional): string or null. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due.
     * previous_attributes.missed_billing_at.anyOf[1] (Value): string. The billing date whose
     * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.missed_billing_at.anyOf[2]
     * (Value): null. previous_attributes.next_billing_at (Optional): string or null. When Flint
     * next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
     * trialing or active subscription has a billing date and isn't set to cancel at the end of its
     * period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends
     * at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports
     * the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one
     * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
     * scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. previous_attributes.next_billing_at.anyOf[1] (Value): string.
     * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only
     * while a trialing or active subscription has a billing date and isn't set to cancel at the
     * end of its period. Absent when no renewal is scheduled: a subscription in its final billing
     * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due
     * one reports the failed billing date in missed_billing_at and retries at next_retry_at, an
     * incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to
     * cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports
     * is_awaiting_billing_schedule. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.next_billing_at.anyOf[2] (Value): null.
     * previous_attributes.next_delivery_at (Optional): string or null. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled.
     * previous_attributes.next_delivery_at.anyOf[1] (Value): string. When the next prepaid
     * delivery order is due, shifted by a timed pause. Null when the subscription has an
     * indefinite pause, no delivery is scheduled, or the subscription is canceled. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.next_delivery_at.anyOf[2]
     * (Value): null. previous_attributes.next_retry_at (Optional): string or null. Recorded
     * automatic payment retry time. Null when no retry time is available.
     * previous_attributes.next_retry_at.anyOf[1] (Value): string. Recorded automatic payment retry
     * time. Null when no retry time is available. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.next_retry_at.anyOf[2] (Value): null.
     * previous_attributes.open_renewal_order_id (Optional): string or null. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists.
     * previous_attributes.open_renewal_order_id.anyOf[1] (Value): string. ID of the latest paid
     * subscription order whose shipment has not been dispatched, including a signup order created
     * by subscription billing. The order keeps its committed delivery destination after preference
     * changes and cancellation. Absent when no such order exists. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.open_renewal_order_id.anyOf[2]
     * (Value): null. previous_attributes.outstanding_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Unpaid balance of the failed renewal order, including
     * tax, shipping and discounts, after payments and credits. Present only while status is
     * past_due and a positive balance remains. previous_attributes.outstanding_money.anyOf[1]
     * (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.outstanding_money.anyOf[2] (Value): null.
     * previous_attributes.pause_reason (Optional): string or null. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[1] (Value): string. Why the subscription is paused:
     * merchant for a pause made with your API key or dashboard, buyer for the buyer's own pause,
     * delivery_action_required for a pause during or after a delivery hold, and payment_failed
     * when renewal payment retries ran out and your dunning settings pause the subscription.
     * Omitted when the subscription is not paused. Value enum: "buyer",
     * "delivery_action_required", "merchant", "payment_failed".
     * previous_attributes.pause_reason.anyOf[2] (Value): null. previous_attributes.paused_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.paused_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.paused_at.anyOf[2] (Value): null.
     * previous_attributes.paused_delivery_hold (Optional): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that expired
     * and paused the subscription. Null when no stored expiry reason exists, including a manual
     * pause during an active hold, or the subscription is no longer paused for delivery action.
     * previous_attributes.paused_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionPausedDeliveryHoldPreviousAttributes}.
     * previous_attributes.paused_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.payment_link_id (Optional): string or null. The payment link that
     * started this subscription, when there was one. previous_attributes.payment_link_id.anyOf[1]
     * (Value): string. The payment link that started this subscription, when there was one.
     * Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". previous_attributes.payment_link_id.anyOf[2]
     * (Value): null. previous_attributes.payment_method (Optional): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only when `expand` includes
     * `payment_method`; `null` when expanded and there is no related payment method.
     * previous_attributes.payment_method.anyOf[1] (Value): {@link
     * ExpandedPaymentMethodSummaryPreviousAttributes}. previous_attributes.payment_method.anyOf[2]
     * (Value): null. previous_attributes.payment_method_due_at (Optional): string or null. First
     * charge boundary while no card is bound: the later of trial_end_at and next_billing_at during
     * a trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. previous_attributes.payment_method_due_at.anyOf[1] (Value): string. First charge
     * boundary while no card is bound: the later of trial_end_at and next_billing_at during a
     * trial, or the next billing date for an imported period, even when that cycle's charge is
     * zero. Recomputed when the schedule changes. A trial still without a card at its boundary
     * cancels without an order or payment attempt. At that boundary, an imported subscription with
     * a positive charge that still has no card enters its normal dunning schedule without a
     * payment attempt. For an imported subscription, a zero charge completes the renewal without a
     * card and the deadline advances to the following boundary. Null when a card is bound,
     * collection is not scheduled (paused, canceled, or set to cancel at period end), an active or
     * trialing subscription is in its final end_after cycle, or an external schedule has no known
     * boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.payment_method_due_at.anyOf[2] (Value): null.
     * previous_attributes.payment_method_id (Optional): string or null. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it.
     * previous_attributes.payment_method_id.anyOf[1] (Value): string. Saved payment method used
     * for renewal charges. Null when no card is bound. Bind a card to this subscription with
     * PATCH; changing the customer's default alone does not bind it. Example:
     * "pm_01KEZF7C0034B248TXXE4NXYFZ". previous_attributes.payment_method_id.anyOf[2] (Value):
     * null. previous_attributes.platform_fee_rule (Optional): {@link
     * PlatformFeeRulePreviousAttributes} or null. The active platform fee rule for the
     * subscription. previous_attributes.platform_fee_rule.anyOf[1] (Value): {@link
     * PlatformFeeRulePreviousAttributes}. previous_attributes.platform_fee_rule.anyOf[2] (Value):
     * null. previous_attributes.promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Recurring promotions applying to the next
     * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
     * apply; signup-only and exhausted promotions are excluded.
     * previous_attributes.promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next charged
     * cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none apply;
     * signup-only and exhausted promotions are excluded. previous_attributes.promotions.anyOf[1][]
     * (Value): {@link SubscriptionPromotionPreviousAttributes}.
     * previous_attributes.promotions.anyOf[2] (Value): null.
     * previous_attributes.prorate_first_period (Optional): boolean or null. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[1] (Value): boolean. Whether this
     * subscription was created to prorate its first anchored paid period. Set at creation and
     * never changes; starting on the anchor day still bills a normal full period.
     * previous_attributes.prorate_first_period.anyOf[2] (Value): null.
     * previous_attributes.recurring_subtotal_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. What one billing period's items cost before
     * discounts, shipping, and tax: each line's price with modifiers, times quantity. It changes
     * when items, quantity, or the plan change; editing the plan doesn't change it. For the next
     * charge, use a subscription preview in next_renewal mode. `null` when a cancellation succeeds
     * but Flint couldn't load the billing snapshot afterward, so the cancel response returns it as
     * null. Retrieve the subscription again to get it.
     * previous_attributes.recurring_subtotal_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.recurring_subtotal_money.anyOf[2]
     * (Value): null. previous_attributes.remaining_cycles (Optional): integer or null. Charges
     * left for a cycle limit, bounded by an earlier scheduled cancellation. Null when there is no
     * cycle limit or the subscription is canceled. previous_attributes.remaining_cycles.anyOf[1]
     * (Value): integer. Charges left for a cycle limit, bounded by an earlier scheduled
     * cancellation. Null when there is no cycle limit or the subscription is canceled. Format:
     * uint64. minimum: 0. previous_attributes.remaining_cycles.anyOf[2] (Value): null.
     * previous_attributes.remaining_prepaid_deliveries (Optional): integer or null. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. previous_attributes.remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid
     * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
     * deliveries_per_period minus one. When delivery_hold is present and this count is positive,
     * fixing delivery releases an already-paid delivery with shipping waived and no new charge. A
     * next_renewal preview still estimates the next paid billing cycle. Skips, holds, and pauses
     * consume none. Frozen on cancellation. An automatic refund after customer deletion can cover
     * prepaid deliveries from a charge Flint was still recording when the subscription was
     * canceled. Format: int32. minimum: 0. maximum: 23.
     * previous_attributes.remaining_prepaid_deliveries.anyOf[2] (Value): null.
     * previous_attributes.resume_requested_at (Optional): string or null. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending.
     * previous_attributes.resume_requested_at.anyOf[1] (Value): string. When Flint accepted a
     * pending resume request. Set only while paused with a resume Flint has not applied yet.
     * Clears when Flint resumes the subscription or refuses the request. `null` when the
     * subscription isn't paused or no resume request is pending. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.resume_requested_at.anyOf[2] (Value): null.
     * previous_attributes.scheduled_cancel_at (Optional): string or null. When the scheduled
     * cancellation takes effect: trial_end_at while trialing, current_period_end_at while active,
     * or next_retry_at while past_due. Paid deliveries extend it to the last paid delivery when it
     * is later. Null when cancel_at_period_end is false or no cancellation time is available.
     * previous_attributes.scheduled_cancel_at.anyOf[1] (Value): string. When the scheduled
     * cancellation takes effect: trial_end_at while trialing, current_period_end_at while active,
     * or next_retry_at while past_due. Paid deliveries extend it to the last paid delivery when it
     * is later. Null when cancel_at_period_end is false or no cancellation time is available.
     * Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.scheduled_cancel_at.anyOf[2] (Value): null.
     * previous_attributes.scheduled_plan_change (Optional): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the next
     * charged renewal. Null when no plan change is scheduled. Cancel with scheduled_plan_change:
     * null on PATCH; replace through change-plan.
     * previous_attributes.scheduled_plan_change.anyOf[1] (Value): {@link
     * SubscriptionScheduledPlanChangePreviousAttributes}.
     * previous_attributes.scheduled_plan_change.anyOf[2] (Value): null.
     * previous_attributes.scheduled_promotions (Optional): Array of {@link
     * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle is
     * after the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
     * are scheduled. previous_attributes.scheduled_promotions.anyOf[1] (Value): Array of {@link
     * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after the
     * next charged cycle, completed_cycles + 1. Always present; empty when no promotions are
     * scheduled. previous_attributes.scheduled_promotions.anyOf[1][] (Value): {@link
     * SubscriptionPromotionPreviousAttributes}. previous_attributes.scheduled_promotions.anyOf[2]
     * (Value): null. previous_attributes.scheduled_resume_at (Optional): string or null. When a
     * pause with a length (pause_duration_cycles) resumes on its own: that many delivery intervals
     * after paused_at on a prepaid subscription, or billing intervals otherwise. Null when the
     * subscription is not paused or the pause has no length, such as a pause until you resume it
     * or the pause Flint starts when a delivery hold runs out.
     * previous_attributes.scheduled_resume_at.anyOf[1] (Value): string. When a pause with a length
     * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at on
     * a prepaid subscription, or billing intervals otherwise. Null when the subscription is not
     * paused or the pause has no length, such as a pause until you resume it or the pause Flint
     * starts when a delivery hold runs out. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.scheduled_resume_at.anyOf[2] (Value): null.
     * previous_attributes.service_location (Optional): {@link
     * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
     * credential that doesn't act for the customer the buyer verified.
     * previous_attributes.service_location.anyOf[1] (Value): {@link
     * SubscriptionServiceLocationPreviousAttributes}.
     * previous_attributes.service_location.anyOf[2] (Value): null. previous_attributes.starts_at
     * (Optional): string or null. When a scheduled start's first billing period begins. Present
     * only until that first payment succeeds. previous_attributes.starts_at.anyOf[1] (Value):
     * string. When a scheduled start's first billing period begins. Present only until that first
     * payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.starts_at.anyOf[2] (Value): null. previous_attributes.status (Optional):
     * string or null. Where the subscription is in its lifecycle. Each value says what it means.
     * Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
     * "scheduled". previous_attributes.status.anyOf[1] (Value): string. Where the subscription is
     * in its lifecycle. Each value says what it means. Value enum: "trialing", "active", "paused",
     * "past_due", "canceled", "incomplete", "scheduled". previous_attributes.status.anyOf[2]
     * (Value): null. previous_attributes.subscription_id (Optional): string or null. Stable
     * identifier of the subscription. previous_attributes.subscription_id.anyOf[1] (Value):
     * string. Stable identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     * previous_attributes.subscription_id.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan (Optional): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
     * includes `subscription_plan`; `null` when expanded and there is no related subscription
     * plan. previous_attributes.subscription_plan.anyOf[1] (Value): {@link
     * ExpandedSubscriptionPlanSummaryPreviousAttributes}.
     * previous_attributes.subscription_plan.anyOf[2] (Value): null.
     * previous_attributes.subscription_plan_id (Optional): string or null. Subscription plan ID.
     * Omitted when terms_type is subscription_offer.
     * previous_attributes.subscription_plan_id.anyOf[1] (Value): string. Subscription plan ID.
     * Omitted when terms_type is subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     * previous_attributes.subscription_plan_id.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Merchant actions
     * allowed by the subscription's state. A route can still refuse a listed action for a
     * transient reason, such as a renewal already in progress, with its own error. Always present
     * with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew",
     * "change_plan", "change_quantity". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Merchant actions allowed by the subscription's state. A route can still
     * refuse a listed action for a transient reason, such as a renewal already in progress, with
     * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
     * "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "cancel",
     * "pause", "resume", "skip_cycle", "renew", "change_plan", "change_quantity".
     * previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.tax
     * (Optional): {@link SubscriptionTaxPreviousAttributes} or null. The tax the subscription's
     * renewal, setup fee and plan change orders use. `null` when they follow `tax.default_enabled`
     * and `tax.default_calculation` from your settings. Returned only to merchant credentials;
     * omitted for buyer credentials. Always present with merchant credentials.
     * previous_attributes.tax.anyOf[1] (Value): {@link SubscriptionTaxPreviousAttributes}.
     * previous_attributes.tax.anyOf[2] (Value): null. previous_attributes.terms_type (Optional):
     * string or null. Terms come from the subscription plan in subscription_plan_id, or from
     * subscription offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[1] (Value):
     * string. Terms come from the subscription plan in subscription_plan_id, or from subscription
     * offers identified on each offer line by subscription_offer_id. Value enum:
     * "subscription_plan", "subscription_offer". previous_attributes.terms_type.anyOf[2] (Value):
     * null. previous_attributes.test_clock_id (Optional): string or null. ID of the test clock the
     * subscription's customer was created on. The subscription bills at the clock's time. Present
     * only when the customer is on a test clock. Included only in merchant responses and omitted
     * from buyer responses. previous_attributes.test_clock_id.anyOf[1] (Value): string. ID of the
     * test clock the subscription's customer was created on. The subscription bills at the clock's
     * time. Present only when the customer is on a test clock. Included only in merchant responses
     * and omitted from buyer responses. Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     * previous_attributes.test_clock_id.anyOf[2] (Value): null. previous_attributes.trial_end_at
     * (Optional): string or null. RFC3339 timestamp. previous_attributes.trial_end_at.anyOf[1]
     * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.trial_end_at.anyOf[2] (Value): null.
     * previous_attributes.upcoming_delivery_hold (Optional): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for the
     * next renewal at renewal_at. Mutually exclusive with delivery_hold.
     * previous_attributes.upcoming_delivery_hold.anyOf[1] (Value): {@link
     * SubscriptionUpcomingDeliveryHoldPreviousAttributes}.
     * previous_attributes.upcoming_delivery_hold.anyOf[2] (Value): null.
     * previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp.
     * previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
     * date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value):
     * null. previous_attributes.version (Optional): integer or null. Goes up with every change to
     * the subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed.
     * previous_attributes.version.anyOf[1] (Value): integer. Goes up with every change to the
     * subscription, including renewals and other changes Flint makes. Send it as
     * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum: 0.
     * previous_attributes.version.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * Who caused this event, captured when the change commits. Omitted when the event predates
         * actor attribution or attribution is unavailable. Who performed a return action: a buyer,
         * merchant, integration, or the system, with an optional ID.
         */
        "actor"?: ReturnActor;
        /** The resource snapshot, without expansions. Webhooks omit no additional fields. */
        "object": WebhookSubscription;
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. billing_anchor_day (Optional): integer or null.
         * UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned
         * schedules. billing_anchor_day.anyOf[1] (Value): integer. UTC day of the month used for
         * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
         * minimum: 1. maximum: 31. billing_anchor_day.anyOf[2] (Value): null. billing_hold
         * (Optional): {@link SubscriptionBillingHoldPreviousAttributes} or null. Why billing is
         * delayed, with the first detection time. Flint retries automatically without starting
         * payment recovery. Cleared when billing succeeds, the schedule is replaced, the
         * subscription is paused or canceled, or a card decline starts payment recovery.
         * Customer-session responses use a separate billing_hold shape with a buyer-safe reason.
         * billing_hold.anyOf[1] (Value): {@link SubscriptionBillingHoldPreviousAttributes}.
         * billing_hold.anyOf[2] (Value): null. billing_interval (Optional): string or null. How
         * often the subscription bills now. Read with billing_interval_count: monthly with a count
         * of 3 bills quarterly. A change applies from the next renewal that has not been paid;
         * next_billing_at does not move. Value enum: "daily", "weekly", "monthly", "yearly".
         * billing_interval.anyOf[1] (Value): string. How often the subscription bills now. Read
         * with billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
         * from the next renewal that has not been paid; next_billing_at does not move. Value enum:
         * "daily", "weekly", "monthly", "yearly". billing_interval.anyOf[2] (Value): null.
         * billing_interval_count (Optional): integer or null. Number of billing_interval units
         * between charges. Changes with billing_interval. billing_interval_count.anyOf[1] (Value):
         * integer. Number of billing_interval units between charges. Changes with
         * billing_interval. Format: int32. billing_interval_count.anyOf[2] (Value): null.
         * billing_interval_options (Optional): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes} or null. Billing interval and count pairs
         * the subscription can switch to. For a subscription on a plan, they follow the plan's
         * current billing_interval_options. A subscription that came from an offer keeps the pairs
         * the offer had at signup. Prices of lines that ship are per delivery. Each option charges
         * for all deliveries in its period. Changing the interval does not change the per-delivery
         * price. billing_interval_options.anyOf[1] (Value): Array of {@link
         * SubscriptionIntervalOptionPreviousAttributes}. Billing interval and count pairs the
         * subscription can switch to. For a subscription on a plan, they follow the plan's current
         * billing_interval_options. A subscription that came from an offer keeps the pairs the
         * offer had at signup. Prices of lines that ship are per delivery. Each option charges for
         * all deliveries in its period. Changing the interval does not change the per-delivery
         * price. maxItems: 12. uniqueItems: true. billing_interval_options.anyOf[1][] (Value):
         * {@link SubscriptionIntervalOptionPreviousAttributes}. billing_interval_options.anyOf[2]
         * (Value): null. billing_schedule_owner (Optional): string or null. Who supplies billing
         * dates: flint advances the schedule after each paid renewal; external uses dates you
         * supply. Change it with billing_schedule on PATCH /v1/subscriptions/{subscription_id}.
         * Value enum: "flint", "external". billing_schedule_owner.anyOf[1] (Value): string. Who
         * supplies billing dates: flint advances the schedule after each paid renewal; external
         * uses dates you supply. Change it with billing_schedule on PATCH
         * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external".
         * billing_schedule_owner.anyOf[2] (Value): null. billing_schedule_waiting_started_at
         * (Optional): string or null. RFC3339 timestamp.
         * billing_schedule_waiting_started_at.anyOf[1] (Value): string. RFC3339 timestamp. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". billing_schedule_waiting_started_at.anyOf[2]
         * (Value): null. cancel_at_period_end (Optional): boolean or null. True when the
         * subscription is scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[1] (Value): boolean. True when the subscription is
         * scheduled to cancel at scheduled_cancel_at. Schedule with POST
         * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
         * false. cancel_at_period_end.anyOf[2] (Value): null. canceled_at (Optional): string or
         * null. RFC3339 timestamp. canceled_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". canceled_at.anyOf[2] (Value): null.
         * cancellation_details (Optional): {@link
         * SubscriptionCancellationDetailsPreviousAttributes} or null. Who asked to cancel, when,
         * and why. Present once a cancellation is requested, whether it takes effect at the end of
         * the billing period or right away. Omitted when no one asked, and removed when a
         * scheduled cancellation is undone. See cancellation_reason for voluntary and
         * payment-related cancellations. cancellation_details.anyOf[1] (Value): {@link
         * SubscriptionCancellationDetailsPreviousAttributes}. cancellation_details.anyOf[2]
         * (Value): null. cancellation_reason (Optional): string or null. Why the subscription is
         * canceled or scheduled to cancel. Uses signup_order_refunded when an automatic inventory
         * refund fully refunds the signup order, end_after_reached when the automatic ending
         * agreement is reached, cancellation_details.requested_by when recorded, payment_failed
         * for other canceled subscriptions without a requester, and other for a scheduled
         * cancellation without a requester. Omitted otherwise. Value enum: "buyer", "merchant",
         * "integration", "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[1] (Value): string. Why the subscription is canceled or
         * scheduled to cancel. Uses signup_order_refunded when an automatic inventory refund fully
         * refunds the signup order, end_after_reached when the automatic ending agreement is
         * reached, cancellation_details.requested_by when recorded, payment_failed for other
         * canceled subscriptions without a requester, and other for a scheduled cancellation
         * without a requester. Omitted otherwise. Value enum: "buyer", "merchant", "integration",
         * "payment_failed", "other", "end_after_reached", "signup_order_refunded".
         * cancellation_reason.anyOf[2] (Value): null. checkout_session_id (Optional): string or
         * null. ID of the checkout session that created this subscription. Null when the
         * subscription was created directly or before Flint recorded this link.
         * checkout_session_id.anyOf[1] (Value): string. ID of the checkout session that created
         * this subscription. Null when the subscription was created directly or before Flint
         * recorded this link. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
         * checkout_session_id.anyOf[2] (Value): null. client_reference (Optional): string or null.
         * The signup order's client_reference, copied when Flint creates the subscription. Your
         * server sets this reference when it creates the checkout session or order. For checkout
         * started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. client_reference.anyOf[1] (Value):
         * string. The signup order's client_reference, copied when Flint creates the subscription.
         * Your server sets this reference when it creates the checkout session or order. For
         * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
         * browser-supplied reference as a claim and verify it before using it to identify the
         * buyer. `null` when no reference was set. Available only to merchant credentials and in
         * webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
         * client_reference.anyOf[2] (Value): null. completed_cycles (Optional): integer or null.
         * Billing cycles charged so far, including cycles imported with
         * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is this
         * number plus one. completed_cycles.anyOf[1] (Value): integer. Billing cycles charged so
         * far, including cycles imported with `billing_start.completed_cycles`. The next renewal
         * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
         * completed_cycles.anyOf[2] (Value): null. contract_end_at (Optional): string or null.
         * When the recorded contract term ends. Does not move when the subscription pauses or
         * changes plan. Flint does not stop the buyer from canceling earlier.
         * contract_end_at.anyOf[1] (Value): string. When the recorded contract term ends. Does not
         * move when the subscription pauses or changes plan. Flint does not stop the buyer from
         * canceling earlier. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * contract_end_at.anyOf[2] (Value): null. contract_start_at (Optional): string or null.
         * When the recorded contract term started. Does not move when the subscription pauses or
         * changes plan. contract_start_at.anyOf[1] (Value): string. When the recorded contract
         * term started. Does not move when the subscription pauses or changes plan. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". contract_start_at.anyOf[2] (Value): null.
         * created_at (Optional): string or null. RFC3339 timestamp. created_at.anyOf[1] (Value):
         * string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * created_at.anyOf[2] (Value): null. current_period_end_at (Optional): string or null.
         * RFC3339 timestamp. current_period_end_at.anyOf[1] (Value): string. RFC3339 timestamp.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". current_period_end_at.anyOf[2]
         * (Value): null. current_period_start_at (Optional): string or null. RFC3339 timestamp.
         * current_period_start_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
         * Example: "2026-08-02T16:00:00Z". current_period_start_at.anyOf[2] (Value): null.
         * customer (Optional): {@link ExpandedCustomerSummaryPreviousAttributes} or null. Present
         * only when `expand` includes `customer`; `null` when expanded and there is no related
         * customer. customer.anyOf[1] (Value): {@link ExpandedCustomerSummaryPreviousAttributes}.
         * customer.anyOf[2] (Value): null. customer_id (Optional): string or null. The customer
         * this subscription bills. customer_id.anyOf[1] (Value): string. The customer this
         * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". customer_id.anyOf[2]
         * (Value): null. deliveries_per_period (Optional): integer or null. Deliveries paid for by
         * one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices
         * of lines that ship are per delivery. deliveries_per_period.anyOf[1] (Value): integer.
         * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
         * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
         * maximum: 24. deliveries_per_period.anyOf[2] (Value): null. delivery (Optional): {@link
         * SubscriptionDeliveryPreviousAttributes} or null. Saved delivery preference with the
         * current delivery method display. Write responses use the same display as GET: fixed
         * shipping reflects the current method configuration, and quoted shipping shows the last
         * paid shipping amount when available. delivery.anyOf[1] (Value): {@link
         * SubscriptionDeliveryPreviousAttributes}. delivery.anyOf[2] (Value): null. delivery_hold
         * (Optional): {@link SubscriptionDeliveryHoldPreviousAttributes} or null. Current delivery
         * issue that blocks collection. Mutually exclusive with upcoming_delivery_hold.
         * delivery_hold.anyOf[1] (Value): {@link SubscriptionDeliveryHoldPreviousAttributes}.
         * delivery_hold.anyOf[2] (Value): null. delivery_interval (Optional): string or null.
         * Delivery cadence frozen from the plan. Null when no separate delivery cadence is set;
         * one delivery is made per billing period. Value enum: "daily", "weekly", "monthly",
         * "yearly", null. delivery_interval.anyOf[1] (Value): string. Delivery cadence frozen from
         * the plan. Null when no separate delivery cadence is set; one delivery is made per
         * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null.
         * delivery_interval.anyOf[2] (Value): null. delivery_interval_count (Optional): integer or
         * null. Number of delivery intervals between deliveries. Null when no separate delivery
         * cadence is set. delivery_interval_count.anyOf[1] (Value): integer. Number of delivery
         * intervals between deliveries. Null when no separate delivery cadence is set. Format:
         * int32. minimum: 1. delivery_interval_count.anyOf[2] (Value): null.
         * early_termination_fee_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * The fee in the recorded contract terms. Present whenever those terms include a fee. It
         * applies only to a cancellation before contract_end_at. Flint never charges it. Later
         * plan changes do not change this fee. early_termination_fee_money.anyOf[1] (Value):
         * {@link MoneyValuePreviousAttributes}. early_termination_fee_money.anyOf[2] (Value):
         * null. end_after (Optional): ({@link SubscriptionEndAfterPreviousAttributes} or null) or
         * null. Recorded automatic end condition. Null when no automatic end is set. Cycles count
         * charged billing periods, including imported completed_cycles. Pauses and skips do not
         * use cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
         * the end date, and cancellation waits for the last remaining delivery. Skipping defers a
         * delivery without consuming its entitlement. Ending never refunds. end_after.anyOf[1]
         * (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded automatic
         * end condition. Null when no automatic end is set. Cycles count charged billing periods,
         * including imported completed_cycles. Pauses and skips do not use cycles. Already-paid
         * prepaid deliveries continue on their shifted dates, even beyond the end date, and
         * cancellation waits for the last remaining delivery. Skipping defers a delivery without
         * consuming its entitlement. Ending never refunds. end_after.anyOf[1].anyOf[1] (Value):
         * {@link SubscriptionEndAfterPreviousAttributes}. The subscription's automatic end
         * condition, measured by charged billing cycles or a saved local calendar date.
         * end_after.anyOf[1].anyOf[2] (Value): null. end_after.anyOf[2] (Value): null. expires_at
         * (Optional): string or null. Projected end under the current schedule and committed plan
         * changes, including an earlier scheduled cancellation. A date limit preserves
         * already-paid entitlement without requiring a future charge schedule. A reached cycle
         * limit uses the last paid period end, or current_period_end_at when no paid history
         * exists; that fallback includes any skip or pause extension. A cycle limit with cycles
         * left needs a future charge schedule unless a known scheduled cancellation determines the
         * end. Paid deliveries extend the end to the last paid delivery when it is later. An
         * indefinite pause with paid deliveries owed makes the end unknown. Null when the end
         * cannot be determined or the subscription is canceled. expires_at.anyOf[1] (Value):
         * string. Projected end under the current schedule and committed plan changes, including
         * an earlier scheduled cancellation. A date limit preserves already-paid entitlement
         * without requiring a future charge schedule. A reached cycle limit uses the last paid
         * period end, or current_period_end_at when no paid history exists; that fallback includes
         * any skip or pause extension. A cycle limit with cycles left needs a future charge
         * schedule unless a known scheduled cancellation determines the end. Paid deliveries
         * extend the end to the last paid delivery when it is later. An indefinite pause with paid
         * deliveries owed makes the end unknown. Null when the end cannot be determined or the
         * subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * expires_at.anyOf[2] (Value): null. external_reference_id (Optional): string or null.
         * Caller-owned identifier for this resource in an external system.
         * external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this
         * resource in an external system. maxLength: 255. Example: "warehouse-1842".
         * external_reference_id.anyOf[2] (Value): null. gift_recipient (Optional): {@link
         * SubscriptionGiftRecipientPreviousAttributes} or null. Who receives the gift, when this
         * is a gift subscription. customer_id stays the purchaser. Flint clears it when the
         * subscription ends and when the purchaser's data is erased. Null when the subscription
         * isn't a gift. gift_recipient.anyOf[1] (Value): {@link
         * SubscriptionGiftRecipientPreviousAttributes}. gift_recipient.anyOf[2] (Value): null.
         * has_replacement_renewal_card (Optional): boolean or null. Present and true when a
         * positive renewal balance remains and the latest failed payment used a different saved
         * card from the one currently bound. has_replacement_renewal_card.anyOf[1] (Value):
         * boolean. Present and true when a positive renewal balance remains and the latest failed
         * payment used a different saved card from the one currently bound.
         * has_replacement_renewal_card.anyOf[2] (Value): null. idempotency_key (Optional): string
         * or null. The Idempotency-Key of the request that created this resource. `null` when that
         * request sent no key, Flint created the resource, the reader isn't the caller that
         * created it (another app install, a buyer, or the merchant reading an app's or buyer's
         * record), or the caller that created an older record is unknown. Filter its list with
         * `idempotency_key` to find it. Recorded payloads, including replayed responses and
         * webhook events, can return `null`. To find a key that a replay returns as `null`, read
         * the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me`
         * responses do not include this field. idempotency_key.anyOf[1] (Value): string. The
         * Idempotency-Key of the request that created this resource. `null` when that request sent
         * no key, Flint created the resource, the reader isn't the caller that created it (another
         * app install, a buyer, or the merchant reading an app's or buyer's record), or the caller
         * that created an older record is unknown. Filter its list with `idempotency_key` to find
         * it. Recorded payloads, including replayed responses and webhook events, can return
         * `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions
         * on routes shared with merchants get `null`. `/v1/me` responses do not include this
         * field. idempotency_key.anyOf[2] (Value): null. inventory_wait (Optional): {@link
         * SubscriptionInventoryWaitPreviousAttributes} or null. Renewal or prepaid delivery
         * waiting for stock. Buyers receive only started_at. inventory_wait.anyOf[1] (Value):
         * {@link SubscriptionInventoryWaitPreviousAttributes}. inventory_wait.anyOf[2] (Value):
         * null. is_awaiting_billing_schedule (Optional): boolean or null. True while an active or
         * trialing subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[1] (Value): boolean. True while an active or trialing
         * subscription on an external billing schedule has no next billing date.
         * is_awaiting_billing_schedule.anyOf[2] (Value): null. last_payment_error (Optional):
         * {@link PaymentErrorSummaryPreviousAttributes} or null. Latest renewal payment failure
         * while past_due. Omitted when the failed payment used a previous saved card. Buyer
         * responses omit merchant remediation and sensitive decline signals.
         * last_payment_error.anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
         * last_payment_error.anyOf[2] (Value): null. line_items (Optional): Array of {@link
         * SubscriptionLineItemPreviousAttributes} or null. What each renewal bills. Plan edits do
         * not change it. Adding, changing or swapping a line takes that variant's current catalog
         * price, which then stays until the line changes again. line_items.anyOf[1] (Value): Array
         * of {@link SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits
         * do not change it. Adding, changing or swapping a line takes that variant's current
         * catalog price, which then stays until the line changes again. line_items.anyOf[1][]
         * (Value): {@link SubscriptionLineItemPreviousAttributes}. line_items.anyOf[2] (Value):
         * null. merchant_id (Optional): string or null. ID of the merchant this resource belongs
         * to. merchant_id.anyOf[1] (Value): string. ID of the merchant this resource belongs to.
         * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value): null. metadata
         * (Optional): {@link MetadataMap} or null. Stored caller-owned key-value data. See
         * `MetadataInput` for key, value, and size rules. metadata.anyOf[1] (Value): {@link
         * MetadataMap}. metadata.anyOf[2] (Value): null. missed_billing_at (Optional): string or
         * null. The billing date whose payment failed, as an RFC3339 timestamp. Present only while
         * status is past_due. missed_billing_at.anyOf[1] (Value): string. The billing date whose
         * payment failed, as an RFC3339 timestamp. Present only while status is past_due. Format:
         * date-time. Example: "2026-08-02T16:00:00Z". missed_billing_at.anyOf[2] (Value): null.
         * next_billing_at (Optional): string or null. When Flint next starts a scheduled renewal
         * charge, as an RFC3339 timestamp. Present only while a trialing or active subscription
         * has a billing date and isn't set to cancel at the end of its period. Absent when no
         * renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a
         * paused subscription resumes at scheduled_resume_at, a past_due one reports the failed
         * billing date in missed_billing_at and retries at next_retry_at, an incomplete one
         * retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends
         * at scheduled_cancel_at, and an external schedule awaiting a date reports
         * is_awaiting_billing_schedule. next_billing_at.anyOf[1] (Value): string. When Flint next
         * starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a
         * trialing or active subscription has a billing date and isn't set to cancel at the end of
         * its period. Absent when no renewal is scheduled: a subscription in its final billing
         * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
         * past_due one reports the failed billing date in missed_billing_at and retries at
         * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at
         * starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule
         * awaiting a date reports is_awaiting_billing_schedule. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". next_billing_at.anyOf[2] (Value): null. next_delivery_at
         * (Optional): string or null. When the next prepaid delivery order is due, shifted by a
         * timed pause. Null when the subscription has an indefinite pause, no delivery is
         * scheduled, or the subscription is canceled. next_delivery_at.anyOf[1] (Value): string.
         * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
         * subscription has an indefinite pause, no delivery is scheduled, or the subscription is
         * canceled. Format: date-time. Example: "2026-08-02T16:00:00Z". next_delivery_at.anyOf[2]
         * (Value): null. next_retry_at (Optional): string or null. Recorded automatic payment
         * retry time. Null when no retry time is available. next_retry_at.anyOf[1] (Value):
         * string. Recorded automatic payment retry time. Null when no retry time is available.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". next_retry_at.anyOf[2] (Value):
         * null. open_renewal_order_id (Optional): string or null. ID of the latest paid
         * subscription order whose shipment has not been dispatched, including a signup order
         * created by subscription billing. The order keeps its committed delivery destination
         * after preference changes and cancellation. Absent when no such order exists.
         * open_renewal_order_id.anyOf[1] (Value): string. ID of the latest paid subscription order
         * whose shipment has not been dispatched, including a signup order created by subscription
         * billing. The order keeps its committed delivery destination after preference changes and
         * cancellation. Absent when no such order exists. Example:
         * "ord_01KEZF7C0054GQKJ142A8X367A". open_renewal_order_id.anyOf[2] (Value): null.
         * outstanding_money (Optional): {@link MoneyValuePreviousAttributes} or null. Unpaid
         * balance of the failed renewal order, including tax, shipping and discounts, after
         * payments and credits. Present only while status is past_due and a positive balance
         * remains. outstanding_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * outstanding_money.anyOf[2] (Value): null. pause_reason (Optional): string or null. Why
         * the subscription is paused: merchant for a pause made with your API key or dashboard,
         * buyer for the buyer's own pause, delivery_action_required for a pause during or after a
         * delivery hold, and payment_failed when renewal payment retries ran out and your dunning
         * settings pause the subscription. Omitted when the subscription is not paused. Value
         * enum: "buyer", "delivery_action_required", "merchant", "payment_failed".
         * pause_reason.anyOf[1] (Value): string. Why the subscription is paused: merchant for a
         * pause made with your API key or dashboard, buyer for the buyer's own pause,
         * delivery_action_required for a pause during or after a delivery hold, and payment_failed
         * when renewal payment retries ran out and your dunning settings pause the subscription.
         * Omitted when the subscription is not paused. Value enum: "buyer",
         * "delivery_action_required", "merchant", "payment_failed". pause_reason.anyOf[2] (Value):
         * null. paused_at (Optional): string or null. RFC3339 timestamp. paused_at.anyOf[1]
         * (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * paused_at.anyOf[2] (Value): null. paused_delivery_hold (Optional): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes} or null. The delivery hold that
         * expired and paused the subscription. Null when no stored expiry reason exists, including
         * a manual pause during an active hold, or the subscription is no longer paused for
         * delivery action. paused_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionPausedDeliveryHoldPreviousAttributes}. paused_delivery_hold.anyOf[2]
         * (Value): null. payment_link_id (Optional): string or null. The payment link that started
         * this subscription, when there was one. payment_link_id.anyOf[1] (Value): string. The
         * payment link that started this subscription, when there was one. Example:
         * "pl_01KEZF7C007WDMA5P9BPZ8J2AM". payment_link_id.anyOf[2] (Value): null. payment_method
         * (Optional): {@link ExpandedPaymentMethodSummaryPreviousAttributes} or null. Present only
         * when `expand` includes `payment_method`; `null` when expanded and there is no related
         * payment method. payment_method.anyOf[1] (Value): {@link
         * ExpandedPaymentMethodSummaryPreviousAttributes}. payment_method.anyOf[2] (Value): null.
         * payment_method_due_at (Optional): string or null. First charge boundary while no card is
         * bound: the later of trial_end_at and next_billing_at during a trial, or the next billing
         * date for an imported period, even when that cycle's charge is zero. Recomputed when the
         * schedule changes. A trial still without a card at its boundary cancels without an order
         * or payment attempt. At that boundary, an imported subscription with a positive charge
         * that still has no card enters its normal dunning schedule without a payment attempt. For
         * an imported subscription, a zero charge completes the renewal without a card and the
         * deadline advances to the following boundary. Null when a card is bound, collection is
         * not scheduled (paused, canceled, or set to cancel at period end), an active or trialing
         * subscription is in its final end_after cycle, or an external schedule has no known
         * boundary. payment_method_due_at.anyOf[1] (Value): string. First charge boundary while no
         * card is bound: the later of trial_end_at and next_billing_at during a trial, or the next
         * billing date for an imported period, even when that cycle's charge is zero. Recomputed
         * when the schedule changes. A trial still without a card at its boundary cancels without
         * an order or payment attempt. At that boundary, an imported subscription with a positive
         * charge that still has no card enters its normal dunning schedule without a payment
         * attempt. For an imported subscription, a zero charge completes the renewal without a
         * card and the deadline advances to the following boundary. Null when a card is bound,
         * collection is not scheduled (paused, canceled, or set to cancel at period end), an
         * active or trialing subscription is in its final end_after cycle, or an external schedule
         * has no known boundary. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * payment_method_due_at.anyOf[2] (Value): null. payment_method_id (Optional): string or
         * null. Saved payment method used for renewal charges. Null when no card is bound. Bind a
         * card to this subscription with PATCH; changing the customer's default alone does not
         * bind it. payment_method_id.anyOf[1] (Value): string. Saved payment method used for
         * renewal charges. Null when no card is bound. Bind a card to this subscription with
         * PATCH; changing the customer's default alone does not bind it. Example:
         * "pm_01KEZF7C0034B248TXXE4NXYFZ". payment_method_id.anyOf[2] (Value): null.
         * platform_fee_rule (Optional): {@link PlatformFeeRulePreviousAttributes} or null. The
         * active platform fee rule for the subscription. platform_fee_rule.anyOf[1] (Value):
         * {@link PlatformFeeRulePreviousAttributes}. platform_fee_rule.anyOf[2] (Value): null.
         * promotions (Optional): Array of {@link SubscriptionPromotionPreviousAttributes} or null.
         * Recurring promotions applying to the next charged cycle. Scheduled attachments are
         * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
         * promotions are excluded. promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
         * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when none
         * apply; signup-only and exhausted promotions are excluded. promotions.anyOf[1][] (Value):
         * {@link SubscriptionPromotionPreviousAttributes}. promotions.anyOf[2] (Value): null.
         * prorate_first_period (Optional): boolean or null. Whether this subscription was created
         * to prorate its first anchored paid period. Set at creation and never changes; starting
         * on the anchor day still bills a normal full period. prorate_first_period.anyOf[1]
         * (Value): boolean. Whether this subscription was created to prorate its first anchored
         * paid period. Set at creation and never changes; starting on the anchor day still bills a
         * normal full period. prorate_first_period.anyOf[2] (Value): null.
         * recurring_subtotal_money (Optional): {@link MoneyValuePreviousAttributes} or null. What
         * one billing period's items cost before discounts, shipping, and tax: each line's price
         * with modifiers, times quantity. It changes when items, quantity, or the plan change;
         * editing the plan doesn't change it. For the next charge, use a subscription preview in
         * next_renewal mode. `null` when a cancellation succeeds but Flint couldn't load the
         * billing snapshot afterward, so the cancel response returns it as null. Retrieve the
         * subscription again to get it. recurring_subtotal_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. recurring_subtotal_money.anyOf[2] (Value): null.
         * remaining_cycles (Optional): integer or null. Charges left for a cycle limit, bounded by
         * an earlier scheduled cancellation. Null when there is no cycle limit or the subscription
         * is canceled. remaining_cycles.anyOf[1] (Value): integer. Charges left for a cycle limit,
         * bounded by an earlier scheduled cancellation. Null when there is no cycle limit or the
         * subscription is canceled. Format: uint64. minimum: 0. remaining_cycles.anyOf[2] (Value):
         * null. remaining_prepaid_deliveries (Optional): integer or null. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. remaining_prepaid_deliveries.anyOf[1] (Value): integer. Paid deliveries whose
         * delivery order Flint hasn't created yet. A paid period starts with deliveries_per_period
         * minus one. When delivery_hold is present and this count is positive, fixing delivery
         * releases an already-paid delivery with shipping waived and no new charge. A next_renewal
         * preview still estimates the next paid billing cycle. Skips, holds, and pauses consume
         * none. Frozen on cancellation. An automatic refund after customer deletion can cover
         * prepaid deliveries from a charge Flint was still recording when the subscription was
         * canceled. Format: int32. minimum: 0. maximum: 23. remaining_prepaid_deliveries.anyOf[2]
         * (Value): null. resume_requested_at (Optional): string or null. When Flint accepted a
         * pending resume request. Set only while paused with a resume Flint has not applied yet.
         * Clears when Flint resumes the subscription or refuses the request. `null` when the
         * subscription isn't paused or no resume request is pending. resume_requested_at.anyOf[1]
         * (Value): string. When Flint accepted a pending resume request. Set only while paused
         * with a resume Flint has not applied yet. Clears when Flint resumes the subscription or
         * refuses the request. `null` when the subscription isn't paused or no resume request is
         * pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * resume_requested_at.anyOf[2] (Value): null. scheduled_cancel_at (Optional): string or
         * null. When the scheduled cancellation takes effect: trial_end_at while trialing,
         * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
         * extend it to the last paid delivery when it is later. Null when cancel_at_period_end is
         * false or no cancellation time is available. scheduled_cancel_at.anyOf[1] (Value):
         * string. When the scheduled cancellation takes effect: trial_end_at while trialing,
         * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
         * extend it to the last paid delivery when it is later. Null when cancel_at_period_end is
         * false or no cancellation time is available. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". scheduled_cancel_at.anyOf[2] (Value): null.
         * scheduled_plan_change (Optional): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes} or null. Frozen target terms for the
         * next charged renewal. Null when no plan change is scheduled. Cancel with
         * scheduled_plan_change: null on PATCH; replace through change-plan.
         * scheduled_plan_change.anyOf[1] (Value): {@link
         * SubscriptionScheduledPlanChangePreviousAttributes}. scheduled_plan_change.anyOf[2]
         * (Value): null. scheduled_promotions (Optional): Array of {@link
         * SubscriptionPromotionPreviousAttributes} or null. Attached promotions whose first_cycle
         * is after the next charged cycle, completed_cycles + 1. Always present; empty when no
         * promotions are scheduled. scheduled_promotions.anyOf[1] (Value): Array of {@link
         * SubscriptionPromotionPreviousAttributes}. Attached promotions whose first_cycle is after
         * the next charged cycle, completed_cycles + 1. Always present; empty when no promotions
         * are scheduled. scheduled_promotions.anyOf[1][] (Value): {@link
         * SubscriptionPromotionPreviousAttributes}. scheduled_promotions.anyOf[2] (Value): null.
         * scheduled_resume_at (Optional): string or null. When a pause with a length
         * (pause_duration_cycles) resumes on its own: that many delivery intervals after paused_at
         * on a prepaid subscription, or billing intervals otherwise. Null when the subscription is
         * not paused or the pause has no length, such as a pause until you resume it or the pause
         * Flint starts when a delivery hold runs out. scheduled_resume_at.anyOf[1] (Value):
         * string. When a pause with a length (pause_duration_cycles) resumes on its own: that many
         * delivery intervals after paused_at on a prepaid subscription, or billing intervals
         * otherwise. Null when the subscription is not paused or the pause has no length, such as
         * a pause until you resume it or the pause Flint starts when a delivery hold runs out.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". scheduled_resume_at.anyOf[2]
         * (Value): null. service_location (Optional): {@link
         * SubscriptionServiceLocationPreviousAttributes} or null. Omitted for a checkout session
         * credential that doesn't act for the customer the buyer verified.
         * service_location.anyOf[1] (Value): {@link
         * SubscriptionServiceLocationPreviousAttributes}. service_location.anyOf[2] (Value): null.
         * starts_at (Optional): string or null. When a scheduled start's first billing period
         * begins. Present only until that first payment succeeds. starts_at.anyOf[1] (Value):
         * string. When a scheduled start's first billing period begins. Present only until that
         * first payment succeeds. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * starts_at.anyOf[2] (Value): null. status (Optional): string or null. Where the
         * subscription is in its lifecycle. Each value says what it means. Value enum: "trialing",
         * "active", "paused", "past_due", "canceled", "incomplete", "scheduled". status.anyOf[1]
         * (Value): string. Where the subscription is in its lifecycle. Each value says what it
         * means. Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
         * "scheduled". status.anyOf[2] (Value): null. subscription_id (Optional): string or null.
         * Stable identifier of the subscription. subscription_id.anyOf[1] (Value): string. Stable
         * identifier of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
         * subscription_id.anyOf[2] (Value): null. subscription_plan (Optional): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes} or null. Present only when `expand`
         * includes `subscription_plan`; `null` when expanded and there is no related subscription
         * plan. subscription_plan.anyOf[1] (Value): {@link
         * ExpandedSubscriptionPlanSummaryPreviousAttributes}. subscription_plan.anyOf[2] (Value):
         * null. subscription_plan_id (Optional): string or null. Subscription plan ID. Omitted
         * when terms_type is subscription_offer. subscription_plan_id.anyOf[1] (Value): string.
         * Subscription plan ID. Omitted when terms_type is subscription_offer. Example:
         * "plan_01KEZF7C004CY5ZR33XST2AASV". subscription_plan_id.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Merchant actions allowed by the
         * subscription's state. A route can still refuse a listed action for a transient reason,
         * such as a renewal already in progress, with its own error. Always present with merchant
         * credentials. [] enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[1] (Value): Array of string. Merchant actions
         * allowed by the subscription's state. A route can still refuse a listed action for a
         * transient reason, such as a renewal already in progress, with its own error. Always
         * present with merchant credentials. [] enum: "cancel", "pause", "resume", "skip_cycle",
         * "renew", "change_plan", "change_quantity". supported_actions.anyOf[1][] (Value): string.
         * Value enum: "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
         * "change_quantity". supported_actions.anyOf[2] (Value): null. tax (Optional): {@link
         * SubscriptionTaxPreviousAttributes} or null. The tax the subscription's renewal, setup
         * fee and plan change orders use. `null` when they follow `tax.default_enabled` and
         * `tax.default_calculation` from your settings. Returned only to merchant credentials;
         * omitted for buyer credentials. Always present with merchant credentials. tax.anyOf[1]
         * (Value): {@link SubscriptionTaxPreviousAttributes}. tax.anyOf[2] (Value): null.
         * terms_type (Optional): string or null. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[1] (Value): string. Terms come from the subscription plan in
         * subscription_plan_id, or from subscription offers identified on each offer line by
         * subscription_offer_id. Value enum: "subscription_plan", "subscription_offer".
         * terms_type.anyOf[2] (Value): null. test_clock_id (Optional): string or null. ID of the
         * test clock the subscription's customer was created on. The subscription bills at the
         * clock's time. Present only when the customer is on a test clock. Included only in
         * merchant responses and omitted from buyer responses. test_clock_id.anyOf[1] (Value):
         * string. ID of the test clock the subscription's customer was created on. The
         * subscription bills at the clock's time. Present only when the customer is on a test
         * clock. Included only in merchant responses and omitted from buyer responses. Example:
         * "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". test_clock_id.anyOf[2] (Value): null. trial_end_at
         * (Optional): string or null. RFC3339 timestamp. trial_end_at.anyOf[1] (Value): string.
         * RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * trial_end_at.anyOf[2] (Value): null. upcoming_delivery_hold (Optional): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes} or null. Delivery issue forecast for
         * the next renewal at renewal_at. Mutually exclusive with delivery_hold.
         * upcoming_delivery_hold.anyOf[1] (Value): {@link
         * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. upcoming_delivery_hold.anyOf[2]
         * (Value): null. updated_at (Optional): string or null. RFC3339 timestamp.
         * updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". updated_at.anyOf[2] (Value): null. version (Optional): integer
         * or null. Goes up with every change to the subscription, including renewals and other
         * changes Flint makes. Send it as `expected_version` to apply an update only if nothing
         * changed. version.anyOf[1] (Value): integer. Goes up with every change to the
         * subscription, including renewals and other changes Flint makes. Send it as
         * `expected_version` to apply an update only if nothing changed. Format: uint64. minimum:
         * 0. version.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * UTC day of the month used for monthly and yearly billing. Applies only to
             * Flint-owned schedules. anyOf[1] (Value): integer. UTC day of the month used for
             * monthly and yearly billing. Applies only to Flint-owned schedules. Format: int32.
             * minimum: 1. maximum: 31. anyOf[2] (Value): null.
             */
            "billing_anchor_day"?: ((number) | (null));
            /**
             * Why billing is delayed, with the first detection time. Flint retries automatically
             * without starting payment recovery. Cleared when billing succeeds, the schedule is
             * replaced, the subscription is paused or canceled, or a card decline starts payment
             * recovery. Customer-session responses use a separate billing_hold shape with a
             * buyer-safe reason. anyOf[1] (Value): {@link
             * SubscriptionBillingHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "billing_hold"?: ((SubscriptionBillingHoldPreviousAttributes) | (null));
            /**
             * How often the subscription bills now. Read with billing_interval_count: monthly with
             * a count of 3 bills quarterly. A change applies from the next renewal that has not
             * been paid; next_billing_at does not move. Value enum: "daily", "weekly", "monthly",
             * "yearly". anyOf[1] (Value): string. How often the subscription bills now. Read with
             * billing_interval_count: monthly with a count of 3 bills quarterly. A change applies
             * from the next renewal that has not been paid; next_billing_at does not move. Value
             * enum: "daily", "weekly", "monthly", "yearly". anyOf[2] (Value): null.
             */
            "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
            /**
             * Number of billing_interval units between charges. Changes with billing_interval.
             * anyOf[1] (Value): integer. Number of billing_interval units between charges. Changes
             * with billing_interval. Format: int32. anyOf[2] (Value): null.
             */
            "billing_interval_count"?: ((number) | (null));
            /**
             * Billing interval and count pairs the subscription can switch to. For a subscription
             * on a plan, they follow the plan's current billing_interval_options. A subscription
             * that came from an offer keeps the pairs the offer had at signup. Prices of lines
             * that ship are per delivery. Each option charges for all deliveries in its period.
             * Changing the interval does not change the per-delivery price. anyOf[1] (Value):
             * Array of {@link SubscriptionIntervalOptionPreviousAttributes}. Billing interval and
             * count pairs the subscription can switch to. For a subscription on a plan, they
             * follow the plan's current billing_interval_options. A subscription that came from an
             * offer keeps the pairs the offer had at signup. Prices of lines that ship are per
             * delivery. Each option charges for all deliveries in its period. Changing the
             * interval does not change the per-delivery price. maxItems: 12. uniqueItems: true.
             * anyOf[1][] (Value): {@link SubscriptionIntervalOptionPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
            /**
             * Who supplies billing dates: flint advances the schedule after each paid renewal;
             * external uses dates you supply. Change it with billing_schedule on PATCH
             * /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[1]
             * (Value): string. Who supplies billing dates: flint advances the schedule after each
             * paid renewal; external uses dates you supply. Change it with billing_schedule on
             * PATCH /v1/subscriptions/{subscription_id}. Value enum: "flint", "external". anyOf[2]
             * (Value): null.
             */
            "billing_schedule_owner"?: (("flint" | "external" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "billing_schedule_waiting_started_at"?: ((string) | (null));
            /**
             * True when the subscription is scheduled to cancel at scheduled_cancel_at. Schedule
             * with POST /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and
             * cancel_at_period_end false. anyOf[1] (Value): boolean. True when the subscription is
             * scheduled to cancel at scheduled_cancel_at. Schedule with POST
             * /v1/subscriptions/{subscription_id}/cancel; undo with PATCH and cancel_at_period_end
             * false. anyOf[2] (Value): null.
             */
            "cancel_at_period_end"?: ((boolean) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "canceled_at"?: ((string) | (null));
            /**
             * Who asked to cancel, when, and why. Present once a cancellation is requested,
             * whether it takes effect at the end of the billing period or right away. Omitted when
             * no one asked, and removed when a scheduled cancellation is undone. See
             * cancellation_reason for voluntary and payment-related cancellations. anyOf[1]
             * (Value): {@link SubscriptionCancellationDetailsPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "cancellation_details"?: ((SubscriptionCancellationDetailsPreviousAttributes) | (null));
            /**
             * Why the subscription is canceled or scheduled to cancel. Uses signup_order_refunded
             * when an automatic inventory refund fully refunds the signup order, end_after_reached
             * when the automatic ending agreement is reached, cancellation_details.requested_by
             * when recorded, payment_failed for other canceled subscriptions without a requester,
             * and other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[1] (Value): string. Why the
             * subscription is canceled or scheduled to cancel. Uses signup_order_refunded when an
             * automatic inventory refund fully refunds the signup order, end_after_reached when
             * the automatic ending agreement is reached, cancellation_details.requested_by when
             * recorded, payment_failed for other canceled subscriptions without a requester, and
             * other for a scheduled cancellation without a requester. Omitted otherwise. Value
             * enum: "buyer", "merchant", "integration", "payment_failed", "other",
             * "end_after_reached", "signup_order_refunded". anyOf[2] (Value): null.
             */
            "cancellation_reason"?: (("buyer"
                | "merchant"
                | "integration"
                | "payment_failed"
                | "other"
                | "end_after_reached"
                | "signup_order_refunded"
                | (string & {}))
                | (null));
            /**
             * ID of the checkout session that created this subscription. Null when the
             * subscription was created directly or before Flint recorded this link. anyOf[1]
             * (Value): string. ID of the checkout session that created this subscription. Null
             * when the subscription was created directly or before Flint recorded this link.
             * Example: "cs_01KEZF7C004JRWFW43H037MQRN". anyOf[2] (Value): null.
             */
            "checkout_session_id"?: ((string) | (null));
            /**
             * The signup order's client_reference, copied when Flint creates the subscription.
             * Your server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. anyOf[1] (Value): string. The
             * signup order's client_reference, copied when Flint creates the subscription. Your
             * server sets this reference when it creates the checkout session or order. For
             * checkout started from a payment link or shop, the buyer's browser sets it. Treat a
             * browser-supplied reference as a claim and verify it before using it to identify the
             * buyer. `null` when no reference was set. Available only to merchant credentials and
             * in webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
             * anyOf[2] (Value): null.
             */
            "client_reference"?: ((string) | (null));
            /**
             * Billing cycles charged so far, including cycles imported with
             * `billing_start.completed_cycles`. The next renewal order's `subscription_cycle` is
             * this number plus one. anyOf[1] (Value): integer. Billing cycles charged so far,
             * including cycles imported with `billing_start.completed_cycles`. The next renewal
             * order's `subscription_cycle` is this number plus one. Format: uint64. minimum: 0.
             * anyOf[2] (Value): null.
             */
            "completed_cycles"?: ((number) | (null));
            /**
             * When the recorded contract term ends. Does not move when the subscription pauses or
             * changes plan. Flint does not stop the buyer from canceling earlier. anyOf[1]
             * (Value): string. When the recorded contract term ends. Does not move when the
             * subscription pauses or changes plan. Flint does not stop the buyer from canceling
             * earlier. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_end_at"?: ((string) | (null));
            /**
             * When the recorded contract term started. Does not move when the subscription pauses
             * or changes plan. anyOf[1] (Value): string. When the recorded contract term started.
             * Does not move when the subscription pauses or changes plan. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "contract_start_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_end_at"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "current_period_start_at"?: ((string) | (null));
            /**
             * Present only when `expand` includes `customer`; `null` when expanded and there is no
             * related customer. anyOf[1] (Value): {@link
             * ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "customer"?: ((ExpandedCustomerSummaryPreviousAttributes) | (null));
            /**
             * The customer this subscription bills. anyOf[1] (Value): string. The customer this
             * subscription bills. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". anyOf[2] (Value):
             * null.
             */
            "customer_id"?: ((string) | (null));
            /**
             * Deliveries paid for by one billing period, from 1 to 24. One when no separate
             * delivery cadence is set. Prices of lines that ship are per delivery. anyOf[1]
             * (Value): integer. Deliveries paid for by one billing period, from 1 to 24. One when
             * no separate delivery cadence is set. Prices of lines that ship are per delivery.
             * Format: int32. minimum: 1. maximum: 24. anyOf[2] (Value): null.
             */
            "deliveries_per_period"?: ((number) | (null));
            /**
             * Saved delivery preference with the current delivery method display. Write responses
             * use the same display as GET: fixed shipping reflects the current method
             * configuration, and quoted shipping shows the last paid shipping amount when
             * available. anyOf[1] (Value): {@link SubscriptionDeliveryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "delivery"?: ((SubscriptionDeliveryPreviousAttributes) | (null));
            /**
             * Current delivery issue that blocks collection. Mutually exclusive with
             * upcoming_delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "delivery_hold"?: ((SubscriptionDeliveryHoldPreviousAttributes) | (null));
            /**
             * Delivery cadence frozen from the plan. Null when no separate delivery cadence is
             * set; one delivery is made per billing period. Value enum: "daily", "weekly",
             * "monthly", "yearly", null. anyOf[1] (Value): string. Delivery cadence frozen from
             * the plan. Null when no separate delivery cadence is set; one delivery is made per
             * billing period. Value enum: "daily", "weekly", "monthly", "yearly", null. anyOf[2]
             * (Value): null.
             */
            "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
            /**
             * Number of delivery intervals between deliveries. Null when no separate delivery
             * cadence is set. anyOf[1] (Value): integer. Number of delivery intervals between
             * deliveries. Null when no separate delivery cadence is set. Format: int32. minimum:
             * 1. anyOf[2] (Value): null.
             */
            "delivery_interval_count"?: ((number) | (null));
            /**
             * The fee in the recorded contract terms. Present whenever those terms include a fee.
             * It applies only to a cancellation before contract_end_at. Flint never charges it.
             * Later plan changes do not change this fee. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Recorded automatic end condition. Null when no automatic end is set. Cycles count
             * charged billing periods, including imported completed_cycles. Pauses and skips do
             * not use cycles. Already-paid prepaid deliveries continue on their shifted dates,
             * even beyond the end date, and cancellation waits for the last remaining delivery.
             * Skipping defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1] (Value): ({@link SubscriptionEndAfterPreviousAttributes} or null). Recorded
             * automatic end condition. Null when no automatic end is set. Cycles count charged
             * billing periods, including imported completed_cycles. Pauses and skips do not use
             * cycles. Already-paid prepaid deliveries continue on their shifted dates, even beyond
             * the end date, and cancellation waits for the last remaining delivery. Skipping
             * defers a delivery without consuming its entitlement. Ending never refunds.
             * anyOf[1].anyOf[1] (Value): {@link SubscriptionEndAfterPreviousAttributes}. The
             * subscription's automatic end condition, measured by charged billing cycles or a
             * saved local calendar date. anyOf[1].anyOf[2] (Value): null. anyOf[2] (Value): null.
             */
            "end_after"?: (((((SubscriptionEndAfterPreviousAttributes) | (null) | (unknown)))) | (null) | (unknown));
            /**
             * Projected end under the current schedule and committed plan changes, including an
             * earlier scheduled cancellation. A date limit preserves already-paid entitlement
             * without requiring a future charge schedule. A reached cycle limit uses the last paid
             * period end, or current_period_end_at when no paid history exists; that fallback
             * includes any skip or pause extension. A cycle limit with cycles left needs a future
             * charge schedule unless a known scheduled cancellation determines the end. Paid
             * deliveries extend the end to the last paid delivery when it is later. An indefinite
             * pause with paid deliveries owed makes the end unknown. Null when the end cannot be
             * determined or the subscription is canceled. anyOf[1] (Value): string. Projected end
             * under the current schedule and committed plan changes, including an earlier
             * scheduled cancellation. A date limit preserves already-paid entitlement without
             * requiring a future charge schedule. A reached cycle limit uses the last paid period
             * end, or current_period_end_at when no paid history exists; that fallback includes
             * any skip or pause extension. A cycle limit with cycles left needs a future charge
             * schedule unless a known scheduled cancellation determines the end. Paid deliveries
             * extend the end to the last paid delivery when it is later. An indefinite pause with
             * paid deliveries owed makes the end unknown. Null when the end cannot be determined
             * or the subscription is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "expires_at"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. anyOf[1] (Value):
             * string. Caller-owned identifier for this resource in an external system. maxLength:
             * 255. Example: "warehouse-1842". anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Who receives the gift, when this is a gift subscription. customer_id stays the
             * purchaser. Flint clears it when the subscription ends and when the purchaser's data
             * is erased. Null when the subscription isn't a gift. anyOf[1] (Value): {@link
             * SubscriptionGiftRecipientPreviousAttributes}. anyOf[2] (Value): null.
             */
            "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
            /**
             * Present and true when a positive renewal balance remains and the latest failed
             * payment used a different saved card from the one currently bound. anyOf[1] (Value):
             * boolean. Present and true when a positive renewal balance remains and the latest
             * failed payment used a different saved card from the one currently bound. anyOf[2]
             * (Value): null.
             */
            "has_replacement_renewal_card"?: ((boolean) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. Buyer sessions on routes shared with merchants get
             * `null`. `/v1/me` responses do not include this field. anyOf[1] (Value): string. The
             * Idempotency-Key of the request that created this resource. `null` when that request
             * sent no key, Flint created the resource, the reader isn't the caller that created it
             * (another app install, a buyer, or the merchant reading an app's or buyer's record),
             * or the caller that created an older record is unknown. Filter its list with
             * `idempotency_key` to find it. Recorded payloads, including replayed responses and
             * webhook events, can return `null`. To find a key that a replay returns as `null`,
             * read the resource. Buyer sessions on routes shared with merchants get `null`.
             * `/v1/me` responses do not include this field. anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * Renewal or prepaid delivery waiting for stock. Buyers receive only started_at.
             * anyOf[1] (Value): {@link SubscriptionInventoryWaitPreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "inventory_wait"?: ((SubscriptionInventoryWaitPreviousAttributes) | (null));
            /**
             * True while an active or trialing subscription on an external billing schedule has no
             * next billing date. anyOf[1] (Value): boolean. True while an active or trialing
             * subscription on an external billing schedule has no next billing date. anyOf[2]
             * (Value): null.
             */
            "is_awaiting_billing_schedule"?: ((boolean) | (null));
            /**
             * Latest renewal payment failure while past_due. Omitted when the failed payment used
             * a previous saved card. Buyer responses omit merchant remediation and sensitive
             * decline signals. anyOf[1] (Value): {@link PaymentErrorSummaryPreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "last_payment_error"?: ((PaymentErrorSummaryPreviousAttributes) | (null));
            /**
             * What each renewal bills. Plan edits do not change it. Adding, changing or swapping a
             * line takes that variant's current catalog price, which then stays until the line
             * changes again. anyOf[1] (Value): Array of {@link
             * SubscriptionLineItemPreviousAttributes}. What each renewal bills. Plan edits do not
             * change it. Adding, changing or swapping a line takes that variant's current catalog
             * price, which then stays until the line changes again. anyOf[1][] (Value): {@link
             * SubscriptionLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<SubscriptionLineItemPreviousAttributes>) | (null));
            /**
             * ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the
             * merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             * anyOf[2] (Value): null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Stored caller-owned key-value data. See `MetadataInput` for key, value, and size
             * rules. anyOf[1] (Value): {@link MetadataMap}. anyOf[2] (Value): null.
             */
            "metadata"?: ((MetadataMap) | (null));
            /**
             * The billing date whose payment failed, as an RFC3339 timestamp. Present only while
             * status is past_due. anyOf[1] (Value): string. The billing date whose payment failed,
             * as an RFC3339 timestamp. Present only while status is past_due. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "missed_billing_at"?: ((string) | (null));
            /**
             * When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present
             * only while a trialing or active subscription has a billing date and isn't set to
             * cancel at the end of its period. Absent when no renewal is scheduled: a subscription
             * in its final billing cycle ends at expires_at, a paused subscription resumes at
             * scheduled_resume_at, a past_due one reports the failed billing date in
             * missed_billing_at and retries at next_retry_at, an incomplete one retries at
             * next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at
             * scheduled_cancel_at, and an external schedule awaiting a date reports
             * is_awaiting_billing_schedule. anyOf[1] (Value): string. When Flint next starts a
             * scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or
             * active subscription has a billing date and isn't set to cancel at the end of its
             * period. Absent when no renewal is scheduled: a subscription in its final billing
             * cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a
             * past_due one reports the failed billing date in missed_billing_at and retries at
             * next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins
             * at starts_at, one set to cancel ends at scheduled_cancel_at, and an external
             * schedule awaiting a date reports is_awaiting_billing_schedule. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_billing_at"?: ((string) | (null));
            /**
             * When the next prepaid delivery order is due, shifted by a timed pause. Null when the
             * subscription has an indefinite pause, no delivery is scheduled, or the subscription
             * is canceled. anyOf[1] (Value): string. When the next prepaid delivery order is due,
             * shifted by a timed pause. Null when the subscription has an indefinite pause, no
             * delivery is scheduled, or the subscription is canceled. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "next_delivery_at"?: ((string) | (null));
            /**
             * Recorded automatic payment retry time. Null when no retry time is available.
             * anyOf[1] (Value): string. Recorded automatic payment retry time. Null when no retry
             * time is available. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2]
             * (Value): null.
             */
            "next_retry_at"?: ((string) | (null));
            /**
             * ID of the latest paid subscription order whose shipment has not been dispatched,
             * including a signup order created by subscription billing. The order keeps its
             * committed delivery destination after preference changes and cancellation. Absent
             * when no such order exists. anyOf[1] (Value): string. ID of the latest paid
             * subscription order whose shipment has not been dispatched, including a signup order
             * created by subscription billing. The order keeps its committed delivery destination
             * after preference changes and cancellation. Absent when no such order exists.
             * Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
             */
            "open_renewal_order_id"?: ((string) | (null));
            /**
             * Unpaid balance of the failed renewal order, including tax, shipping and discounts,
             * after payments and credits. Present only while status is past_due and a positive
             * balance remains. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2]
             * (Value): null.
             */
            "outstanding_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Why the subscription is paused: merchant for a pause made with your API key or
             * dashboard, buyer for the buyer's own pause, delivery_action_required for a pause
             * during or after a delivery hold, and payment_failed when renewal payment retries ran
             * out and your dunning settings pause the subscription. Omitted when the subscription
             * is not paused. Value enum: "buyer", "delivery_action_required", "merchant",
             * "payment_failed". anyOf[1] (Value): string. Why the subscription is paused: merchant
             * for a pause made with your API key or dashboard, buyer for the buyer's own pause,
             * delivery_action_required for a pause during or after a delivery hold, and
             * payment_failed when renewal payment retries ran out and your dunning settings pause
             * the subscription. Omitted when the subscription is not paused. Value enum: "buyer",
             * "delivery_action_required", "merchant", "payment_failed". anyOf[2] (Value): null.
             */
            "pause_reason"?: (("buyer" | "delivery_action_required" | "merchant" | "payment_failed" | (string & {})) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "paused_at"?: ((string) | (null));
            /**
             * The delivery hold that expired and paused the subscription. Null when no stored
             * expiry reason exists, including a manual pause during an active hold, or the
             * subscription is no longer paused for delivery action. anyOf[1] (Value): {@link
             * SubscriptionPausedDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "paused_delivery_hold"?: ((SubscriptionPausedDeliveryHoldPreviousAttributes) | (null));
            /**
             * The payment link that started this subscription, when there was one. anyOf[1]
             * (Value): string. The payment link that started this subscription, when there was
             * one. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". anyOf[2] (Value): null.
             */
            "payment_link_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `payment_method`; `null` when expanded and there
             * is no related payment method. anyOf[1] (Value): {@link
             * ExpandedPaymentMethodSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "payment_method"?: ((ExpandedPaymentMethodSummaryPreviousAttributes) | (null));
            /**
             * First charge boundary while no card is bound: the later of trial_end_at and
             * next_billing_at during a trial, or the next billing date for an imported period,
             * even when that cycle's charge is zero. Recomputed when the schedule changes. A trial
             * still without a card at its boundary cancels without an order or payment attempt. At
             * that boundary, an imported subscription with a positive charge that still has no
             * card enters its normal dunning schedule without a payment attempt. For an imported
             * subscription, a zero charge completes the renewal without a card and the deadline
             * advances to the following boundary. Null when a card is bound, collection is not
             * scheduled (paused, canceled, or set to cancel at period end), an active or trialing
             * subscription is in its final end_after cycle, or an external schedule has no known
             * boundary. anyOf[1] (Value): string. First charge boundary while no card is bound:
             * the later of trial_end_at and next_billing_at during a trial, or the next billing
             * date for an imported period, even when that cycle's charge is zero. Recomputed when
             * the schedule changes. A trial still without a card at its boundary cancels without
             * an order or payment attempt. At that boundary, an imported subscription with a
             * positive charge that still has no card enters its normal dunning schedule without a
             * payment attempt. For an imported subscription, a zero charge completes the renewal
             * without a card and the deadline advances to the following boundary. Null when a card
             * is bound, collection is not scheduled (paused, canceled, or set to cancel at period
             * end), an active or trialing subscription is in its final end_after cycle, or an
             * external schedule has no known boundary. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "payment_method_due_at"?: ((string) | (null));
            /**
             * Saved payment method used for renewal charges. Null when no card is bound. Bind a
             * card to this subscription with PATCH; changing the customer's default alone does not
             * bind it. anyOf[1] (Value): string. Saved payment method used for renewal charges.
             * Null when no card is bound. Bind a card to this subscription with PATCH; changing
             * the customer's default alone does not bind it. Example:
             * "pm_01KEZF7C0034B248TXXE4NXYFZ". anyOf[2] (Value): null.
             */
            "payment_method_id"?: ((string) | (null));
            /**
             * The active platform fee rule for the subscription. anyOf[1] (Value): {@link
             * PlatformFeeRulePreviousAttributes}. anyOf[2] (Value): null.
             */
            "platform_fee_rule"?: ((PlatformFeeRulePreviousAttributes) | (null));
            /**
             * Recurring promotions applying to the next charged cycle. Scheduled attachments are
             * listed in scheduled_promotions. Empty when none apply; signup-only and exhausted
             * promotions are excluded. anyOf[1] (Value): Array of {@link
             * SubscriptionPromotionPreviousAttributes}. Recurring promotions applying to the next
             * charged cycle. Scheduled attachments are listed in scheduled_promotions. Empty when
             * none apply; signup-only and exhausted promotions are excluded. anyOf[1][] (Value):
             * {@link SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * Whether this subscription was created to prorate its first anchored paid period. Set
             * at creation and never changes; starting on the anchor day still bills a normal full
             * period. anyOf[1] (Value): boolean. Whether this subscription was created to prorate
             * its first anchored paid period. Set at creation and never changes; starting on the
             * anchor day still bills a normal full period. anyOf[2] (Value): null.
             */
            "prorate_first_period"?: ((boolean) | (null));
            /**
             * What one billing period's items cost before discounts, shipping, and tax: each
             * line's price with modifiers, times quantity. It changes when items, quantity, or the
             * plan change; editing the plan doesn't change it. For the next charge, use a
             * subscription preview in next_renewal mode. `null` when a cancellation succeeds but
             * Flint couldn't load the billing snapshot afterward, so the cancel response returns
             * it as null. Retrieve the subscription again to get it. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "recurring_subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Charges left for a cycle limit, bounded by an earlier scheduled cancellation. Null
             * when there is no cycle limit or the subscription is canceled. anyOf[1] (Value):
             * integer. Charges left for a cycle limit, bounded by an earlier scheduled
             * cancellation. Null when there is no cycle limit or the subscription is canceled.
             * Format: uint64. minimum: 0. anyOf[2] (Value): null.
             */
            "remaining_cycles"?: ((number) | (null));
            /**
             * Paid deliveries whose delivery order Flint hasn't created yet. A paid period starts
             * with deliveries_per_period minus one. When delivery_hold is present and this count
             * is positive, fixing delivery releases an already-paid delivery with shipping waived
             * and no new charge. A next_renewal preview still estimates the next paid billing
             * cycle. Skips, holds, and pauses consume none. Frozen on cancellation. An automatic
             * refund after customer deletion can cover prepaid deliveries from a charge Flint was
             * still recording when the subscription was canceled. anyOf[1] (Value): integer. Paid
             * deliveries whose delivery order Flint hasn't created yet. A paid period starts with
             * deliveries_per_period minus one. When delivery_hold is present and this count is
             * positive, fixing delivery releases an already-paid delivery with shipping waived and
             * no new charge. A next_renewal preview still estimates the next paid billing cycle.
             * Skips, holds, and pauses consume none. Frozen on cancellation. An automatic refund
             * after customer deletion can cover prepaid deliveries from a charge Flint was still
             * recording when the subscription was canceled. Format: int32. minimum: 0. maximum:
             * 23. anyOf[2] (Value): null.
             */
            "remaining_prepaid_deliveries"?: ((number) | (null));
            /**
             * When Flint accepted a pending resume request. Set only while paused with a resume
             * Flint has not applied yet. Clears when Flint resumes the subscription or refuses the
             * request. `null` when the subscription isn't paused or no resume request is pending.
             * anyOf[1] (Value): string. When Flint accepted a pending resume request. Set only
             * while paused with a resume Flint has not applied yet. Clears when Flint resumes the
             * subscription or refuses the request. `null` when the subscription isn't paused or no
             * resume request is pending. Format: date-time. Example: "2026-08-02T16:00:00Z".
             * anyOf[2] (Value): null.
             */
            "resume_requested_at"?: ((string) | (null));
            /**
             * When the scheduled cancellation takes effect: trial_end_at while trialing,
             * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
             * extend it to the last paid delivery when it is later. Null when cancel_at_period_end
             * is false or no cancellation time is available. anyOf[1] (Value): string. When the
             * scheduled cancellation takes effect: trial_end_at while trialing,
             * current_period_end_at while active, or next_retry_at while past_due. Paid deliveries
             * extend it to the last paid delivery when it is later. Null when cancel_at_period_end
             * is false or no cancellation time is available. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_cancel_at"?: ((string) | (null));
            /**
             * Frozen target terms for the next charged renewal. Null when no plan change is
             * scheduled. Cancel with scheduled_plan_change: null on PATCH; replace through
             * change-plan. anyOf[1] (Value): {@link
             * SubscriptionScheduledPlanChangePreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_plan_change"?: ((SubscriptionScheduledPlanChangePreviousAttributes) | (null));
            /**
             * Attached promotions whose first_cycle is after the next charged cycle,
             * completed_cycles + 1. Always present; empty when no promotions are scheduled.
             * anyOf[1] (Value): Array of {@link SubscriptionPromotionPreviousAttributes}. Attached
             * promotions whose first_cycle is after the next charged cycle, completed_cycles + 1.
             * Always present; empty when no promotions are scheduled. anyOf[1][] (Value): {@link
             * SubscriptionPromotionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "scheduled_promotions"?: ((Array<SubscriptionPromotionPreviousAttributes>) | (null));
            /**
             * When a pause with a length (pause_duration_cycles) resumes on its own: that many
             * delivery intervals after paused_at on a prepaid subscription, or billing intervals
             * otherwise. Null when the subscription is not paused or the pause has no length, such
             * as a pause until you resume it or the pause Flint starts when a delivery hold runs
             * out. anyOf[1] (Value): string. When a pause with a length (pause_duration_cycles)
             * resumes on its own: that many delivery intervals after paused_at on a prepaid
             * subscription, or billing intervals otherwise. Null when the subscription is not
             * paused or the pause has no length, such as a pause until you resume it or the pause
             * Flint starts when a delivery hold runs out. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "scheduled_resume_at"?: ((string) | (null));
            /**
             * Omitted for a checkout session credential that doesn't act for the customer the
             * buyer verified. anyOf[1] (Value): {@link
             * SubscriptionServiceLocationPreviousAttributes}. anyOf[2] (Value): null.
             */
            "service_location"?: ((SubscriptionServiceLocationPreviousAttributes) | (null));
            /**
             * When a scheduled start's first billing period begins. Present only until that first
             * payment succeeds. anyOf[1] (Value): string. When a scheduled start's first billing
             * period begins. Present only until that first payment succeeds. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "starts_at"?: ((string) | (null));
            /**
             * Where the subscription is in its lifecycle. Each value says what it means. Value
             * enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
             * "scheduled". anyOf[1] (Value): string. Where the subscription is in its lifecycle.
             * Each value says what it means. Value enum: "trialing", "active", "paused",
             * "past_due", "canceled", "incomplete", "scheduled". anyOf[2] (Value): null.
             */
            "status"?: (("trialing"
                | "active"
                | "paused"
                | "past_due"
                | "canceled"
                | "incomplete"
                | "scheduled"
                | (string & {}))
                | (null));
            /**
             * Stable identifier of the subscription. anyOf[1] (Value): string. Stable identifier
             * of the subscription. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". anyOf[2] (Value):
             * null.
             */
            "subscription_id"?: ((string) | (null));
            /**
             * Present only when `expand` includes `subscription_plan`; `null` when expanded and
             * there is no related subscription plan. anyOf[1] (Value): {@link
             * ExpandedSubscriptionPlanSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "subscription_plan"?: ((ExpandedSubscriptionPlanSummaryPreviousAttributes) | (null));
            /**
             * Subscription plan ID. Omitted when terms_type is subscription_offer. anyOf[1]
             * (Value): string. Subscription plan ID. Omitted when terms_type is
             * subscription_offer. Example: "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value):
             * null.
             */
            "subscription_plan_id"?: ((string) | (null));
            /**
             * Merchant actions allowed by the subscription's state. A route can still refuse a
             * listed action for a transient reason, such as a renewal already in progress, with
             * its own error. Always present with merchant credentials. [] enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[1] (Value):
             * Array of string. Merchant actions allowed by the subscription's state. A route can
             * still refuse a listed action for a transient reason, such as a renewal already in
             * progress, with its own error. Always present with merchant credentials. [] enum:
             * "cancel", "pause", "resume", "skip_cycle", "renew", "change_plan",
             * "change_quantity". anyOf[1][] (Value): string. Value enum: "cancel", "pause",
             * "resume", "skip_cycle", "renew", "change_plan", "change_quantity". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"cancel"
                | "pause"
                | "resume"
                | "skip_cycle"
                | "renew"
                | "change_plan"
                | "change_quantity"
                | (string & {})>)
                | (null));
            /**
             * The tax the subscription's renewal, setup fee and plan change orders use. `null`
             * when they follow `tax.default_enabled` and `tax.default_calculation` from your
             * settings. Returned only to merchant credentials; omitted for buyer credentials.
             * Always present with merchant credentials. anyOf[1] (Value): {@link
             * SubscriptionTaxPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax"?: ((SubscriptionTaxPreviousAttributes) | (null));
            /**
             * Terms come from the subscription plan in subscription_plan_id, or from subscription
             * offers identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[1] (Value): string. Terms come from
             * the subscription plan in subscription_plan_id, or from subscription offers
             * identified on each offer line by subscription_offer_id. Value enum:
             * "subscription_plan", "subscription_offer". anyOf[2] (Value): null.
             */
            "terms_type"?: (("subscription_plan" | "subscription_offer" | (string & {})) | (null));
            /**
             * ID of the test clock the subscription's customer was created on. The subscription
             * bills at the clock's time. Present only when the customer is on a test clock.
             * Included only in merchant responses and omitted from buyer responses. anyOf[1]
             * (Value): string. ID of the test clock the subscription's customer was created on.
             * The subscription bills at the clock's time. Present only when the customer is on a
             * test clock. Included only in merchant responses and omitted from buyer responses.
             * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ". anyOf[2] (Value): null.
             */
            "test_clock_id"?: ((string) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "trial_end_at"?: ((string) | (null));
            /**
             * Delivery issue forecast for the next renewal at renewal_at. Mutually exclusive with
             * delivery_hold. anyOf[1] (Value): {@link
             * SubscriptionUpcomingDeliveryHoldPreviousAttributes}. anyOf[2] (Value): null.
             */
            "upcoming_delivery_hold"?: ((SubscriptionUpcomingDeliveryHoldPreviousAttributes) | (null));
            /**
             * RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time.
             * Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Goes up with every change to the subscription, including renewals and other changes
             * Flint makes. Send it as `expected_version` to apply an update only if nothing
             * changed. anyOf[1] (Value): integer. Goes up with every change to the subscription,
             * including renewals and other changes Flint makes. Send it as `expected_version` to
             * apply an update only if nothing changed. Format: uint64. minimum: 0. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "subscription.canceled". */
    "event_type"?: "subscription.canceled";
});
/** The cancellation request behind a scheduled or completed cancellation. */
export type SubscriptionCancellationDetails = {
    /**
     * What the requester wrote. Only merchant credentials read it; buyers never receive it.
     * Omitted when none was given, and cleared when the customer is deleted. maxLength: 500.
     */
    "comment"?: string;
    /**
     * The reason the requester chose. Omitted when none was given. Value enum: "too_expensive",
     * "missing_features", "switched_service", "unused", "customer_service", "too_complex",
     * "low_quality", "other".
     */
    "reason_code"?: "too_expensive"
        | "missing_features"
        | "switched_service"
        | "unused"
        | "customer_service"
        | "too_complex"
        | "low_quality"
        | "other"
        | (string & {});
    /** When the cancellation was requested. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "requested_at": string;
    /**
     * Who asked to cancel: buyer, merchant, or integration. Merchant credentials can set the
     * attribution with initiated_by; customer sessions always record buyer. Value enum: "buyer",
     * "merchant", "integration".
     */
    "requested_by": "buyer" | "merchant" | "integration" | (string & {});
};
export type SubscriptionCancellationDetailsPreviousAttributes = {
    /**
     * What the requester wrote. Only merchant credentials read it; buyers never receive it.
     * Omitted when none was given, and cleared when the customer is deleted. anyOf[1] (Value):
     * string. What the requester wrote. Only merchant credentials read it; buyers never receive
     * it. Omitted when none was given, and cleared when the customer is deleted. maxLength: 500.
     * anyOf[2] (Value): null.
     */
    "comment"?: ((string) | (null));
    /**
     * The reason the requester chose. Omitted when none was given. Value enum: "too_expensive",
     * "missing_features", "switched_service", "unused", "customer_service", "too_complex",
     * "low_quality", "other". anyOf[1] (Value): string. The reason the requester chose. Omitted
     * when none was given. Value enum: "too_expensive", "missing_features", "switched_service",
     * "unused", "customer_service", "too_complex", "low_quality", "other". anyOf[2] (Value): null.
     */
    "reason_code"?: (("too_expensive"
        | "missing_features"
        | "switched_service"
        | "unused"
        | "customer_service"
        | "too_complex"
        | "low_quality"
        | "other"
        | (string & {}))
        | (null));
    /**
     * When the cancellation was requested. anyOf[1] (Value): string. When the cancellation was
     * requested. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "requested_at"?: ((string) | (null));
    /**
     * Who asked to cancel: buyer, merchant, or integration. Merchant credentials can set the
     * attribution with initiated_by; customer sessions always record buyer. Value enum: "buyer",
     * "merchant", "integration". anyOf[1] (Value): string. Who asked to cancel: buyer, merchant,
     * or integration. Merchant credentials can set the attribution with initiated_by; customer
     * sessions always record buyer. Value enum: "buyer", "merchant", "integration". anyOf[2]
     * (Value): null.
     */
    "requested_by"?: (("buyer" | "merchant" | "integration" | (string & {})) | (null));
};
