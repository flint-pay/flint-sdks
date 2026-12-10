import type {
    SubscriptionQuantityChangeLineItemRequest,
    SubscriptionQuantityChangeLineItemRequestInput,
    SubscriptionPromotionRequest,
    SubscriptionServiceLocationRequest,
    SubscriptionPromotionRequestInput,
    SubscriptionServiceLocationRequestInput
} from './types-78.js';
import type {
    MetadataMap,
    MetadataRequestInput,
    MoneyValue,
    MerchantWebhookEnvelope,
    MoneyValuePreviousAttributes,
    MoneyValueInput
} from './types-48.js';
import type { PlatformFeeRuleRequest, PlatformFeeRuleRequestInput } from './types-61.js';
import type {
    SubscriptionBillingScheduleRequest,
    SubscriptionBillingStartRequest,
    SubscriptionBillingScheduleRequestInput,
    SubscriptionBillingStartRequestInput
} from './types-75.js';
import type {
    SubscriptionDeliveryRequest,
    SubscriptionEndAfterRequest,
    SubscriptionGiftRecipientRequest,
    SubscriptionDeliveryRequestInput,
    SubscriptionEndAfterRequestInput,
    SubscriptionGiftRecipientRequestInput
} from './types-76.js';
import type {
    SubscriptionTaxRequest,
    SubscriptionTermsRequest,
    SubscriptionTaxRequestInput,
    SubscriptionTermsRequestInput,
    TaxCalculationCallbackConfiguration,
    TaxCalculationCallbackConfigurationRequestInput
} from './types-79.js';
import type { WebhookSigningMethod, WebhookSigningMethodInput } from './types-85.js';
import type { WorkloadIdentityClaimConditionRequest, WorkloadIdentityClaimConditionRequestInput } from './types-86.js';
import type { CredentialProvider } from '../runtime.js';
import type { ExpandedInvoiceSummary, ExpandedInvoiceSummaryPreviousAttributes } from './types-28.js';
import type {
    TaxCurrencyConversion,
    TaxIdentity,
    TaxCurrencyConversionPreviousAttributes,
    TaxIdentityPreviousAttributes,
    TaxJurisdiction,
    TaxJurisdictionPreviousAttributes
} from './types-80.js';
import type { PartnerWebhookEnvelope } from './types-55.js';
import type { ResponseMeta } from './types-68.js';
import type { Invoice } from './types-37.js';
import type { CreditNoteTaxBreakdownPreviousAttributes, CreditNoteTaxBreakdownPercentage } from './types-17.js';
/** The `quantity_change` variant of `CreateSubscriptionPreviewRequest`. */
export type CreateSubscriptionPreviewRequestQuantityChange = {
    /**
     * Charge the prorated difference now while keeping the period and anchor. Value enum:
     * "prorated_now".
     */
    "billing_starts": "prorated_now" | (string & {});
    /** Reject the request if the subscription version has changed. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * Quantities for existing subscription lines, with distinct IDs. Omitted lines keep their
     * quantities. line_items is required. minItems: 1. maxItems: 50. [] (Value): {@link
     * SubscriptionQuantityChangeLineItemRequest}. Quantity for an existing subscription line.
     */
    "line_items": Array<SubscriptionQuantityChangeLineItemRequest>;
    /** The kind of subscription pricing estimate to create. Value enum: "quantity_change". */
    "mode": "quantity_change" | (string & {});
    /**
     * The subscription whose quantities will change. minLength: 1. pattern:
     * ^sub_[0-9A-HJKMNP-TV-Z]{26}$. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id": string;
};
/** The `quantity_change` variant of `CreateSubscriptionPreviewRequest`. */
export type CreateSubscriptionPreviewRequestQuantityChangeInput = {
    /**
     * Charge the prorated difference now while keeping the period and anchor. Value enum:
     * "prorated_now".
     */
    "billing_starts": "prorated_now";
    /** Reject the request if the subscription version has changed. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * Quantities for existing subscription lines, with distinct IDs. Omitted lines keep their
     * quantities. line_items is required. minItems: 1. maxItems: 50. [] (Value): {@link
     * SubscriptionQuantityChangeLineItemRequestInput}. Quantity for an existing subscription line.
     */
    "line_items": Array<SubscriptionQuantityChangeLineItemRequestInput>;
    /** The kind of subscription pricing estimate to create. Value enum: "quantity_change". */
    "mode": "quantity_change";
    /**
     * The subscription whose quantities will change. minLength: 1. pattern:
     * ^sub_[0-9A-HJKMNP-TV-Z]{26}$. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id": string;
};
/** The request body for: Create subscription. */
export type CreateSubscriptionRequest = {
    /**
     * UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned
     * schedules. Format: int32. minimum: 1. maximum: 31.
     */
    "billing_anchor_day"?: number;
    /**
     * Who sets billing dates: `flint` computes each next billing date; `external` waits for you to
     * set `next_billing_at`. Omit it to use your subscription settings'
     * `default_billing_schedule_owner`. Who owns the billing schedule when creating a
     * subscription: Flint or an external system.
     */
    "billing_schedule"?: SubscriptionBillingScheduleRequest;
    /**
     * When billing begins. `immediate` starts now; `scheduled` starts at `starts_at` and charges
     * nothing before then; `imported` continues a period the buyer already paid elsewhere, from
     * `period_started_at`, without charging. Each type takes only its own fields. How billing
     * begins. Send exactly one closed tagged-union branch.
     */
    "billing_start": SubscriptionBillingStartRequest;
    /**
     * The customer to bill. The payment method must belong to this customer. minLength: 1.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /**
     * Delivery preference for the subscription's physical items: the delivery method, destination
     * and recipient. Subscription offers with physical lines require it. Omit it for a
     * subscription with nothing to deliver. The delivery preference to set on a subscription:
     * delivery method, type, destination, and recipient.
     */
    "delivery"?: SubscriptionDeliveryRequest;
    /**
     * Automatic end condition. Omit it to inherit the plan default; send null for no automatic
     * end. Imported subscriptions accept the same condition. anyOf[1] (Value): {@link
     * SubscriptionEndAfterRequest}. An automatic end condition to assign to a subscription,
     * measured by charged billing cycles or a local calendar date. anyOf[2] (Value): null.
     */
    "end_after"?: ((SubscriptionEndAfterRequest) | (null) | (unknown));
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Who receives the gift. customer_id stays the purchaser. Omit it or send null for a
     * subscription that isn't a gift. Imported subscriptions accept it too. anyOf[1] (Value):
     * {@link SubscriptionGiftRecipientRequest}. Who receives a gift subscription. Sending it
     * replaces the whole recipient. anyOf[2] (Value): null.
     */
    "gift_recipient"?: ((SubscriptionGiftRecipientRequest) | (null));
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataMap;
    /**
     * Saved payment method for renewals. Omit it to use the customer's default. A free trial
     * without an upfront charge or an imported paid period may start without either; other starts
     * require a card. An explicit method must belong to the customer, be active, and allow charges
     * without the buyer present. minLength: 1. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "payment_method_id"?: string;
    /**
     * The platform fee rule for the subscription. Only a partner app install token can set or
     * remove a platform fee rule. Replaced as a whole: send every field you want to keep.
     */
    "platform_fee_rule"?: PlatformFeeRuleRequest;
    /**
     * Promotions to attach with their current terms frozen. Duplicate promotions are invalid. An
     * offer's own promotion attaches automatically; listing it again returns already_applied.
     * maxItems: 5. uniqueItems: true. [] (Value): {@link SubscriptionPromotionRequest}. A
     * promotion to attach when creating or importing a subscription.
     */
    "promotions"?: Array<SubscriptionPromotionRequest>;
    /**
     * Prorate the first paid period to the next billing anchor. Requires `billing_anchor_day`, a
     * monthly or yearly interval, `billing_schedule.owner: flint`, and no shipping. Imported
     * billing starts are not allowed. Trials and scheduled starts prorate from their first paid
     * start; setup fees remain full. Default: false.
     */
    "prorate_first_period"?: boolean;
    /**
     * Where the service is performed, for a subscription to a service at a place. Send a saved
     * customer address or an inline address; Flint copies it. Where a subscription's service is
     * delivered: a saved customer address by ID, or a new address.
     */
    "service_location"?: SubscriptionServiceLocationRequest;
    /**
     * The tax the subscription's renewal, setup fee and plan change orders use. Omit it to follow
     * `tax.default_enabled` and `tax.default_calculation` from your settings. Replaced as a whole:
     * send every field you want to keep.
     */
    "tax"?: SubscriptionTaxRequest;
    /**
     * What the subscription bills for, from a subscription plan or from subscription offers,
     * selected by `type`. Subscription terms from either a subscription plan or subscription
     * offers, selected by `type`.
     */
    "terms": SubscriptionTermsRequest;
};
/** The request body for: Create subscription. */
export type CreateSubscriptionRequestInput = {
    /**
     * UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned
     * schedules. Format: int32. minimum: 1. maximum: 31.
     */
    "billing_anchor_day"?: number;
    /**
     * Who sets billing dates: `flint` computes each next billing date; `external` waits for you to
     * set `next_billing_at`. Omit it to use your subscription settings'
     * `default_billing_schedule_owner`. Who owns the billing schedule when creating a
     * subscription: Flint or an external system.
     */
    "billing_schedule"?: SubscriptionBillingScheduleRequestInput;
    /**
     * When billing begins. `immediate` starts now; `scheduled` starts at `starts_at` and charges
     * nothing before then; `imported` continues a period the buyer already paid elsewhere, from
     * `period_started_at`, without charging. Each type takes only its own fields. How billing
     * begins. Send exactly one closed tagged-union branch.
     */
    "billing_start": SubscriptionBillingStartRequestInput;
    /**
     * The customer to bill. The payment method must belong to this customer. minLength: 1.
     * Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": string;
    /**
     * Delivery preference for the subscription's physical items: the delivery method, destination
     * and recipient. Subscription offers with physical lines require it. Omit it for a
     * subscription with nothing to deliver. The delivery preference to set on a subscription:
     * delivery method, type, destination, and recipient.
     */
    "delivery"?: SubscriptionDeliveryRequestInput;
    /**
     * Automatic end condition. Omit it to inherit the plan default; send null for no automatic
     * end. Imported subscriptions accept the same condition. anyOf[1] (Value): {@link
     * SubscriptionEndAfterRequestInput}. An automatic end condition to assign to a subscription,
     * measured by charged billing cycles or a local calendar date. anyOf[2] (Value): null.
     */
    "end_after"?: ((SubscriptionEndAfterRequestInput) | (null));
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Who receives the gift. customer_id stays the purchaser. Omit it or send null for a
     * subscription that isn't a gift. Imported subscriptions accept it too. anyOf[1] (Value):
     * {@link SubscriptionGiftRecipientRequestInput}. Who receives a gift subscription. Sending it
     * replaces the whole recipient. anyOf[2] (Value): null.
     */
    "gift_recipient"?: ((SubscriptionGiftRecipientRequestInput) | (null));
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataRequestInput;
    /**
     * Saved payment method for renewals. Omit it to use the customer's default. A free trial
     * without an upfront charge or an imported paid period may start without either; other starts
     * require a card. An explicit method must belong to the customer, be active, and allow charges
     * without the buyer present. minLength: 1. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "payment_method_id"?: string;
    /**
     * The platform fee rule for the subscription. Only a partner app install token can set or
     * remove a platform fee rule. Replaced as a whole: send every field you want to keep.
     */
    "platform_fee_rule"?: PlatformFeeRuleRequestInput;
    /**
     * Promotions to attach with their current terms frozen. Duplicate promotions are invalid. An
     * offer's own promotion attaches automatically; listing it again returns already_applied.
     * maxItems: 5. uniqueItems: true. [] (Value): {@link SubscriptionPromotionRequestInput}. A
     * promotion to attach when creating or importing a subscription.
     */
    "promotions"?: Array<SubscriptionPromotionRequestInput>;
    /**
     * Prorate the first paid period to the next billing anchor. Requires `billing_anchor_day`, a
     * monthly or yearly interval, `billing_schedule.owner: flint`, and no shipping. Imported
     * billing starts are not allowed. Trials and scheduled starts prorate from their first paid
     * start; setup fees remain full. Default: false.
     */
    "prorate_first_period"?: boolean;
    /**
     * Where the service is performed, for a subscription to a service at a place. Send a saved
     * customer address or an inline address; Flint copies it. Where a subscription's service is
     * delivered: a saved customer address by ID, or a new address.
     */
    "service_location"?: SubscriptionServiceLocationRequestInput;
    /**
     * The tax the subscription's renewal, setup fee and plan change orders use. Omit it to follow
     * `tax.default_enabled` and `tax.default_calculation` from your settings. Replaced as a whole:
     * send every field you want to keep.
     */
    "tax"?: SubscriptionTaxRequestInput;
    /**
     * What the subscription bills for, from a subscription plan or from subscription offers,
     * selected by `type`. Subscription terms from either a subscription plan or subscription
     * offers, selected by `type`.
     */
    "terms": SubscriptionTermsRequestInput;
};
/** Registers a phone that takes payments with Tap to Pay in your app. */
export type CreateTapToPayReaderRequest = {
    /**
     * The register, kiosk or phone the reader takes payments for. Needs `accounts.devices.read` as
     * well. When the device has a location, it must be the reader's. A device holds at most one
     * active Tap to Pay reader. minLength: 1. Example: "dev_01KEZF7C0051ZP8MZSGHP989F6".
     */
    "device_id"?: string;
    /**
     * An active location with a complete US address (`line1`, `city`, `state`, `postal_code`,
     * `country: US`). Stripe requires every reader to have one. minLength: 1. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id": string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataMap;
    /**
     * Your label for the reader. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * maxLength: 255.
     */
    "name": string;
    /** `tap_to_pay`. Value enum: "tap_to_pay". */
    "type": "tap_to_pay" | (string & {});
};
/** Registers a phone that takes payments with Tap to Pay in your app. */
export type CreateTapToPayReaderRequestInput = {
    /**
     * The register, kiosk or phone the reader takes payments for. Needs `accounts.devices.read` as
     * well. When the device has a location, it must be the reader's. A device holds at most one
     * active Tap to Pay reader. minLength: 1. Example: "dev_01KEZF7C0051ZP8MZSGHP989F6".
     */
    "device_id"?: string;
    /**
     * An active location with a complete US address (`line1`, `city`, `state`, `postal_code`,
     * `country: US`). Stripe requires every reader to have one. minLength: 1. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id": string;
    /**
     * Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved
     * for Flint, are not returned, and cannot be written through the public API. Caller-owned
     * key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs.
     * Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys
     * plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys
     * starting with flint_ are reserved for Flint. maxProperties: 50.
     */
    "metadata"?: MetadataRequestInput;
    /**
     * Your label for the reader. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * maxLength: 255.
     */
    "name": string;
    /** `tap_to_pay`. Value enum: "tap_to_pay". */
    "type": "tap_to_pay";
};
/** The request body for: Create a tax calculation callback. */
export type CreateTaxCalculationCallbackRequest = {
    /**
     * The endpoint URL and request limits. Only `url` is required. Settings for a tax calculation
     * callback: the endpoint `url` Flint calls, request timeout, request and response size limits,
     * and redirect policy.
     */
    "configuration": TaxCalculationCallbackConfiguration;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Your label for the callback, from 1 to 255 characters. Surrounding whitespace is trimmed
     * before length validation. A supplied value cannot be blank; use null where clearing is
     * supported. minLength: 1. maxLength: 255.
     */
    "name": string;
    /**
     * How Flint signs requests to your endpoint: `jwt` for a bearer JWT you verify with Flint's
     * public keys, `hmac` for a shared secret, or both. Defaults to `jwt`. minItems: 1.
     * uniqueItems: true. Default: ["jwt"]. [] enum: "jwt", "hmac". [] (Value): {@link
     * WebhookSigningMethod}. How Flint signs requests to this endpoint. Value enum: "jwt", "hmac".
     */
    "signing_methods"?: Array<WebhookSigningMethod>;
};
/** The request body for: Create a tax calculation callback. */
export type CreateTaxCalculationCallbackRequestInput = {
    /**
     * The endpoint URL and request limits. Only `url` is required. Settings for a tax calculation
     * callback: the endpoint `url` Flint calls, request timeout, request and response size limits,
     * and redirect policy.
     */
    "configuration": TaxCalculationCallbackConfigurationRequestInput;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Your label for the callback, from 1 to 255 characters. Surrounding whitespace is trimmed
     * before length validation. A supplied value cannot be blank; use null where clearing is
     * supported. minLength: 1. maxLength: 255.
     */
    "name": string;
    /**
     * How Flint signs requests to your endpoint: `jwt` for a bearer JWT you verify with Flint's
     * public keys, `hmac` for a shared secret, or both. Defaults to `jwt`. minItems: 1.
     * uniqueItems: true. Default: ["jwt"]. [] enum: "jwt", "hmac". [] (Value): {@link
     * WebhookSigningMethodInput}. How Flint signs requests to this endpoint. Value enum: "jwt",
     * "hmac".
     */
    "signing_methods"?: Array<WebhookSigningMethodInput>;
};
/**
 * Register a US state, Canadian federal GST/HST, Canadian provincial tax, EU non-Union OSS, or GB,
 * AU or NZ VAT or GST.
 */
export type CreateTaxRegistrationRequest = ({
    /**
     * Country of registration. Omit for US. Use EU for a non-Union OSS registration, which covers
     * all 27 member states. Uses ISO 3166-1 alpha-2 country codes. minLength: 2. maxLength: 2.
     * pattern: ^[A-Z]{2}$. Default: "US". Example: "US". Value enum: "US", "CA", "EU", "GB", "AU",
     * "NZ".
     */
    "country"?: "US" | "CA" | "EU" | "GB" | "AU" | "NZ" | (string & {});
    /**
     * Last day the registration applies, inclusive. Must be on or after start_date and today
     * (UTC). Send null to clear the end date before the registration has ended. Format: date.
     * minLength: 1. Example: "2026-08-02".
     */
    "end_date"?: string | null;
    /**
     * First day the registration applies, inclusive. Flint checks it against each sale's local
     * date. Status and validation use the UTC date. May be up to 365 days in the future. Format:
     * date. minLength: 1. Example: "2026-08-02".
     */
    "start_date": string;
    /**
     * US state code or DC. For CA, omit for federal GST/HST, or use BC, MB, QC or SK for
     * provincial tax. Omit for EU, GB, AU and NZ. Uses the US postal abbreviation from ISO
     * 3166-2:US (without the US- prefix). Value enum: "BC", "MB", "QC", "SK", "AL", "AK", "AZ",
     * "AR", "CA", "CO", "CT", "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA",
     * "ME", "MD", "MA", "MI", "MN", "MS", "MO", "NE", "NV", "NJ", "NM", "NY", "NC", "ND", "OH",
     * "OK", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY".
     */
    "state"?: "BC"
        | "MB"
        | "QC"
        | "SK"
        | "AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "NE"
        | "NV"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY"
        | (string & {});
});
/**
 * Register a US state, Canadian federal GST/HST, Canadian provincial tax, EU non-Union OSS, or GB,
 * AU or NZ VAT or GST.
 */
export type CreateTaxRegistrationRequestInput = ({
    /**
     * Country of registration. Omit for US. Use EU for a non-Union OSS registration, which covers
     * all 27 member states. Uses ISO 3166-1 alpha-2 country codes. minLength: 2. maxLength: 2.
     * pattern: ^[A-Z]{2}$. Default: "US". Example: "US". Value enum: "US", "CA", "EU", "GB", "AU",
     * "NZ".
     */
    "country"?: "US" | "CA" | "EU" | "GB" | "AU" | "NZ";
    /**
     * Last day the registration applies, inclusive. Must be on or after start_date and today
     * (UTC). Send null to clear the end date before the registration has ended. Format: date.
     * minLength: 1. Example: "2026-08-02".
     */
    "end_date"?: string | null;
    /**
     * Seller's tax registration number as issued: letters and digits with optional spaces,
     * hyphens, periods or slashes. The original format is stored; separators are omitted when
     * confirming with the tax account. For EU, the non-Union OSS number: EU followed by nine
     * digits. Write-only; responses return only its last four characters. minLength: 1. maxLength:
     * 255.
     */
    "registration_number": string;
    /**
     * First day the registration applies, inclusive. Flint checks it against each sale's local
     * date. Status and validation use the UTC date. May be up to 365 days in the future. Format:
     * date. minLength: 1. Example: "2026-08-02".
     */
    "start_date": string;
    /**
     * US state code or DC. For CA, omit for federal GST/HST, or use BC, MB, QC or SK for
     * provincial tax. Omit for EU, GB, AU and NZ. Uses the US postal abbreviation from ISO
     * 3166-2:US (without the US- prefix). Value enum: "BC", "MB", "QC", "SK", "AL", "AK", "AZ",
     * "AR", "CA", "CO", "CT", "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA",
     * "ME", "MD", "MA", "MI", "MN", "MS", "MO", "NE", "NV", "NJ", "NM", "NY", "NC", "ND", "OH",
     * "OK", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY".
     */
    "state"?: "BC"
        | "MB"
        | "QC"
        | "SK"
        | "AL"
        | "AK"
        | "AZ"
        | "AR"
        | "CA"
        | "CO"
        | "CT"
        | "DC"
        | "FL"
        | "GA"
        | "HI"
        | "ID"
        | "IL"
        | "IN"
        | "IA"
        | "KS"
        | "KY"
        | "LA"
        | "ME"
        | "MD"
        | "MA"
        | "MI"
        | "MN"
        | "MS"
        | "MO"
        | "NE"
        | "NV"
        | "NJ"
        | "NM"
        | "NY"
        | "NC"
        | "ND"
        | "OH"
        | "OK"
        | "PA"
        | "RI"
        | "SC"
        | "SD"
        | "TN"
        | "TX"
        | "UT"
        | "VT"
        | "VA"
        | "WA"
        | "WV"
        | "WI"
        | "WY";
});
/** The request body for: Create a test clock. */
export type CreateTestClockRequest = {
    /**
     * The time the clock starts at. Defaults to now. It can be up to 5 years ahead, and no more
     * than an hour behind now, to allow for clock skew on your side. Fractional seconds are
     * truncated. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "frozen_at"?: string;
    /**
     * Your label for the test clock. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * maxLength: 255.
     */
    "name"?: string;
};
/** The request body for: Create a test clock. */
export type CreateTestClockRequestInput = {
    /**
     * The time the clock starts at. Defaults to now. It can be up to 5 years ahead, and no more
     * than an hour behind now, to allow for clock skew on your side. Fractional seconds are
     * truncated. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z".
     */
    "frozen_at"?: string | globalThis.Date;
    /**
     * Your label for the test clock. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * maxLength: 255.
     */
    "name"?: string;
};
/** The request body for: Create webhook delivery. */
export type CreateWebhookDeliveryRequest = {
    /** Your note explaining this action. minLength: 1. maxLength: 500. */
    "reason_message"?: string;
    /**
     * Active endpoint that currently subscribes to the event. minLength: 1. Example:
     * "whep_01KEZF7C006FXYTAJRZCGCBJTN".
     */
    "webhook_endpoint_id": string;
    /**
     * Retained webhook event to deliver. minLength: 1. Example: "whev_01KEZF7C00362MS3HV970TRZGS".
     */
    "webhook_event_id": string;
};
/** The request body for: Create webhook delivery. */
export type CreateWebhookDeliveryRequestInput = CreateWebhookDeliveryRequest;
/** The request body for: Create webhook endpoint. */
export type CreateWebhookEndpointRequest = ({
    /**
     * Set default to follow the merchant default, or a supported YYYY-MM-DD version to pin this
     * endpoint. Omission pins the API version this create request is served at (Flint-Version, or
     * the merchant default when the header is absent). Null is not accepted. minLength: 1.
     */
    "api_version"?: string;
    /**
     * Your description of this endpoint. `null` is the same as omitting the field. minLength: 1.
     * maxLength: 500.
     */
    "description"?: string;
    /**
     * Event types to deliver. Send ["*"] for every type the endpoint's event_sources deliver,
     * including types added later; * must be the only entry and is not available with
     * installed_merchants. At least one entry is required. Use only current event type names;
     * previous and removed names are rejected. Stored subscriptions map previous names permanently
     * and drop removed names on read. See the [changelog](/changelog). minItems: 1. [] (Value):
     * string. minLength: 1.
     */
    "enabled_events": Array<string>;
    /**
     * Event sources this endpoint receives. Defaults to merchant. Use partner_app for app
     * lifecycle events and installed_merchants for events from merchants that installed the
     * partner app. [] enum: "merchant", "partner_app", "installed_merchants". [] (Value): string.
     * Value enum: "merchant", "partner_app", "installed_merchants".
     */
    "event_sources"?: Array<"merchant" | "partner_app" | "installed_merchants" | (string & {})>;
    /**
     * Modes of installed-merchant events this endpoint receives. Required when event_sources
     * includes installed_merchants and omitted otherwise. Partner app lifecycle events are
     * delivered regardless of these modes. minItems: 1. maxItems: 2. uniqueItems: true. [] enum:
     * "test", "live". [] (Value): string. Value enum: "test", "live".
     */
    "installed_merchant_modes"?: Array<"test" | "live" | (string & {})>;
    /**
     * Partner app that owns partner_app or installed_merchants event sources. minLength: 1.
     * Example: "papp_01KEZF7C00Y8VMXYZ1GNPP3WHV".
     */
    "partner_app_id"?: string;
    /**
     * Links this endpoint to a connected app's install. Revoking the install, or its grant for
     * this endpoint's environment, deletes the endpoint. The install must be active and authorized
     * for this environment. Set only at creation; it never changes. Omit for an endpoint not tied
     * to an app. Endpoints created by a linked key are linked to the same install. At most 25
     * endpoints may link to one install in each environment. minLength: 1. pattern:
     * ^pinst_[0-9A-HJKMNP-TV-Z]{26}$. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
     */
    "partner_app_install_id"?: string;
    /**
     * Methods Flint uses to sign deliveries. Defaults to jwt. Including hmac issues a shared
     * secret returned once. minItems: 1. uniqueItems: true. Default: ["jwt"]. [] enum: "jwt",
     * "hmac". [] (Value): {@link WebhookSigningMethod}. How Flint signs requests to this endpoint.
     * Value enum: "jwt", "hmac".
     */
    "signing_methods"?: Array<WebhookSigningMethod>;
    /**
     * Whether this endpoint receives events. Defaults to active. Value enum: "active", "inactive".
     */
    "status"?: "active" | "inactive" | (string & {});
    /** Public HTTPS URL to receive webhook deliveries. minLength: 1. maxLength: 2048. */
    "url": string;
});
/** The request body for: Create webhook endpoint. */
export type CreateWebhookEndpointRequestInput = ({
    /**
     * Set default to follow the merchant default, or a supported YYYY-MM-DD version to pin this
     * endpoint. Omission pins the API version this create request is served at (Flint-Version, or
     * the merchant default when the header is absent). Null is not accepted. minLength: 1.
     */
    "api_version"?: string;
    /**
     * Your description of this endpoint. `null` is the same as omitting the field. minLength: 1.
     * maxLength: 500.
     */
    "description"?: string;
    /**
     * Event types to deliver. Send ["*"] for every type the endpoint's event_sources deliver,
     * including types added later; * must be the only entry and is not available with
     * installed_merchants. At least one entry is required. Use only current event type names;
     * previous and removed names are rejected. Stored subscriptions map previous names permanently
     * and drop removed names on read. See the [changelog](/changelog). minItems: 1. [] (Value):
     * string. minLength: 1.
     */
    "enabled_events": Array<string>;
    /**
     * Event sources this endpoint receives. Defaults to merchant. Use partner_app for app
     * lifecycle events and installed_merchants for events from merchants that installed the
     * partner app. [] enum: "merchant", "partner_app", "installed_merchants". [] (Value): string.
     * Value enum: "merchant", "partner_app", "installed_merchants".
     */
    "event_sources"?: Array<"merchant" | "partner_app" | "installed_merchants">;
    /**
     * Modes of installed-merchant events this endpoint receives. Required when event_sources
     * includes installed_merchants and omitted otherwise. Partner app lifecycle events are
     * delivered regardless of these modes. minItems: 1. maxItems: 2. uniqueItems: true. [] enum:
     * "test", "live". [] (Value): string. Value enum: "test", "live".
     */
    "installed_merchant_modes"?: Array<"test" | "live">;
    /**
     * Partner app that owns partner_app or installed_merchants event sources. minLength: 1.
     * Example: "papp_01KEZF7C00Y8VMXYZ1GNPP3WHV".
     */
    "partner_app_id"?: string;
    /**
     * Links this endpoint to a connected app's install. Revoking the install, or its grant for
     * this endpoint's environment, deletes the endpoint. The install must be active and authorized
     * for this environment. Set only at creation; it never changes. Omit for an endpoint not tied
     * to an app. Endpoints created by a linked key are linked to the same install. At most 25
     * endpoints may link to one install in each environment. minLength: 1. pattern:
     * ^pinst_[0-9A-HJKMNP-TV-Z]{26}$. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
     */
    "partner_app_install_id"?: string;
    /**
     * Methods Flint uses to sign deliveries. Defaults to jwt. Including hmac issues a shared
     * secret returned once. minItems: 1. uniqueItems: true. Default: ["jwt"]. [] enum: "jwt",
     * "hmac". [] (Value): {@link WebhookSigningMethodInput}. How Flint signs requests to this
     * endpoint. Value enum: "jwt", "hmac".
     */
    "signing_methods"?: Array<WebhookSigningMethodInput>;
    /**
     * Whether this endpoint receives events. Defaults to active. Value enum: "active", "inactive".
     */
    "status"?: "active" | "inactive";
    /** Public HTTPS URL to receive webhook deliveries. minLength: 1. maxLength: 2048. */
    "url": string;
});
/** The request body for: Create webhook test event. */
export type CreateWebhookTestEventRequest = {
    /**
     * Current event type to send. merchant delivers merchant events; partner_app delivers partner
     * lifecycle events; installed_merchants delivers merchant events permitted by the install read
     * scopes. The event catalog lists event_sources for each type. Value enum: "api_key.created",
     * "api_key.revoked", "api_key.updated", "balance.updated", "balance_transaction.created",
     * "balance_transaction.updated", "bundle.archived", "bundle.created", "bundle.updated",
     * "category.created", "category.deleted", "category.updated", "checkout_session.closed",
     * "checkout_session.created", "checkout_session.expired", "checkout_session.invalidated",
     * "checkout_session.paid", "checkout_session.partially_paid", "checkout_session.placed",
     * "checkout_session.updated", "credit_note.balance_updated", "credit_note.created",
     * "credit_note.issued", "credit_note.updated", "credit_note.voided",
     * "credit_note_allocation.created", "credit_note_allocation.reversed",
     * "custom_domain.archived", "custom_domain.updated", "customer.created", "customer.deleted",
     * "customer.updated", "customer_deletion_request.completed",
     * "customer_deletion_request.created", "customer_deletion_request.failed",
     * "customer_deletion_request.processing", "customer_deletion_request.rejected",
     * "customer_email_preferences.updated", "delivery_location_set.archived",
     * "delivery_location_set.created", "delivery_location_set.updated",
     * "delivery_method.activated", "delivery_method.archived", "delivery_method.created",
     * "delivery_method.deactivated", "delivery_method.updated", "delivery_profile.archived",
     * "delivery_profile.created", "delivery_profile.updated", "delivery_rate_callback.activated",
     * "delivery_rate_callback.archived", "delivery_rate_callback.created",
     * "delivery_rate_callback.deactivated", "delivery_rate_callback.updated",
     * "delivery_revocation.created", "delivery_selection.committed", "delivery_zone.archived",
     * "delivery_zone.created", "delivery_zone.updated", "dispute.created",
     * "dispute.inquiry_closed", "dispute.lost", "dispute.needs_response", "dispute.prevented",
     * "dispute.updated", "dispute.won", "environment_grant.created", "environment_grant.revoked",
     * "environment_grant.updated", "fraud_warning.created", "fraud_warning.updated",
     * "fulfillment.canceled", "fulfillment.completed", "fulfillment.created",
     * "fulfillment.failed", "fulfillment.updated", "fulfillment_event.created",
     * "gift_card.created", "gift_card.updated", "gift_card_import_allowance.canceled",
     * "gift_card_import_allowance.created", "gift_card_import_allowance.expired",
     * "gift_card_import_allowance.used_up", "gift_card_load.created", "gift_card_load.updated",
     * "gift_card_notification.created", "gift_card_notification.updated",
     * "gift_card_redemption.created", "gift_card_redemption.updated",
     * "gift_card_transaction.created", "import.canceled", "import.completed",
     * "inventory_count.applied", "inventory_count.updated", "inventory_level.shortage_detected",
     * "inventory_level.updated", "inventory_receipt.created",
     * "inventory_reservation.action_required", "inventory_reservation.at_risk",
     * "inventory_reservation.closed", "inventory_reservation.committed",
     * "inventory_reservation.consumed", "inventory_reservation.created",
     * "inventory_reservation.hold_expired", "inventory_reservation.released",
     * "inventory_reservation.updated", "inventory_transfer.closed", "inventory_transfer.departed",
     * "inventory_transfer.lost", "inventory_transfer.received", "inventory_transfer.returned",
     * "inventory_transfer.updated", "invoice.collection_block_resolved",
     * "invoice.collection_blocked", "invoice.created", "invoice.credited", "invoice.issue_failed",
     * "invoice.issued", "invoice.late_fee_assessed", "invoice.late_fee_due",
     * "invoice.late_fee_waived", "invoice.marked_uncollectible", "invoice.overdue",
     * "invoice.paid", "invoice.partially_paid", "invoice.partially_refunded", "invoice.refunded",
     * "invoice.reminder_due", "invoice.reopened", "invoice.sent", "invoice.updated",
     * "invoice.voided", "invoice_delivery_attempt.failed", "invoice_delivery_attempt.sent",
     * "invoice_delivery_attempt.suppressed", "invoice_manual_payment.created",
     * "invoice_manual_payment.reversed", "invoice_payment_attempt.canceled",
     * "invoice_payment_attempt.expired", "invoice_payment_attempt.failed",
     * "invoice_payment_attempt.processing", "invoice_payment_attempt.succeeded",
     * "license_key.created", "license_key.disabled", "license_key.expired", "license_key.updated",
     * "license_key_activation.created", "license_key_activation.released",
     * "license_key_pool.archived", "license_key_pool.created", "license_key_pool.low_stock",
     * "license_key_pool.out_of_stock", "license_key_pool.updated", "loyalty_account.archived",
     * "loyalty_account.created", "loyalty_account.updated", "loyalty_program.archived",
     * "loyalty_program.created", "loyalty_program.updated", "loyalty_reward.archived",
     * "loyalty_reward.created", "loyalty_reward.updated", "loyalty_transaction.created",
     * "merchant.readiness_updated", "merchant.updated", "merchant_billing_balance.updated",
     * "merchant_billing_invoice.issued", "merchant_billing_invoice.updated",
     * "modifier_group.archived", "modifier_group.created", "modifier_group.updated",
     * "modifier_set.archived", "modifier_set.created", "modifier_set.updated", "order.closed",
     * "order.created", "order.inventory_exception_created", "order.inventory_exception_resolved",
     * "order.paid", "order.partially_paid", "order.partially_refunded", "order.placed_on_account",
     * "order.refunded", "order.updated", "order_edit.canceled", "order_edit.completed",
     * "order_edit.created", "order_edit.updated", "package.created", "package.updated",
     * "partner_app.platform_approved", "partner_app.platform_limited",
     * "partner_app.platform_rejected", "partner_app.updated", "partner_app_install.created",
     * "partner_app_install.permissions_updated", "partner_app_install.revoked",
     * "partner_app_install.updated", "payment_intent.authorization_expiring",
     * "payment_intent.canceled", "payment_intent.created", "payment_intent.expired",
     * "payment_intent.fulfillment_hold_updated", "payment_intent.payment_failed",
     * "payment_intent.processing", "payment_intent.requires_action",
     * "payment_intent.requires_capture", "payment_intent.succeeded", "payment_intent.updated",
     * "payment_link.created", "payment_link.updated", "payment_method.activated",
     * "payment_method.archived", "payment_method.failed", "payment_method.updated",
     * "payment_review.closed", "payment_review.opened", "payment_review.reopened",
     * "payment_split.canceled", "payment_split.created", "payment_split.failed",
     * "payment_split.succeeded", "payment_split.updated", "payout.canceled", "payout.created",
     * "payout.failed", "payout.reversed", "payout.succeeded", "payout.updated",
     * "payout_destination.archived", "payout_destination.created", "payout_destination.disabled",
     * "payout_destination.updated", "payout_settings.updated", "platform_fee.canceled",
     * "platform_fee.created", "platform_fee.succeeded", "platform_fee.updated",
     * "platform_fee_payout.created", "platform_fee_payout.failed",
     * "platform_fee_payout.succeeded", "price_list.archived", "price_list.created",
     * "price_list.updated", "product.archived", "product.created", "product.updated",
     * "product_variant.archived", "product_variant.created", "product_variant.updated",
     * "promotion.archived", "promotion.created", "promotion.updated", "promotion_code.archived",
     * "promotion_code.created", "promotion_code.updated", "reader.archived", "reader.created",
     * "reader.updated", "refund.created", "refund.failed", "refund.partially_succeeded",
     * "refund.succeeded", "refund.updated", "report.failed", "report.succeeded",
     * "return.canceled", "return.completed", "return.created", "return.decision_recorded",
     * "return.reopened", "return.updated", "return_disposition.created",
     * "return_disposition.updated", "return_inspection.acceptance_decided",
     * "return_inspection.created", "return_inspection.superseded", "return_receipt.created",
     * "return_receipt.superseded", "return_receipt.verified", "return_resolution.created",
     * "return_resolution.updated", "shipment.created", "shipment.updated", "shop.archived",
     * "shop.created", "shop.updated", "subscription.activated", "subscription.canceled",
     * "subscription.cancellation_scheduled", "subscription.created", "subscription.cycle_skipped",
     * "subscription.delivery_action_required", "subscription.delivery_pause_upcoming",
     * "subscription.delivery_updated", "subscription.dunning_exhausted",
     * "subscription.end_upcoming", "subscription.past_due", "subscription.paused",
     * "subscription.payment_succeeded", "subscription.plan_change_canceled",
     * "subscription.plan_change_scheduled", "subscription.plan_changed",
     * "subscription.reactivated", "subscription.renewal_upcoming", "subscription.resumed",
     * "subscription.trial_ending", "subscription.updated",
     * "subscription_delivery_migration.completed", "subscription_payment_retry.created",
     * "subscription_payment_retry.failed", "subscription_payment_retry.succeeded",
     * "tax_calculation_callback.activated", "tax_calculation_callback.archived",
     * "tax_calculation_callback.created", "tax_calculation_callback.deactivated",
     * "tax_calculation_callback.updated", "tax_connection.updated", "test_clock.advancing",
     * "test_clock.archived", "test_clock.created", "test_clock.failed", "test_clock.ready",
     * "ticket.checked_in", "ticket.created", "ticket.updated", "ticket.voided".
     */
    "event_type": "api_key.created"
        | "api_key.revoked"
        | "api_key.updated"
        | "balance.updated"
        | "balance_transaction.created"
        | "balance_transaction.updated"
        | "bundle.archived"
        | "bundle.created"
        | "bundle.updated"
        | "category.created"
        | "category.deleted"
        | "category.updated"
        | "checkout_session.closed"
        | "checkout_session.created"
        | "checkout_session.expired"
        | "checkout_session.invalidated"
        | "checkout_session.paid"
        | "checkout_session.partially_paid"
        | "checkout_session.placed"
        | "checkout_session.updated"
        | "credit_note.balance_updated"
        | "credit_note.created"
        | "credit_note.issued"
        | "credit_note.updated"
        | "credit_note.voided"
        | "credit_note_allocation.created"
        | "credit_note_allocation.reversed"
        | "custom_domain.archived"
        | "custom_domain.updated"
        | "customer.created"
        | "customer.deleted"
        | "customer.updated"
        | "customer_deletion_request.completed"
        | "customer_deletion_request.created"
        | "customer_deletion_request.failed"
        | "customer_deletion_request.processing"
        | "customer_deletion_request.rejected"
        | "customer_email_preferences.updated"
        | "delivery_location_set.archived"
        | "delivery_location_set.created"
        | "delivery_location_set.updated"
        | "delivery_method.activated"
        | "delivery_method.archived"
        | "delivery_method.created"
        | "delivery_method.deactivated"
        | "delivery_method.updated"
        | "delivery_profile.archived"
        | "delivery_profile.created"
        | "delivery_profile.updated"
        | "delivery_rate_callback.activated"
        | "delivery_rate_callback.archived"
        | "delivery_rate_callback.created"
        | "delivery_rate_callback.deactivated"
        | "delivery_rate_callback.updated"
        | "delivery_revocation.created"
        | "delivery_selection.committed"
        | "delivery_zone.archived"
        | "delivery_zone.created"
        | "delivery_zone.updated"
        | "dispute.created"
        | "dispute.inquiry_closed"
        | "dispute.lost"
        | "dispute.needs_response"
        | "dispute.prevented"
        | "dispute.updated"
        | "dispute.won"
        | "environment_grant.created"
        | "environment_grant.revoked"
        | "environment_grant.updated"
        | "fraud_warning.created"
        | "fraud_warning.updated"
        | "fulfillment.canceled"
        | "fulfillment.completed"
        | "fulfillment.created"
        | "fulfillment.failed"
        | "fulfillment.updated"
        | "fulfillment_event.created"
        | "gift_card.created"
        | "gift_card.updated"
        | "gift_card_import_allowance.canceled"
        | "gift_card_import_allowance.created"
        | "gift_card_import_allowance.expired"
        | "gift_card_import_allowance.used_up"
        | "gift_card_load.created"
        | "gift_card_load.updated"
        | "gift_card_notification.created"
        | "gift_card_notification.updated"
        | "gift_card_redemption.created"
        | "gift_card_redemption.updated"
        | "gift_card_transaction.created"
        | "import.canceled"
        | "import.completed"
        | "inventory_count.applied"
        | "inventory_count.updated"
        | "inventory_level.shortage_detected"
        | "inventory_level.updated"
        | "inventory_receipt.created"
        | "inventory_reservation.action_required"
        | "inventory_reservation.at_risk"
        | "inventory_reservation.closed"
        | "inventory_reservation.committed"
        | "inventory_reservation.consumed"
        | "inventory_reservation.created"
        | "inventory_reservation.hold_expired"
        | "inventory_reservation.released"
        | "inventory_reservation.updated"
        | "inventory_transfer.closed"
        | "inventory_transfer.departed"
        | "inventory_transfer.lost"
        | "inventory_transfer.received"
        | "inventory_transfer.returned"
        | "inventory_transfer.updated"
        | "invoice.collection_block_resolved"
        | "invoice.collection_blocked"
        | "invoice.created"
        | "invoice.credited"
        | "invoice.issue_failed"
        | "invoice.issued"
        | "invoice.late_fee_assessed"
        | "invoice.late_fee_due"
        | "invoice.late_fee_waived"
        | "invoice.marked_uncollectible"
        | "invoice.overdue"
        | "invoice.paid"
        | "invoice.partially_paid"
        | "invoice.partially_refunded"
        | "invoice.refunded"
        | "invoice.reminder_due"
        | "invoice.reopened"
        | "invoice.sent"
        | "invoice.updated"
        | "invoice.voided"
        | "invoice_delivery_attempt.failed"
        | "invoice_delivery_attempt.sent"
        | "invoice_delivery_attempt.suppressed"
        | "invoice_manual_payment.created"
        | "invoice_manual_payment.reversed"
        | "invoice_payment_attempt.canceled"
        | "invoice_payment_attempt.expired"
        | "invoice_payment_attempt.failed"
        | "invoice_payment_attempt.processing"
        | "invoice_payment_attempt.succeeded"
        | "license_key.created"
        | "license_key.disabled"
        | "license_key.expired"
        | "license_key.updated"
        | "license_key_activation.created"
        | "license_key_activation.released"
        | "license_key_pool.archived"
        | "license_key_pool.created"
        | "license_key_pool.low_stock"
        | "license_key_pool.out_of_stock"
        | "license_key_pool.updated"
        | "loyalty_account.archived"
        | "loyalty_account.created"
        | "loyalty_account.updated"
        | "loyalty_program.archived"
        | "loyalty_program.created"
        | "loyalty_program.updated"
        | "loyalty_reward.archived"
        | "loyalty_reward.created"
        | "loyalty_reward.updated"
        | "loyalty_transaction.created"
        | "merchant.readiness_updated"
        | "merchant.updated"
        | "merchant_billing_balance.updated"
        | "merchant_billing_invoice.issued"
        | "merchant_billing_invoice.updated"
        | "modifier_group.archived"
        | "modifier_group.created"
        | "modifier_group.updated"
        | "modifier_set.archived"
        | "modifier_set.created"
        | "modifier_set.updated"
        | "order.closed"
        | "order.created"
        | "order.inventory_exception_created"
        | "order.inventory_exception_resolved"
        | "order.paid"
        | "order.partially_paid"
        | "order.partially_refunded"
        | "order.placed_on_account"
        | "order.refunded"
        | "order.updated"
        | "order_edit.canceled"
        | "order_edit.completed"
        | "order_edit.created"
        | "order_edit.updated"
        | "package.created"
        | "package.updated"
        | "partner_app.platform_approved"
        | "partner_app.platform_limited"
        | "partner_app.platform_rejected"
        | "partner_app.updated"
        | "partner_app_install.created"
        | "partner_app_install.permissions_updated"
        | "partner_app_install.revoked"
        | "partner_app_install.updated"
        | "payment_intent.authorization_expiring"
        | "payment_intent.canceled"
        | "payment_intent.created"
        | "payment_intent.expired"
        | "payment_intent.fulfillment_hold_updated"
        | "payment_intent.payment_failed"
        | "payment_intent.processing"
        | "payment_intent.requires_action"
        | "payment_intent.requires_capture"
        | "payment_intent.succeeded"
        | "payment_intent.updated"
        | "payment_link.created"
        | "payment_link.updated"
        | "payment_method.activated"
        | "payment_method.archived"
        | "payment_method.failed"
        | "payment_method.updated"
        | "payment_review.closed"
        | "payment_review.opened"
        | "payment_review.reopened"
        | "payment_split.canceled"
        | "payment_split.created"
        | "payment_split.failed"
        | "payment_split.succeeded"
        | "payment_split.updated"
        | "payout.canceled"
        | "payout.created"
        | "payout.failed"
        | "payout.reversed"
        | "payout.succeeded"
        | "payout.updated"
        | "payout_destination.archived"
        | "payout_destination.created"
        | "payout_destination.disabled"
        | "payout_destination.updated"
        | "payout_settings.updated"
        | "platform_fee.canceled"
        | "platform_fee.created"
        | "platform_fee.succeeded"
        | "platform_fee.updated"
        | "platform_fee_payout.created"
        | "platform_fee_payout.failed"
        | "platform_fee_payout.succeeded"
        | "price_list.archived"
        | "price_list.created"
        | "price_list.updated"
        | "product.archived"
        | "product.created"
        | "product.updated"
        | "product_variant.archived"
        | "product_variant.created"
        | "product_variant.updated"
        | "promotion.archived"
        | "promotion.created"
        | "promotion.updated"
        | "promotion_code.archived"
        | "promotion_code.created"
        | "promotion_code.updated"
        | "reader.archived"
        | "reader.created"
        | "reader.updated"
        | "refund.created"
        | "refund.failed"
        | "refund.partially_succeeded"
        | "refund.succeeded"
        | "refund.updated"
        | "report.failed"
        | "report.succeeded"
        | "return.canceled"
        | "return.completed"
        | "return.created"
        | "return.decision_recorded"
        | "return.reopened"
        | "return.updated"
        | "return_disposition.created"
        | "return_disposition.updated"
        | "return_inspection.acceptance_decided"
        | "return_inspection.created"
        | "return_inspection.superseded"
        | "return_receipt.created"
        | "return_receipt.superseded"
        | "return_receipt.verified"
        | "return_resolution.created"
        | "return_resolution.updated"
        | "shipment.created"
        | "shipment.updated"
        | "shop.archived"
        | "shop.created"
        | "shop.updated"
        | "subscription.activated"
        | "subscription.canceled"
        | "subscription.cancellation_scheduled"
        | "subscription.created"
        | "subscription.cycle_skipped"
        | "subscription.delivery_action_required"
        | "subscription.delivery_pause_upcoming"
        | "subscription.delivery_updated"
        | "subscription.dunning_exhausted"
        | "subscription.end_upcoming"
        | "subscription.past_due"
        | "subscription.paused"
        | "subscription.payment_succeeded"
        | "subscription.plan_change_canceled"
        | "subscription.plan_change_scheduled"
        | "subscription.plan_changed"
        | "subscription.reactivated"
        | "subscription.renewal_upcoming"
        | "subscription.resumed"
        | "subscription.trial_ending"
        | "subscription.updated"
        | "subscription_delivery_migration.completed"
        | "subscription_payment_retry.created"
        | "subscription_payment_retry.failed"
        | "subscription_payment_retry.succeeded"
        | "tax_calculation_callback.activated"
        | "tax_calculation_callback.archived"
        | "tax_calculation_callback.created"
        | "tax_calculation_callback.deactivated"
        | "tax_calculation_callback.updated"
        | "tax_connection.updated"
        | "test_clock.advancing"
        | "test_clock.archived"
        | "test_clock.created"
        | "test_clock.failed"
        | "test_clock.ready"
        | "ticket.checked_in"
        | "ticket.created"
        | "ticket.updated"
        | "ticket.voided"
        | (string & {});
};
/** The request body for: Create webhook test event. */
export type CreateWebhookTestEventRequestInput = {
    /**
     * Current event type to send. merchant delivers merchant events; partner_app delivers partner
     * lifecycle events; installed_merchants delivers merchant events permitted by the install read
     * scopes. The event catalog lists event_sources for each type. Value enum: "api_key.created",
     * "api_key.revoked", "api_key.updated", "balance.updated", "balance_transaction.created",
     * "balance_transaction.updated", "bundle.archived", "bundle.created", "bundle.updated",
     * "category.created", "category.deleted", "category.updated", "checkout_session.closed",
     * "checkout_session.created", "checkout_session.expired", "checkout_session.invalidated",
     * "checkout_session.paid", "checkout_session.partially_paid", "checkout_session.placed",
     * "checkout_session.updated", "credit_note.balance_updated", "credit_note.created",
     * "credit_note.issued", "credit_note.updated", "credit_note.voided",
     * "credit_note_allocation.created", "credit_note_allocation.reversed",
     * "custom_domain.archived", "custom_domain.updated", "customer.created", "customer.deleted",
     * "customer.updated", "customer_deletion_request.completed",
     * "customer_deletion_request.created", "customer_deletion_request.failed",
     * "customer_deletion_request.processing", "customer_deletion_request.rejected",
     * "customer_email_preferences.updated", "delivery_location_set.archived",
     * "delivery_location_set.created", "delivery_location_set.updated",
     * "delivery_method.activated", "delivery_method.archived", "delivery_method.created",
     * "delivery_method.deactivated", "delivery_method.updated", "delivery_profile.archived",
     * "delivery_profile.created", "delivery_profile.updated", "delivery_rate_callback.activated",
     * "delivery_rate_callback.archived", "delivery_rate_callback.created",
     * "delivery_rate_callback.deactivated", "delivery_rate_callback.updated",
     * "delivery_revocation.created", "delivery_selection.committed", "delivery_zone.archived",
     * "delivery_zone.created", "delivery_zone.updated", "dispute.created",
     * "dispute.inquiry_closed", "dispute.lost", "dispute.needs_response", "dispute.prevented",
     * "dispute.updated", "dispute.won", "environment_grant.created", "environment_grant.revoked",
     * "environment_grant.updated", "fraud_warning.created", "fraud_warning.updated",
     * "fulfillment.canceled", "fulfillment.completed", "fulfillment.created",
     * "fulfillment.failed", "fulfillment.updated", "fulfillment_event.created",
     * "gift_card.created", "gift_card.updated", "gift_card_import_allowance.canceled",
     * "gift_card_import_allowance.created", "gift_card_import_allowance.expired",
     * "gift_card_import_allowance.used_up", "gift_card_load.created", "gift_card_load.updated",
     * "gift_card_notification.created", "gift_card_notification.updated",
     * "gift_card_redemption.created", "gift_card_redemption.updated",
     * "gift_card_transaction.created", "import.canceled", "import.completed",
     * "inventory_count.applied", "inventory_count.updated", "inventory_level.shortage_detected",
     * "inventory_level.updated", "inventory_receipt.created",
     * "inventory_reservation.action_required", "inventory_reservation.at_risk",
     * "inventory_reservation.closed", "inventory_reservation.committed",
     * "inventory_reservation.consumed", "inventory_reservation.created",
     * "inventory_reservation.hold_expired", "inventory_reservation.released",
     * "inventory_reservation.updated", "inventory_transfer.closed", "inventory_transfer.departed",
     * "inventory_transfer.lost", "inventory_transfer.received", "inventory_transfer.returned",
     * "inventory_transfer.updated", "invoice.collection_block_resolved",
     * "invoice.collection_blocked", "invoice.created", "invoice.credited", "invoice.issue_failed",
     * "invoice.issued", "invoice.late_fee_assessed", "invoice.late_fee_due",
     * "invoice.late_fee_waived", "invoice.marked_uncollectible", "invoice.overdue",
     * "invoice.paid", "invoice.partially_paid", "invoice.partially_refunded", "invoice.refunded",
     * "invoice.reminder_due", "invoice.reopened", "invoice.sent", "invoice.updated",
     * "invoice.voided", "invoice_delivery_attempt.failed", "invoice_delivery_attempt.sent",
     * "invoice_delivery_attempt.suppressed", "invoice_manual_payment.created",
     * "invoice_manual_payment.reversed", "invoice_payment_attempt.canceled",
     * "invoice_payment_attempt.expired", "invoice_payment_attempt.failed",
     * "invoice_payment_attempt.processing", "invoice_payment_attempt.succeeded",
     * "license_key.created", "license_key.disabled", "license_key.expired", "license_key.updated",
     * "license_key_activation.created", "license_key_activation.released",
     * "license_key_pool.archived", "license_key_pool.created", "license_key_pool.low_stock",
     * "license_key_pool.out_of_stock", "license_key_pool.updated", "loyalty_account.archived",
     * "loyalty_account.created", "loyalty_account.updated", "loyalty_program.archived",
     * "loyalty_program.created", "loyalty_program.updated", "loyalty_reward.archived",
     * "loyalty_reward.created", "loyalty_reward.updated", "loyalty_transaction.created",
     * "merchant.readiness_updated", "merchant.updated", "merchant_billing_balance.updated",
     * "merchant_billing_invoice.issued", "merchant_billing_invoice.updated",
     * "modifier_group.archived", "modifier_group.created", "modifier_group.updated",
     * "modifier_set.archived", "modifier_set.created", "modifier_set.updated", "order.closed",
     * "order.created", "order.inventory_exception_created", "order.inventory_exception_resolved",
     * "order.paid", "order.partially_paid", "order.partially_refunded", "order.placed_on_account",
     * "order.refunded", "order.updated", "order_edit.canceled", "order_edit.completed",
     * "order_edit.created", "order_edit.updated", "package.created", "package.updated",
     * "partner_app.platform_approved", "partner_app.platform_limited",
     * "partner_app.platform_rejected", "partner_app.updated", "partner_app_install.created",
     * "partner_app_install.permissions_updated", "partner_app_install.revoked",
     * "partner_app_install.updated", "payment_intent.authorization_expiring",
     * "payment_intent.canceled", "payment_intent.created", "payment_intent.expired",
     * "payment_intent.fulfillment_hold_updated", "payment_intent.payment_failed",
     * "payment_intent.processing", "payment_intent.requires_action",
     * "payment_intent.requires_capture", "payment_intent.succeeded", "payment_intent.updated",
     * "payment_link.created", "payment_link.updated", "payment_method.activated",
     * "payment_method.archived", "payment_method.failed", "payment_method.updated",
     * "payment_review.closed", "payment_review.opened", "payment_review.reopened",
     * "payment_split.canceled", "payment_split.created", "payment_split.failed",
     * "payment_split.succeeded", "payment_split.updated", "payout.canceled", "payout.created",
     * "payout.failed", "payout.reversed", "payout.succeeded", "payout.updated",
     * "payout_destination.archived", "payout_destination.created", "payout_destination.disabled",
     * "payout_destination.updated", "payout_settings.updated", "platform_fee.canceled",
     * "platform_fee.created", "platform_fee.succeeded", "platform_fee.updated",
     * "platform_fee_payout.created", "platform_fee_payout.failed",
     * "platform_fee_payout.succeeded", "price_list.archived", "price_list.created",
     * "price_list.updated", "product.archived", "product.created", "product.updated",
     * "product_variant.archived", "product_variant.created", "product_variant.updated",
     * "promotion.archived", "promotion.created", "promotion.updated", "promotion_code.archived",
     * "promotion_code.created", "promotion_code.updated", "reader.archived", "reader.created",
     * "reader.updated", "refund.created", "refund.failed", "refund.partially_succeeded",
     * "refund.succeeded", "refund.updated", "report.failed", "report.succeeded",
     * "return.canceled", "return.completed", "return.created", "return.decision_recorded",
     * "return.reopened", "return.updated", "return_disposition.created",
     * "return_disposition.updated", "return_inspection.acceptance_decided",
     * "return_inspection.created", "return_inspection.superseded", "return_receipt.created",
     * "return_receipt.superseded", "return_receipt.verified", "return_resolution.created",
     * "return_resolution.updated", "shipment.created", "shipment.updated", "shop.archived",
     * "shop.created", "shop.updated", "subscription.activated", "subscription.canceled",
     * "subscription.cancellation_scheduled", "subscription.created", "subscription.cycle_skipped",
     * "subscription.delivery_action_required", "subscription.delivery_pause_upcoming",
     * "subscription.delivery_updated", "subscription.dunning_exhausted",
     * "subscription.end_upcoming", "subscription.past_due", "subscription.paused",
     * "subscription.payment_succeeded", "subscription.plan_change_canceled",
     * "subscription.plan_change_scheduled", "subscription.plan_changed",
     * "subscription.reactivated", "subscription.renewal_upcoming", "subscription.resumed",
     * "subscription.trial_ending", "subscription.updated",
     * "subscription_delivery_migration.completed", "subscription_payment_retry.created",
     * "subscription_payment_retry.failed", "subscription_payment_retry.succeeded",
     * "tax_calculation_callback.activated", "tax_calculation_callback.archived",
     * "tax_calculation_callback.created", "tax_calculation_callback.deactivated",
     * "tax_calculation_callback.updated", "tax_connection.updated", "test_clock.advancing",
     * "test_clock.archived", "test_clock.created", "test_clock.failed", "test_clock.ready",
     * "ticket.checked_in", "ticket.created", "ticket.updated", "ticket.voided".
     */
    "event_type": "api_key.created"
        | "api_key.revoked"
        | "api_key.updated"
        | "balance.updated"
        | "balance_transaction.created"
        | "balance_transaction.updated"
        | "bundle.archived"
        | "bundle.created"
        | "bundle.updated"
        | "category.created"
        | "category.deleted"
        | "category.updated"
        | "checkout_session.closed"
        | "checkout_session.created"
        | "checkout_session.expired"
        | "checkout_session.invalidated"
        | "checkout_session.paid"
        | "checkout_session.partially_paid"
        | "checkout_session.placed"
        | "checkout_session.updated"
        | "credit_note.balance_updated"
        | "credit_note.created"
        | "credit_note.issued"
        | "credit_note.updated"
        | "credit_note.voided"
        | "credit_note_allocation.created"
        | "credit_note_allocation.reversed"
        | "custom_domain.archived"
        | "custom_domain.updated"
        | "customer.created"
        | "customer.deleted"
        | "customer.updated"
        | "customer_deletion_request.completed"
        | "customer_deletion_request.created"
        | "customer_deletion_request.failed"
        | "customer_deletion_request.processing"
        | "customer_deletion_request.rejected"
        | "customer_email_preferences.updated"
        | "delivery_location_set.archived"
        | "delivery_location_set.created"
        | "delivery_location_set.updated"
        | "delivery_method.activated"
        | "delivery_method.archived"
        | "delivery_method.created"
        | "delivery_method.deactivated"
        | "delivery_method.updated"
        | "delivery_profile.archived"
        | "delivery_profile.created"
        | "delivery_profile.updated"
        | "delivery_rate_callback.activated"
        | "delivery_rate_callback.archived"
        | "delivery_rate_callback.created"
        | "delivery_rate_callback.deactivated"
        | "delivery_rate_callback.updated"
        | "delivery_revocation.created"
        | "delivery_selection.committed"
        | "delivery_zone.archived"
        | "delivery_zone.created"
        | "delivery_zone.updated"
        | "dispute.created"
        | "dispute.inquiry_closed"
        | "dispute.lost"
        | "dispute.needs_response"
        | "dispute.prevented"
        | "dispute.updated"
        | "dispute.won"
        | "environment_grant.created"
        | "environment_grant.revoked"
        | "environment_grant.updated"
        | "fraud_warning.created"
        | "fraud_warning.updated"
        | "fulfillment.canceled"
        | "fulfillment.completed"
        | "fulfillment.created"
        | "fulfillment.failed"
        | "fulfillment.updated"
        | "fulfillment_event.created"
        | "gift_card.created"
        | "gift_card.updated"
        | "gift_card_import_allowance.canceled"
        | "gift_card_import_allowance.created"
        | "gift_card_import_allowance.expired"
        | "gift_card_import_allowance.used_up"
        | "gift_card_load.created"
        | "gift_card_load.updated"
        | "gift_card_notification.created"
        | "gift_card_notification.updated"
        | "gift_card_redemption.created"
        | "gift_card_redemption.updated"
        | "gift_card_transaction.created"
        | "import.canceled"
        | "import.completed"
        | "inventory_count.applied"
        | "inventory_count.updated"
        | "inventory_level.shortage_detected"
        | "inventory_level.updated"
        | "inventory_receipt.created"
        | "inventory_reservation.action_required"
        | "inventory_reservation.at_risk"
        | "inventory_reservation.closed"
        | "inventory_reservation.committed"
        | "inventory_reservation.consumed"
        | "inventory_reservation.created"
        | "inventory_reservation.hold_expired"
        | "inventory_reservation.released"
        | "inventory_reservation.updated"
        | "inventory_transfer.closed"
        | "inventory_transfer.departed"
        | "inventory_transfer.lost"
        | "inventory_transfer.received"
        | "inventory_transfer.returned"
        | "inventory_transfer.updated"
        | "invoice.collection_block_resolved"
        | "invoice.collection_blocked"
        | "invoice.created"
        | "invoice.credited"
        | "invoice.issue_failed"
        | "invoice.issued"
        | "invoice.late_fee_assessed"
        | "invoice.late_fee_due"
        | "invoice.late_fee_waived"
        | "invoice.marked_uncollectible"
        | "invoice.overdue"
        | "invoice.paid"
        | "invoice.partially_paid"
        | "invoice.partially_refunded"
        | "invoice.refunded"
        | "invoice.reminder_due"
        | "invoice.reopened"
        | "invoice.sent"
        | "invoice.updated"
        | "invoice.voided"
        | "invoice_delivery_attempt.failed"
        | "invoice_delivery_attempt.sent"
        | "invoice_delivery_attempt.suppressed"
        | "invoice_manual_payment.created"
        | "invoice_manual_payment.reversed"
        | "invoice_payment_attempt.canceled"
        | "invoice_payment_attempt.expired"
        | "invoice_payment_attempt.failed"
        | "invoice_payment_attempt.processing"
        | "invoice_payment_attempt.succeeded"
        | "license_key.created"
        | "license_key.disabled"
        | "license_key.expired"
        | "license_key.updated"
        | "license_key_activation.created"
        | "license_key_activation.released"
        | "license_key_pool.archived"
        | "license_key_pool.created"
        | "license_key_pool.low_stock"
        | "license_key_pool.out_of_stock"
        | "license_key_pool.updated"
        | "loyalty_account.archived"
        | "loyalty_account.created"
        | "loyalty_account.updated"
        | "loyalty_program.archived"
        | "loyalty_program.created"
        | "loyalty_program.updated"
        | "loyalty_reward.archived"
        | "loyalty_reward.created"
        | "loyalty_reward.updated"
        | "loyalty_transaction.created"
        | "merchant.readiness_updated"
        | "merchant.updated"
        | "merchant_billing_balance.updated"
        | "merchant_billing_invoice.issued"
        | "merchant_billing_invoice.updated"
        | "modifier_group.archived"
        | "modifier_group.created"
        | "modifier_group.updated"
        | "modifier_set.archived"
        | "modifier_set.created"
        | "modifier_set.updated"
        | "order.closed"
        | "order.created"
        | "order.inventory_exception_created"
        | "order.inventory_exception_resolved"
        | "order.paid"
        | "order.partially_paid"
        | "order.partially_refunded"
        | "order.placed_on_account"
        | "order.refunded"
        | "order.updated"
        | "order_edit.canceled"
        | "order_edit.completed"
        | "order_edit.created"
        | "order_edit.updated"
        | "package.created"
        | "package.updated"
        | "partner_app.platform_approved"
        | "partner_app.platform_limited"
        | "partner_app.platform_rejected"
        | "partner_app.updated"
        | "partner_app_install.created"
        | "partner_app_install.permissions_updated"
        | "partner_app_install.revoked"
        | "partner_app_install.updated"
        | "payment_intent.authorization_expiring"
        | "payment_intent.canceled"
        | "payment_intent.created"
        | "payment_intent.expired"
        | "payment_intent.fulfillment_hold_updated"
        | "payment_intent.payment_failed"
        | "payment_intent.processing"
        | "payment_intent.requires_action"
        | "payment_intent.requires_capture"
        | "payment_intent.succeeded"
        | "payment_intent.updated"
        | "payment_link.created"
        | "payment_link.updated"
        | "payment_method.activated"
        | "payment_method.archived"
        | "payment_method.failed"
        | "payment_method.updated"
        | "payment_review.closed"
        | "payment_review.opened"
        | "payment_review.reopened"
        | "payment_split.canceled"
        | "payment_split.created"
        | "payment_split.failed"
        | "payment_split.succeeded"
        | "payment_split.updated"
        | "payout.canceled"
        | "payout.created"
        | "payout.failed"
        | "payout.reversed"
        | "payout.succeeded"
        | "payout.updated"
        | "payout_destination.archived"
        | "payout_destination.created"
        | "payout_destination.disabled"
        | "payout_destination.updated"
        | "payout_settings.updated"
        | "platform_fee.canceled"
        | "platform_fee.created"
        | "platform_fee.succeeded"
        | "platform_fee.updated"
        | "platform_fee_payout.created"
        | "platform_fee_payout.failed"
        | "platform_fee_payout.succeeded"
        | "price_list.archived"
        | "price_list.created"
        | "price_list.updated"
        | "product.archived"
        | "product.created"
        | "product.updated"
        | "product_variant.archived"
        | "product_variant.created"
        | "product_variant.updated"
        | "promotion.archived"
        | "promotion.created"
        | "promotion.updated"
        | "promotion_code.archived"
        | "promotion_code.created"
        | "promotion_code.updated"
        | "reader.archived"
        | "reader.created"
        | "reader.updated"
        | "refund.created"
        | "refund.failed"
        | "refund.partially_succeeded"
        | "refund.succeeded"
        | "refund.updated"
        | "report.failed"
        | "report.succeeded"
        | "return.canceled"
        | "return.completed"
        | "return.created"
        | "return.decision_recorded"
        | "return.reopened"
        | "return.updated"
        | "return_disposition.created"
        | "return_disposition.updated"
        | "return_inspection.acceptance_decided"
        | "return_inspection.created"
        | "return_inspection.superseded"
        | "return_receipt.created"
        | "return_receipt.superseded"
        | "return_receipt.verified"
        | "return_resolution.created"
        | "return_resolution.updated"
        | "shipment.created"
        | "shipment.updated"
        | "shop.archived"
        | "shop.created"
        | "shop.updated"
        | "subscription.activated"
        | "subscription.canceled"
        | "subscription.cancellation_scheduled"
        | "subscription.created"
        | "subscription.cycle_skipped"
        | "subscription.delivery_action_required"
        | "subscription.delivery_pause_upcoming"
        | "subscription.delivery_updated"
        | "subscription.dunning_exhausted"
        | "subscription.end_upcoming"
        | "subscription.past_due"
        | "subscription.paused"
        | "subscription.payment_succeeded"
        | "subscription.plan_change_canceled"
        | "subscription.plan_change_scheduled"
        | "subscription.plan_changed"
        | "subscription.reactivated"
        | "subscription.renewal_upcoming"
        | "subscription.resumed"
        | "subscription.trial_ending"
        | "subscription.updated"
        | "subscription_delivery_migration.completed"
        | "subscription_payment_retry.created"
        | "subscription_payment_retry.failed"
        | "subscription_payment_retry.succeeded"
        | "tax_calculation_callback.activated"
        | "tax_calculation_callback.archived"
        | "tax_calculation_callback.created"
        | "tax_calculation_callback.deactivated"
        | "tax_calculation_callback.updated"
        | "tax_connection.updated"
        | "test_clock.advancing"
        | "test_clock.archived"
        | "test_clock.created"
        | "test_clock.failed"
        | "test_clock.ready"
        | "ticket.checked_in"
        | "ticket.created"
        | "ticket.updated"
        | "ticket.voided";
};
/** The request body for: Create a workload identity. */
export type CreateWorkloadIdentityRequest = {
    /**
     * Immutable token audience. Defaults to Flint's configured issuer URL when omitted. minLength:
     * 1. maxLength: 255.
     */
    "audience"?: string;
    /**
     * Bounded value array, at most 10. Defaults to []. Any glob requires an exact claim condition;
     * shared issuers require tenant pinning. maxItems: 10. uniqueItems: true. [] (Value): {@link
     * WorkloadIdentityClaimConditionRequest}. A condition to match one top-level scalar claim in
     * the workload's identity token. Omitted match defaults to exact.
     */
    "claim_conditions"?: Array<WorkloadIdentityClaimConditionRequest>;
    /**
     * Immutable public HTTPS issuer with a DNS host, optional port 443, and no userinfo, query, or
     * fragment. Compared exactly. minLength: 1. maxLength: 255.
     */
    "issuer": string;
    /**
     * A label that helps you tell workload identities apart, 1 to 100 characters. Surrounding
     * whitespace is trimmed before length validation. A supplied value cannot be blank; use null
     * where clearing is supported. minLength: 1. maxLength: 100.
     */
    "name": string;
    /**
     * Complete scope set to grant. A Dashboard session needs fresh verification to grant scopes
     * outside this list: commerce.products.read, commerce.subscription_plans.read,
     * commerce.bundles.read, commerce.catalog.read. API credentials may grant only scopes they
     * hold in the same environment. Among API credentials, only full-access keys may grant these
     * scopes: accounts.api_keys.write, commerce.gift_cards.secrets.write,
     * accounts.workload_identities.write, commerce.license_keys.secrets.write. [] enum:
     * "accounts.api_keys.read", "accounts.api_keys.write", "accounts.devices.read",
     * "accounts.devices.write", "accounts.workload_identities.read",
     * "accounts.workload_identities.write", "analytics.read", "checkouts.checkout_sessions.read",
     * "checkouts.checkout_sessions.write", "checkouts.payment_links.read",
     * "checkouts.payment_links.write", "checkouts.shops.read", "checkouts.shops.write",
     * "commerce.bundles.read", "commerce.bundles.write", "commerce.catalog.read",
     * "commerce.catalog.write", "commerce.credit_notes.read", "commerce.credit_notes.write",
     * "commerce.delivery.read", "commerce.delivery.write",
     * "commerce.gift_cards.adjustments.write", "commerce.gift_cards.read",
     * "commerce.gift_cards.redemptions.write", "commerce.gift_cards.secrets.write",
     * "commerce.gift_cards.write", "commerce.inventory.allocation.write",
     * "commerce.inventory.policies.write", "commerce.inventory.read", "commerce.inventory.write",
     * "commerce.invoices.read", "commerce.invoices.write", "commerce.license_keys.read",
     * "commerce.license_keys.secrets.write", "commerce.license_keys.write",
     * "commerce.loyalty.points.write", "commerce.loyalty.read", "commerce.loyalty.write",
     * "commerce.orders.read", "commerce.orders.write", "commerce.products.read",
     * "commerce.products.write", "commerce.promotions.read", "commerce.promotions.write",
     * "commerce.refunds.read", "commerce.refunds.tax_overrides.write", "commerce.refunds.write",
     * "commerce.returns.operations.write", "commerce.returns.policies.write",
     * "commerce.returns.read", "commerce.returns.reasons.write",
     * "commerce.returns.resolutions.write", "commerce.returns.write",
     * "commerce.subscription_plans.read", "commerce.subscription_plans.write",
     * "commerce.subscriptions.read", "commerce.subscriptions.write", "commerce.tickets.read",
     * "commerce.tickets.write", "customers.read", "customers.sessions.write", "customers.write",
     * "developer.merchant_signups.read", "developer.merchant_signups.write",
     * "developer.partner_apps.read", "developer.partner_apps.write",
     * "developer.request_logs.read", "developer.request_logs.self.read",
     * "developer.resource_timelines.read", "developer.sandboxes.read",
     * "developer.sandboxes.write", "developer.test_clocks.read", "developer.test_clocks.write",
     * "merchant_billing.read", "merchants.account_sessions.write", "merchants.locations.read",
     * "merchants.locations.write", "merchants.onboarding.read", "merchants.onboarding.write",
     * "merchants.profile.read", "merchants.profile.write",
     * "money_movement.balance_transactions.read", "money_movement.balances.read",
     * "money_movement.payment_splits.read", "money_movement.payout_settings.read",
     * "money_movement.payout_settings.write", "money_movement.payouts.read",
     * "money_movement.payouts.write", "money_movement.platform_fees.read",
     * "payments.disputes.read", "payments.disputes.write", "payments.payment_intents.read",
     * "payments.payment_intents.write", "payments.payment_method_domains.read",
     * "payments.payment_method_domains.write", "payments.payment_methods.read",
     * "payments.payment_methods.write", "payments.readers.read", "payments.readers.write",
     * "reports.read", "reports.write", "risk.controls.write", "risk.read", "risk.reviews.write",
     * "settings.read", "settings.write", "webhooks.read", "webhooks.write". [] (Value): string.
     * Value enum: "accounts.api_keys.read", "accounts.api_keys.write", "accounts.devices.read",
     * "accounts.devices.write", "accounts.workload_identities.read",
     * "accounts.workload_identities.write", "analytics.read", "checkouts.checkout_sessions.read",
     * "checkouts.checkout_sessions.write", "checkouts.payment_links.read",
     * "checkouts.payment_links.write", "checkouts.shops.read", "checkouts.shops.write",
     * "commerce.bundles.read", "commerce.bundles.write", "commerce.catalog.read",
     * "commerce.catalog.write", "commerce.credit_notes.read", "commerce.credit_notes.write",
     * "commerce.delivery.read", "commerce.delivery.write",
     * "commerce.gift_cards.adjustments.write", "commerce.gift_cards.read",
     * "commerce.gift_cards.redemptions.write", "commerce.gift_cards.secrets.write",
     * "commerce.gift_cards.write", "commerce.inventory.allocation.write",
     * "commerce.inventory.policies.write", "commerce.inventory.read", "commerce.inventory.write",
     * "commerce.invoices.read", "commerce.invoices.write", "commerce.license_keys.read",
     * "commerce.license_keys.secrets.write", "commerce.license_keys.write",
     * "commerce.loyalty.points.write", "commerce.loyalty.read", "commerce.loyalty.write",
     * "commerce.orders.read", "commerce.orders.write", "commerce.products.read",
     * "commerce.products.write", "commerce.promotions.read", "commerce.promotions.write",
     * "commerce.refunds.read", "commerce.refunds.tax_overrides.write", "commerce.refunds.write",
     * "commerce.returns.operations.write", "commerce.returns.policies.write",
     * "commerce.returns.read", "commerce.returns.reasons.write",
     * "commerce.returns.resolutions.write", "commerce.returns.write",
     * "commerce.subscription_plans.read", "commerce.subscription_plans.write",
     * "commerce.subscriptions.read", "commerce.subscriptions.write", "commerce.tickets.read",
     * "commerce.tickets.write", "customers.read", "customers.sessions.write", "customers.write",
     * "developer.merchant_signups.read", "developer.merchant_signups.write",
     * "developer.partner_apps.read", "developer.partner_apps.write",
     * "developer.request_logs.read", "developer.request_logs.self.read",
     * "developer.resource_timelines.read", "developer.sandboxes.read",
     * "developer.sandboxes.write", "developer.test_clocks.read", "developer.test_clocks.write",
     * "merchant_billing.read", "merchants.account_sessions.write", "merchants.locations.read",
     * "merchants.locations.write", "merchants.onboarding.read", "merchants.onboarding.write",
     * "merchants.profile.read", "merchants.profile.write",
     * "money_movement.balance_transactions.read", "money_movement.balances.read",
     * "money_movement.payment_splits.read", "money_movement.payout_settings.read",
     * "money_movement.payout_settings.write", "money_movement.payouts.read",
     * "money_movement.payouts.write", "money_movement.platform_fees.read",
     * "payments.disputes.read", "payments.disputes.write", "payments.payment_intents.read",
     * "payments.payment_intents.write", "payments.payment_method_domains.read",
     * "payments.payment_method_domains.write", "payments.payment_methods.read",
     * "payments.payment_methods.write", "payments.readers.read", "payments.readers.write",
     * "reports.read", "reports.write", "risk.controls.write", "risk.read", "risk.reviews.write",
     * "settings.read", "settings.write", "webhooks.read", "webhooks.write".
     */
    "scopes": Array<"accounts.api_keys.read"
        | "accounts.api_keys.write"
        | "accounts.devices.read"
        | "accounts.devices.write"
        | "accounts.workload_identities.read"
        | "accounts.workload_identities.write"
        | "analytics.read"
        | "checkouts.checkout_sessions.read"
        | "checkouts.checkout_sessions.write"
        | "checkouts.payment_links.read"
        | "checkouts.payment_links.write"
        | "checkouts.shops.read"
        | "checkouts.shops.write"
        | "commerce.bundles.read"
        | "commerce.bundles.write"
        | "commerce.catalog.read"
        | "commerce.catalog.write"
        | "commerce.credit_notes.read"
        | "commerce.credit_notes.write"
        | "commerce.delivery.read"
        | "commerce.delivery.write"
        | "commerce.gift_cards.adjustments.write"
        | "commerce.gift_cards.read"
        | "commerce.gift_cards.redemptions.write"
        | "commerce.gift_cards.secrets.write"
        | "commerce.gift_cards.write"
        | "commerce.inventory.allocation.write"
        | "commerce.inventory.policies.write"
        | "commerce.inventory.read"
        | "commerce.inventory.write"
        | "commerce.invoices.read"
        | "commerce.invoices.write"
        | "commerce.license_keys.read"
        | "commerce.license_keys.secrets.write"
        | "commerce.license_keys.write"
        | "commerce.loyalty.points.write"
        | "commerce.loyalty.read"
        | "commerce.loyalty.write"
        | "commerce.orders.read"
        | "commerce.orders.write"
        | "commerce.products.read"
        | "commerce.products.write"
        | "commerce.promotions.read"
        | "commerce.promotions.write"
        | "commerce.refunds.read"
        | "commerce.refunds.tax_overrides.write"
        | "commerce.refunds.write"
        | "commerce.returns.operations.write"
        | "commerce.returns.policies.write"
        | "commerce.returns.read"
        | "commerce.returns.reasons.write"
        | "commerce.returns.resolutions.write"
        | "commerce.returns.write"
        | "commerce.subscription_plans.read"
        | "commerce.subscription_plans.write"
        | "commerce.subscriptions.read"
        | "commerce.subscriptions.write"
        | "commerce.tickets.read"
        | "commerce.tickets.write"
        | "customers.read"
        | "customers.sessions.write"
        | "customers.write"
        | "developer.merchant_signups.read"
        | "developer.merchant_signups.write"
        | "developer.partner_apps.read"
        | "developer.partner_apps.write"
        | "developer.request_logs.read"
        | "developer.request_logs.self.read"
        | "developer.resource_timelines.read"
        | "developer.sandboxes.read"
        | "developer.sandboxes.write"
        | "developer.test_clocks.read"
        | "developer.test_clocks.write"
        | "merchant_billing.read"
        | "merchants.account_sessions.write"
        | "merchants.locations.read"
        | "merchants.locations.write"
        | "merchants.onboarding.read"
        | "merchants.onboarding.write"
        | "merchants.profile.read"
        | "merchants.profile.write"
        | "money_movement.balance_transactions.read"
        | "money_movement.balances.read"
        | "money_movement.payment_splits.read"
        | "money_movement.payout_settings.read"
        | "money_movement.payout_settings.write"
        | "money_movement.payouts.read"
        | "money_movement.payouts.write"
        | "money_movement.platform_fees.read"
        | "payments.disputes.read"
        | "payments.disputes.write"
        | "payments.payment_intents.read"
        | "payments.payment_intents.write"
        | "payments.payment_method_domains.read"
        | "payments.payment_method_domains.write"
        | "payments.payment_methods.read"
        | "payments.payment_methods.write"
        | "payments.readers.read"
        | "payments.readers.write"
        | "reports.read"
        | "reports.write"
        | "risk.controls.write"
        | "risk.read"
        | "risk.reviews.write"
        | "settings.read"
        | "settings.write"
        | "webhooks.read"
        | "webhooks.write"
        | (string & {})>;
    /**
     * The subject (`sub`) a token must carry, 1 to 1,024 characters. Compared as subject_match
     * says. minLength: 1. maxLength: 1024.
     */
    "subject": string;
    /**
     * How `subject` is compared with a token's `sub` claim. Defaults to exact. Default: "exact".
     * Value enum: "exact", "glob".
     */
    "subject_match"?: "exact" | "glob" | (string & {});
};
/** The request body for: Create a workload identity. */
export type CreateWorkloadIdentityRequestInput = {
    /**
     * Immutable token audience. Defaults to Flint's configured issuer URL when omitted. minLength:
     * 1. maxLength: 255.
     */
    "audience"?: string;
    /**
     * Bounded value array, at most 10. Defaults to []. Any glob requires an exact claim condition;
     * shared issuers require tenant pinning. maxItems: 10. uniqueItems: true. [] (Value): {@link
     * WorkloadIdentityClaimConditionRequestInput}. A condition to match one top-level scalar claim
     * in the workload's identity token. Omitted match defaults to exact.
     */
    "claim_conditions"?: Array<WorkloadIdentityClaimConditionRequestInput>;
    /**
     * Immutable public HTTPS issuer with a DNS host, optional port 443, and no userinfo, query, or
     * fragment. Compared exactly. minLength: 1. maxLength: 255.
     */
    "issuer": string;
    /**
     * A label that helps you tell workload identities apart, 1 to 100 characters. Surrounding
     * whitespace is trimmed before length validation. A supplied value cannot be blank; use null
     * where clearing is supported. minLength: 1. maxLength: 100.
     */
    "name": string;
    /**
     * Complete scope set to grant. A Dashboard session needs fresh verification to grant scopes
     * outside this list: commerce.products.read, commerce.subscription_plans.read,
     * commerce.bundles.read, commerce.catalog.read. API credentials may grant only scopes they
     * hold in the same environment. Among API credentials, only full-access keys may grant these
     * scopes: accounts.api_keys.write, commerce.gift_cards.secrets.write,
     * accounts.workload_identities.write, commerce.license_keys.secrets.write. [] enum:
     * "accounts.api_keys.read", "accounts.api_keys.write", "accounts.devices.read",
     * "accounts.devices.write", "accounts.workload_identities.read",
     * "accounts.workload_identities.write", "analytics.read", "checkouts.checkout_sessions.read",
     * "checkouts.checkout_sessions.write", "checkouts.payment_links.read",
     * "checkouts.payment_links.write", "checkouts.shops.read", "checkouts.shops.write",
     * "commerce.bundles.read", "commerce.bundles.write", "commerce.catalog.read",
     * "commerce.catalog.write", "commerce.credit_notes.read", "commerce.credit_notes.write",
     * "commerce.delivery.read", "commerce.delivery.write",
     * "commerce.gift_cards.adjustments.write", "commerce.gift_cards.read",
     * "commerce.gift_cards.redemptions.write", "commerce.gift_cards.secrets.write",
     * "commerce.gift_cards.write", "commerce.inventory.allocation.write",
     * "commerce.inventory.policies.write", "commerce.inventory.read", "commerce.inventory.write",
     * "commerce.invoices.read", "commerce.invoices.write", "commerce.license_keys.read",
     * "commerce.license_keys.secrets.write", "commerce.license_keys.write",
     * "commerce.loyalty.points.write", "commerce.loyalty.read", "commerce.loyalty.write",
     * "commerce.orders.read", "commerce.orders.write", "commerce.products.read",
     * "commerce.products.write", "commerce.promotions.read", "commerce.promotions.write",
     * "commerce.refunds.read", "commerce.refunds.tax_overrides.write", "commerce.refunds.write",
     * "commerce.returns.operations.write", "commerce.returns.policies.write",
     * "commerce.returns.read", "commerce.returns.reasons.write",
     * "commerce.returns.resolutions.write", "commerce.returns.write",
     * "commerce.subscription_plans.read", "commerce.subscription_plans.write",
     * "commerce.subscriptions.read", "commerce.subscriptions.write", "commerce.tickets.read",
     * "commerce.tickets.write", "customers.read", "customers.sessions.write", "customers.write",
     * "developer.merchant_signups.read", "developer.merchant_signups.write",
     * "developer.partner_apps.read", "developer.partner_apps.write",
     * "developer.request_logs.read", "developer.request_logs.self.read",
     * "developer.resource_timelines.read", "developer.sandboxes.read",
     * "developer.sandboxes.write", "developer.test_clocks.read", "developer.test_clocks.write",
     * "merchant_billing.read", "merchants.account_sessions.write", "merchants.locations.read",
     * "merchants.locations.write", "merchants.onboarding.read", "merchants.onboarding.write",
     * "merchants.profile.read", "merchants.profile.write",
     * "money_movement.balance_transactions.read", "money_movement.balances.read",
     * "money_movement.payment_splits.read", "money_movement.payout_settings.read",
     * "money_movement.payout_settings.write", "money_movement.payouts.read",
     * "money_movement.payouts.write", "money_movement.platform_fees.read",
     * "payments.disputes.read", "payments.disputes.write", "payments.payment_intents.read",
     * "payments.payment_intents.write", "payments.payment_method_domains.read",
     * "payments.payment_method_domains.write", "payments.payment_methods.read",
     * "payments.payment_methods.write", "payments.readers.read", "payments.readers.write",
     * "reports.read", "reports.write", "risk.controls.write", "risk.read", "risk.reviews.write",
     * "settings.read", "settings.write", "webhooks.read", "webhooks.write". [] (Value): string.
     * Value enum: "accounts.api_keys.read", "accounts.api_keys.write", "accounts.devices.read",
     * "accounts.devices.write", "accounts.workload_identities.read",
     * "accounts.workload_identities.write", "analytics.read", "checkouts.checkout_sessions.read",
     * "checkouts.checkout_sessions.write", "checkouts.payment_links.read",
     * "checkouts.payment_links.write", "checkouts.shops.read", "checkouts.shops.write",
     * "commerce.bundles.read", "commerce.bundles.write", "commerce.catalog.read",
     * "commerce.catalog.write", "commerce.credit_notes.read", "commerce.credit_notes.write",
     * "commerce.delivery.read", "commerce.delivery.write",
     * "commerce.gift_cards.adjustments.write", "commerce.gift_cards.read",
     * "commerce.gift_cards.redemptions.write", "commerce.gift_cards.secrets.write",
     * "commerce.gift_cards.write", "commerce.inventory.allocation.write",
     * "commerce.inventory.policies.write", "commerce.inventory.read", "commerce.inventory.write",
     * "commerce.invoices.read", "commerce.invoices.write", "commerce.license_keys.read",
     * "commerce.license_keys.secrets.write", "commerce.license_keys.write",
     * "commerce.loyalty.points.write", "commerce.loyalty.read", "commerce.loyalty.write",
     * "commerce.orders.read", "commerce.orders.write", "commerce.products.read",
     * "commerce.products.write", "commerce.promotions.read", "commerce.promotions.write",
     * "commerce.refunds.read", "commerce.refunds.tax_overrides.write", "commerce.refunds.write",
     * "commerce.returns.operations.write", "commerce.returns.policies.write",
     * "commerce.returns.read", "commerce.returns.reasons.write",
     * "commerce.returns.resolutions.write", "commerce.returns.write",
     * "commerce.subscription_plans.read", "commerce.subscription_plans.write",
     * "commerce.subscriptions.read", "commerce.subscriptions.write", "commerce.tickets.read",
     * "commerce.tickets.write", "customers.read", "customers.sessions.write", "customers.write",
     * "developer.merchant_signups.read", "developer.merchant_signups.write",
     * "developer.partner_apps.read", "developer.partner_apps.write",
     * "developer.request_logs.read", "developer.request_logs.self.read",
     * "developer.resource_timelines.read", "developer.sandboxes.read",
     * "developer.sandboxes.write", "developer.test_clocks.read", "developer.test_clocks.write",
     * "merchant_billing.read", "merchants.account_sessions.write", "merchants.locations.read",
     * "merchants.locations.write", "merchants.onboarding.read", "merchants.onboarding.write",
     * "merchants.profile.read", "merchants.profile.write",
     * "money_movement.balance_transactions.read", "money_movement.balances.read",
     * "money_movement.payment_splits.read", "money_movement.payout_settings.read",
     * "money_movement.payout_settings.write", "money_movement.payouts.read",
     * "money_movement.payouts.write", "money_movement.platform_fees.read",
     * "payments.disputes.read", "payments.disputes.write", "payments.payment_intents.read",
     * "payments.payment_intents.write", "payments.payment_method_domains.read",
     * "payments.payment_method_domains.write", "payments.payment_methods.read",
     * "payments.payment_methods.write", "payments.readers.read", "payments.readers.write",
     * "reports.read", "reports.write", "risk.controls.write", "risk.read", "risk.reviews.write",
     * "settings.read", "settings.write", "webhooks.read", "webhooks.write".
     */
    "scopes": Array<"accounts.api_keys.read"
        | "accounts.api_keys.write"
        | "accounts.devices.read"
        | "accounts.devices.write"
        | "accounts.workload_identities.read"
        | "accounts.workload_identities.write"
        | "analytics.read"
        | "checkouts.checkout_sessions.read"
        | "checkouts.checkout_sessions.write"
        | "checkouts.payment_links.read"
        | "checkouts.payment_links.write"
        | "checkouts.shops.read"
        | "checkouts.shops.write"
        | "commerce.bundles.read"
        | "commerce.bundles.write"
        | "commerce.catalog.read"
        | "commerce.catalog.write"
        | "commerce.credit_notes.read"
        | "commerce.credit_notes.write"
        | "commerce.delivery.read"
        | "commerce.delivery.write"
        | "commerce.gift_cards.adjustments.write"
        | "commerce.gift_cards.read"
        | "commerce.gift_cards.redemptions.write"
        | "commerce.gift_cards.secrets.write"
        | "commerce.gift_cards.write"
        | "commerce.inventory.allocation.write"
        | "commerce.inventory.policies.write"
        | "commerce.inventory.read"
        | "commerce.inventory.write"
        | "commerce.invoices.read"
        | "commerce.invoices.write"
        | "commerce.license_keys.read"
        | "commerce.license_keys.secrets.write"
        | "commerce.license_keys.write"
        | "commerce.loyalty.points.write"
        | "commerce.loyalty.read"
        | "commerce.loyalty.write"
        | "commerce.orders.read"
        | "commerce.orders.write"
        | "commerce.products.read"
        | "commerce.products.write"
        | "commerce.promotions.read"
        | "commerce.promotions.write"
        | "commerce.refunds.read"
        | "commerce.refunds.tax_overrides.write"
        | "commerce.refunds.write"
        | "commerce.returns.operations.write"
        | "commerce.returns.policies.write"
        | "commerce.returns.read"
        | "commerce.returns.reasons.write"
        | "commerce.returns.resolutions.write"
        | "commerce.returns.write"
        | "commerce.subscription_plans.read"
        | "commerce.subscription_plans.write"
        | "commerce.subscriptions.read"
        | "commerce.subscriptions.write"
        | "commerce.tickets.read"
        | "commerce.tickets.write"
        | "customers.read"
        | "customers.sessions.write"
        | "customers.write"
        | "developer.merchant_signups.read"
        | "developer.merchant_signups.write"
        | "developer.partner_apps.read"
        | "developer.partner_apps.write"
        | "developer.request_logs.read"
        | "developer.request_logs.self.read"
        | "developer.resource_timelines.read"
        | "developer.sandboxes.read"
        | "developer.sandboxes.write"
        | "developer.test_clocks.read"
        | "developer.test_clocks.write"
        | "merchant_billing.read"
        | "merchants.account_sessions.write"
        | "merchants.locations.read"
        | "merchants.locations.write"
        | "merchants.onboarding.read"
        | "merchants.onboarding.write"
        | "merchants.profile.read"
        | "merchants.profile.write"
        | "money_movement.balance_transactions.read"
        | "money_movement.balances.read"
        | "money_movement.payment_splits.read"
        | "money_movement.payout_settings.read"
        | "money_movement.payout_settings.write"
        | "money_movement.payouts.read"
        | "money_movement.payouts.write"
        | "money_movement.platform_fees.read"
        | "payments.disputes.read"
        | "payments.disputes.write"
        | "payments.payment_intents.read"
        | "payments.payment_intents.write"
        | "payments.payment_method_domains.read"
        | "payments.payment_method_domains.write"
        | "payments.payment_methods.read"
        | "payments.payment_methods.write"
        | "payments.readers.read"
        | "payments.readers.write"
        | "reports.read"
        | "reports.write"
        | "risk.controls.write"
        | "risk.read"
        | "risk.reviews.write"
        | "settings.read"
        | "settings.write"
        | "webhooks.read"
        | "webhooks.write">;
    /**
     * The subject (`sub`) a token must carry, 1 to 1,024 characters. Compared as subject_match
     * says. minLength: 1. maxLength: 1024.
     */
    "subject": string;
    /**
     * How `subject` is compared with a token's `sub` claim. Defaults to exact. Default: "exact".
     * Value enum: "exact", "glob".
     */
    "subject_match"?: "exact" | "glob";
};
export interface Credentials {
    "checkout": {
        "CheckoutSessionBearer": string | CredentialProvider;
    };
    "customer": {
        "CustomerSessionBearer": string | CredentialProvider;
    };
    "invoice": {
        "InvoiceAccessTokenBearer": string | CredentialProvider;
    };
    "merchant": {
        "BearerAuth": string | CredentialProvider;
    };
    "onboarding": {
        "OnboardingSessionBearer": string | CredentialProvider;
    };
}
/**
 * A correction against an issued invoice. Credit notes reduce what is owed; refunds return what
 * was already collected.
 */
export type CreditNote = {
    /**
     * Credit applied to the invoice, net of reversed allocations. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "allocated_money": MoneyValue;
    /**
     * Credit available to allocate or refund. Zero on draft and voided notes. On issued notes,
     * total_money equals allocated_money plus pending_refund_money plus refunded_money plus
     * available_money. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "available_money": MoneyValue;
    /**
     * Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no buyer tax identity was captured on the source invoice. Customer
     * deletion preserves identities captured on issued invoices and credit notes. anyOf[1]
     * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
     * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for
     * an EU, GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other
     * IDs do not change tax treatment. Tax IDs are an owned collection in display order; replacing
     * the array requires the parent's expected_version. Existing entries retain their
     * document_tax_id; omit an entry to remove it, or omit its ID to add one. anyOf[2] (Value):
     * null.
     */
    "buyer_tax_identity": ((TaxIdentity) | (null));
    /** When the credit note was created. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** Unique identifier of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". */
    "credit_note_id": string;
    /** Assigned at issue and stable from then on. Absent while the credit note is a draft. */
    "credit_note_number"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. `null` when unset.
     * minLength: 1. maxLength: 255. Example: "warehouse-1842".
     */
    "external_reference_id": string | null;
    /**
     * Summary of the source invoice. Returned only with expand=invoice. An invoice's summary
     * fields, including status, due date, and paid, outstanding, and refunded amounts, returned
     * when the invoice is expanded.
     */
    "invoice"?: ExpandedInvoiceSummary;
    /** The invoice this credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
    "invoice_id": string;
    /**
     * When the credit note was issued. Absent on a draft. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "issued_at"?: string;
    /**
     * Status of the latest refund requested through this credit note. Absent when the note has no
     * requested refund. Value enum: "pending", "succeeded", "partially_succeeded", "failed".
     */
    "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
    /**
     * Itemized corrections against frozen invoice lines. Amount and quantity corrections share
     * each source line's remaining value, discount, and tax across issued credit notes that have
     * not been voided. Drafts reserve no credit. [] (Value): {@link CreditNoteLineItem}. One
     * correction calculated from the frozen invoice line's remaining billed value, discount, and
     * tax. The source line's inclusive or additive tax mode is preserved. Current catalog prices
     * and tax settings do not affect the correction. Stored issued values are never recalculated
     * by a read.
     */
    "line_items": Array<CreditNoteLineItem>;
    /** Free text shown on the credit note, up to 4096 characters. `null` when unset. */
    "memo": string | null;
    /** The merchant that owns the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /**
     * Credit reserved by linked refunds that have not resolved yet. Released if a refund fails or
     * is canceled. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "pending_refund_money": MoneyValue;
    /**
     * Why the invoice is being corrected. Shown on the credit note document. Value enum:
     * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other".
     */
    "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
    /**
     * Credit consumed by linked refunds that succeeded. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "refunded_money": MoneyValue;
    /**
     * Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no seller tax identity was captured. anyOf[1] (Value): {@link
     * TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit notes. Flint
     * does not verify IDs. On a customer, automatic tax sends the tax ID for an EU, GB, AU or NZ
     * destination to its tax provider, which can apply a reverse charge; other IDs do not change
     * tax treatment. Tax IDs are an owned collection in display order; replacing the array
     * requires the parent's expected_version. Existing entries retain their document_tax_id; omit
     * an entry to remove it, or omit its ID to add one. anyOf[2] (Value): null.
     */
    "seller_tax_identity": ((TaxIdentity) | (null));
    /**
     * draft while the credit note is editable, issued once it is numbered and frozen, voided once
     * withdrawn. Value enum: "draft", "issued", "voided".
     */
    "status": "draft" | "issued" | "voided" | (string & {});
    /**
     * Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of
     * the caller's permissions; each action still requires its route's scope. Always [] when no
     * action is available. [] enum: "issue", "void". [] (Value): string. Value enum: "issue",
     * "void".
     */
    "supported_actions": Array<"issue" | "void" | (string & {})>;
    /**
     * Tax credited on the corrected lines, apportioned from the invoice's frozen tax breakdowns.
     * Empty when no frozen tax rows match the corrections. [] (Value): {@link
     * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
     * line.
     */
    "tax_breakdowns": Array<CreditNoteTaxBreakdown>;
    /**
     * The credit note's VAT stated in the currency of the country that charges it, frozen at
     * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source
     * from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
     * converted the same way. Always [] on drafts and when the invoice froze no conversion. The
     * credit note PDF prints the same figures. [] (Value): {@link TaxCurrencyConversion}. VAT on
     * an issued document converted into the currency of the country whose VAT is charged.
     */
    "tax_currency_conversions": Array<TaxCurrencyConversion>;
    /**
     * The face value of the credit note, the sum of its lines. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "total_money": MoneyValue;
    /** When the credit note last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
    /**
     * Current credit note version. Send this as expected_version when updating the draft. Format:
     * int64. minimum: 1.
     */
    "version": number;
    /**
     * When the credit note was voided. Absent unless its status is voided. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "voided_at"?: string;
};
/**
 * One application of credit to the invoice. Allocations are append-only: a reversal sets
 * reversed_at rather than removing the row.
 */
export type CreditNoteAllocation = {
    /**
     * When the credit was applied to the invoice balance. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "allocated_at": string;
    /**
     * Credit applied to the invoice balance. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /** Unique identifier of the allocation. Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA". */
    "credit_note_allocation_id": string;
    /** The credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". */
    "credit_note_id": string;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key": string | null;
    /** The invoice whose balance the credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
    "invoice_id": string;
    /**
     * When the allocation was reversed and its credit returned. Absent while the allocation
     * stands. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "reversed_at"?: string;
    /**
     * Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of
     * the caller's permissions; each action still requires its route's scope. Always [] when no
     * action is available. [] enum: "reverse". [] (Value): string. Value enum: "reverse".
     */
    "supported_actions": Array<"reverse" | (string & {})>;
};
export type CreditNoteAllocationCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "allocated_at": string;
            "amount_money": MoneyValue;
            "credit_note_allocation_id": string;
            "credit_note_id": string;
            "idempotency_key": string | null;
            "invoice_id": string;
            "reversed_at"?: string;
            "supported_actions": Array<"reverse" | (string & {})>;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "credit_note_allocation.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "allocated_at": string;
            "amount_money": MoneyValue;
            "credit_note_allocation_id": string;
            "credit_note_id": string;
            "idempotency_key": string | null;
            "invoice_id": string;
            "reversed_at"?: string;
            "supported_actions": Array<"reverse" | (string & {})>;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "credit_note_allocation.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "credit_note_allocation.created";
});
/**
 * The `credit_note_allocation.created` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type CreditNoteAllocationCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.allocated_at (Required): string. When the credit was applied to
     * the invoice balance. Format: date-time. Example: "2026-08-02T16:00:00Z". object.amount_money
     * (Required): {@link MoneyValue}. Credit applied to the invoice balance. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     * object.credit_note_allocation_id (Required): string. Unique identifier of the allocation.
     * Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA". object.credit_note_id (Required): string. The
     * credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
     * object.idempotency_key (Required): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.invoice_id (Required): string. The invoice whose balance
     * the credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". object.reversed_at
     * (Optional): string. When the allocation was reversed and its credit returned. Absent while
     * the allocation stands. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.supported_actions (Required): Array of string. Lifecycle actions Flint accepts for
     * this resource now, based on stored state. Independent of the caller's permissions; each
     * action still requires its route's scope. Always [] when no action is available. [] enum:
     * "reverse". object.supported_actions[] (Value): string. Value enum: "reverse".
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * allocated_at (Required): string. When the credit was applied to the invoice balance.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". amount_money (Required): {@link
         * MoneyValue}. Credit applied to the invoice balance. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. credit_note_allocation_id
         * (Required): string. Unique identifier of the allocation. Example:
         * "cna_01KEZF7C00EH6DMS9BD8F72CMA". credit_note_id (Required): string. The credit note
         * whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". idempotency_key
         * (Required): string or null. The Idempotency-Key of the request that created this
         * resource. `null` when that request sent no key, Flint created the resource, the reader
         * isn't the caller that created it (another app install, a buyer, or the merchant reading
         * an app's or buyer's record), or the caller that created an older record is unknown.
         * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
         * responses and webhook events, can return `null`. To find a key that a replay returns as
         * `null`, read the resource. invoice_id (Required): string. The invoice whose balance the
         * credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". reversed_at (Optional):
         * string. When the allocation was reversed and its credit returned. Absent while the
         * allocation stands. Format: date-time. Example: "2026-08-02T16:00:00Z". supported_actions
         * (Required): Array of string. Lifecycle actions Flint accepts for this resource now,
         * based on stored state. Independent of the caller's permissions; each action still
         * requires its route's scope. Always [] when no action is available. [] enum: "reverse".
         * supported_actions[] (Value): string. Value enum: "reverse".
         */
        "object": {
            /**
             * When the credit was applied to the invoice balance. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "allocated_at": string;
            /**
             * Credit applied to the invoice balance. Monetary amount represented as integer minor
             * units plus an ISO 4217 currency code.
             */
            "amount_money": MoneyValue;
            /** Unique identifier of the allocation. Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA". */
            "credit_note_allocation_id": string;
            /**
             * The credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
             */
            "credit_note_id": string;
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource.
             */
            "idempotency_key": string | null;
            /**
             * The invoice whose balance the credit reduced. Example:
             * "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             */
            "invoice_id": string;
            /**
             * When the allocation was reversed and its credit returned. Absent while the
             * allocation stands. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "reversed_at"?: string;
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "reverse". [] (Value):
             * string. Value enum: "reverse".
             */
            "supported_actions": Array<"reverse" | (string & {})>;
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "credit_note_allocation.created". */
    "event_type"?: "credit_note_allocation.created";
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
 * The `credit_note_allocation.created` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type CreditNoteAllocationCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.allocated_at (Required): string. When the credit was applied to
     * the invoice balance. Format: date-time. Example: "2026-08-02T16:00:00Z". object.amount_money
     * (Required): {@link MoneyValue}. Credit applied to the invoice balance. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     * object.credit_note_allocation_id (Required): string. Unique identifier of the allocation.
     * Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA". object.credit_note_id (Required): string. The
     * credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
     * object.idempotency_key (Required): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.invoice_id (Required): string. The invoice whose balance
     * the credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". object.reversed_at
     * (Optional): string. When the allocation was reversed and its credit returned. Absent while
     * the allocation stands. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.supported_actions (Required): Array of string. Lifecycle actions Flint accepts for
     * this resource now, based on stored state. Independent of the caller's permissions; each
     * action still requires its route's scope. Always [] when no action is available. [] enum:
     * "reverse". object.supported_actions[] (Value): string. Value enum: "reverse".
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * allocated_at (Required): string. When the credit was applied to the invoice balance.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". amount_money (Required): {@link
         * MoneyValue}. Credit applied to the invoice balance. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. credit_note_allocation_id
         * (Required): string. Unique identifier of the allocation. Example:
         * "cna_01KEZF7C00EH6DMS9BD8F72CMA". credit_note_id (Required): string. The credit note
         * whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". idempotency_key
         * (Required): string or null. The Idempotency-Key of the request that created this
         * resource. `null` when that request sent no key, Flint created the resource, the reader
         * isn't the caller that created it (another app install, a buyer, or the merchant reading
         * an app's or buyer's record), or the caller that created an older record is unknown.
         * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
         * responses and webhook events, can return `null`. To find a key that a replay returns as
         * `null`, read the resource. invoice_id (Required): string. The invoice whose balance the
         * credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". reversed_at (Optional):
         * string. When the allocation was reversed and its credit returned. Absent while the
         * allocation stands. Format: date-time. Example: "2026-08-02T16:00:00Z". supported_actions
         * (Required): Array of string. Lifecycle actions Flint accepts for this resource now,
         * based on stored state. Independent of the caller's permissions; each action still
         * requires its route's scope. Always [] when no action is available. [] enum: "reverse".
         * supported_actions[] (Value): string. Value enum: "reverse".
         */
        "object": {
            /**
             * When the credit was applied to the invoice balance. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "allocated_at": string;
            /**
             * Credit applied to the invoice balance. Monetary amount represented as integer minor
             * units plus an ISO 4217 currency code.
             */
            "amount_money": MoneyValue;
            /** Unique identifier of the allocation. Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA". */
            "credit_note_allocation_id": string;
            /**
             * The credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
             */
            "credit_note_id": string;
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource.
             */
            "idempotency_key": string | null;
            /**
             * The invoice whose balance the credit reduced. Example:
             * "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             */
            "invoice_id": string;
            /**
             * When the allocation was reversed and its credit returned. Absent while the
             * allocation stands. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "reversed_at"?: string;
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "reverse". [] (Value):
             * string. Value enum: "reverse".
             */
            "supported_actions": Array<"reverse" | (string & {})>;
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "credit_note_allocation.created". */
    "event_type"?: "credit_note_allocation.created";
});
/** A page of `CreditNoteAllocation` objects. */
export type CreditNoteAllocationListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * CreditNoteAllocation}. One application of credit to the invoice. Allocations are
     * append-only: a reversal sets reversed_at rather than removing the row.
     */
    "data": Array<CreditNoteAllocation>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no
     * next page.
     */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/** A response containing `CreditNoteAllocation` data. */
export type CreditNoteAllocationResponse = {
    /**
     * Resource, collection, or operation result returned by this request. One application of
     * credit to the invoice. Allocations are append-only: a reversal sets reversed_at rather than
     * removing the row.
     */
    "data": CreditNoteAllocation;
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
/** The allocation, the credit note with its new available_money, and the recomputed invoice. */
export type CreditNoteAllocationResult = {
    /**
     * The credit note with its recomputed available_money and allocated_money. A correction
     * against an issued invoice. Credit notes reduce what is owed; refunds return what was already
     * collected.
     */
    "credit_note": CreditNote;
    /**
     * The allocation that was created or reversed. One application of credit to the invoice.
     * Allocations are append-only: a reversal sets reversed_at rather than removing the row.
     */
    "credit_note_allocation": CreditNoteAllocation;
    /**
     * The invoice with its recomputed outstanding balance and status. A bill issued to a customer.
     */
    "invoice": Invoice;
};
/** A response containing `CreditNoteAllocationResult` data. */
export type CreditNoteAllocationResultResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The allocation, the
     * credit note with its new available_money, and the recomputed invoice.
     */
    "data": CreditNoteAllocationResult;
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
export type CreditNoteAllocationReversedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "allocated_at": string;
            "amount_money": MoneyValue;
            "credit_note_allocation_id": string;
            "credit_note_id": string;
            "idempotency_key": string | null;
            "invoice_id": string;
            "reversed_at"?: string;
            "supported_actions": Array<"reverse" | (string & {})>;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "allocated_at"?: ((string) | (null));
            "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            "credit_note_allocation_id"?: ((string) | (null));
            "credit_note_id"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "invoice_id"?: ((string) | (null));
            "reversed_at"?: ((string) | (null));
            "supported_actions"?: ((Array<"reverse" | (string & {})>) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "credit_note_allocation.reversed";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "allocated_at": string;
            "amount_money": MoneyValue;
            "credit_note_allocation_id": string;
            "credit_note_id": string;
            "idempotency_key": string | null;
            "invoice_id": string;
            "reversed_at"?: string;
            "supported_actions": Array<"reverse" | (string & {})>;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "allocated_at"?: ((string) | (null));
            "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            "credit_note_allocation_id"?: ((string) | (null));
            "credit_note_id"?: ((string) | (null));
            "idempotency_key"?: ((string) | (null));
            "invoice_id"?: ((string) | (null));
            "reversed_at"?: ((string) | (null));
            "supported_actions"?: ((Array<"reverse" | (string & {})>) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "credit_note_allocation.reversed";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "credit_note_allocation.reversed";
});
/**
 * The `credit_note_allocation.reversed` webhook payload for the `installed_merchants` event
 * source. Fields shared by partner webhook payloads.
 */
export type CreditNoteAllocationReversedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.allocated_at (Required): string. When the credit was applied to
     * the invoice balance. Format: date-time. Example: "2026-08-02T16:00:00Z". object.amount_money
     * (Required): {@link MoneyValue}. Credit applied to the invoice balance. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     * object.credit_note_allocation_id (Required): string. Unique identifier of the allocation.
     * Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA". object.credit_note_id (Required): string. The
     * credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
     * object.idempotency_key (Required): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.invoice_id (Required): string. The invoice whose balance
     * the credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". object.reversed_at
     * (Optional): string. When the allocation was reversed and its credit returned. Absent while
     * the allocation stands. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.supported_actions (Required): Array of string. Lifecycle actions Flint accepts for
     * this resource now, based on stored state. Independent of the caller's permissions; each
     * action still requires its route's scope. Always [] when no action is available. [] enum:
     * "reverse". object.supported_actions[] (Value): string. Value enum: "reverse".
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.allocated_at (Optional): string or null. When the credit was applied to
     * the invoice balance. previous_attributes.allocated_at.anyOf[1] (Value): string. When the
     * credit was applied to the invoice balance. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.allocated_at.anyOf[2] (Value): null.
     * previous_attributes.amount_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * Credit applied to the invoice balance. previous_attributes.amount_money.anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. previous_attributes.amount_money.anyOf[2] (Value):
     * null. previous_attributes.credit_note_allocation_id (Optional): string or null. Unique
     * identifier of the allocation. previous_attributes.credit_note_allocation_id.anyOf[1]
     * (Value): string. Unique identifier of the allocation. Example:
     * "cna_01KEZF7C00EH6DMS9BD8F72CMA". previous_attributes.credit_note_allocation_id.anyOf[2]
     * (Value): null. previous_attributes.credit_note_id (Optional): string or null. The credit
     * note whose credit was applied. previous_attributes.credit_note_id.anyOf[1] (Value): string.
     * The credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
     * previous_attributes.credit_note_id.anyOf[2] (Value): null.
     * previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[1] (Value):
     * string. The Idempotency-Key of the request that created this resource. `null` when that
     * request sent no key, Flint created the resource, the reader isn't the caller that created it
     * (another app install, a buyer, or the merchant reading an app's or buyer's record), or the
     * caller that created an older record is unknown. Filter its list with `idempotency_key` to
     * find it. Recorded payloads, including replayed responses and webhook events, can return
     * `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null. previous_attributes.invoice_id
     * (Optional): string or null. The invoice whose balance the credit reduced.
     * previous_attributes.invoice_id.anyOf[1] (Value): string. The invoice whose balance the
     * credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     * previous_attributes.invoice_id.anyOf[2] (Value): null. previous_attributes.reversed_at
     * (Optional): string or null. When the allocation was reversed and its credit returned. Absent
     * while the allocation stands. previous_attributes.reversed_at.anyOf[1] (Value): string. When
     * the allocation was reversed and its credit returned. Absent while the allocation stands.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.reversed_at.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of
     * the caller's permissions; each action still requires its route's scope. Always [] when no
     * action is available. [] enum: "reverse". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions Flint accepts for this resource now, based on
     * stored state. Independent of the caller's permissions; each action still requires its
     * route's scope. Always [] when no action is available. [] enum: "reverse".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "reverse".
     * previous_attributes.supported_actions.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * allocated_at (Required): string. When the credit was applied to the invoice balance.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". amount_money (Required): {@link
         * MoneyValue}. Credit applied to the invoice balance. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. credit_note_allocation_id
         * (Required): string. Unique identifier of the allocation. Example:
         * "cna_01KEZF7C00EH6DMS9BD8F72CMA". credit_note_id (Required): string. The credit note
         * whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". idempotency_key
         * (Required): string or null. The Idempotency-Key of the request that created this
         * resource. `null` when that request sent no key, Flint created the resource, the reader
         * isn't the caller that created it (another app install, a buyer, or the merchant reading
         * an app's or buyer's record), or the caller that created an older record is unknown.
         * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
         * responses and webhook events, can return `null`. To find a key that a replay returns as
         * `null`, read the resource. invoice_id (Required): string. The invoice whose balance the
         * credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". reversed_at (Optional):
         * string. When the allocation was reversed and its credit returned. Absent while the
         * allocation stands. Format: date-time. Example: "2026-08-02T16:00:00Z". supported_actions
         * (Required): Array of string. Lifecycle actions Flint accepts for this resource now,
         * based on stored state. Independent of the caller's permissions; each action still
         * requires its route's scope. Always [] when no action is available. [] enum: "reverse".
         * supported_actions[] (Value): string. Value enum: "reverse".
         */
        "object": {
            /**
             * When the credit was applied to the invoice balance. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "allocated_at": string;
            /**
             * Credit applied to the invoice balance. Monetary amount represented as integer minor
             * units plus an ISO 4217 currency code.
             */
            "amount_money": MoneyValue;
            /** Unique identifier of the allocation. Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA". */
            "credit_note_allocation_id": string;
            /**
             * The credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
             */
            "credit_note_id": string;
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource.
             */
            "idempotency_key": string | null;
            /**
             * The invoice whose balance the credit reduced. Example:
             * "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             */
            "invoice_id": string;
            /**
             * When the allocation was reversed and its credit returned. Absent while the
             * allocation stands. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "reversed_at"?: string;
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "reverse". [] (Value):
             * string. Value enum: "reverse".
             */
            "supported_actions": Array<"reverse" | (string & {})>;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. allocated_at (Optional): string or null. When
         * the credit was applied to the invoice balance. allocated_at.anyOf[1] (Value): string.
         * When the credit was applied to the invoice balance. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". allocated_at.anyOf[2] (Value): null. amount_money (Optional):
         * {@link MoneyValuePreviousAttributes} or null. Credit applied to the invoice balance.
         * amount_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * amount_money.anyOf[2] (Value): null. credit_note_allocation_id (Optional): string or
         * null. Unique identifier of the allocation. credit_note_allocation_id.anyOf[1] (Value):
         * string. Unique identifier of the allocation. Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA".
         * credit_note_allocation_id.anyOf[2] (Value): null. credit_note_id (Optional): string or
         * null. The credit note whose credit was applied. credit_note_id.anyOf[1] (Value): string.
         * The credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
         * credit_note_id.anyOf[2] (Value): null. idempotency_key (Optional): string or null. The
         * Idempotency-Key of the request that created this resource. `null` when that request sent
         * no key, Flint created the resource, the reader isn't the caller that created it (another
         * app install, a buyer, or the merchant reading an app's or buyer's record), or the caller
         * that created an older record is unknown. Filter its list with `idempotency_key` to find
         * it. Recorded payloads, including replayed responses and webhook events, can return
         * `null`. To find a key that a replay returns as `null`, read the resource.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * invoice_id (Optional): string or null. The invoice whose balance the credit reduced.
         * invoice_id.anyOf[1] (Value): string. The invoice whose balance the credit reduced.
         * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null.
         * reversed_at (Optional): string or null. When the allocation was reversed and its credit
         * returned. Absent while the allocation stands. reversed_at.anyOf[1] (Value): string. When
         * the allocation was reversed and its credit returned. Absent while the allocation stands.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". reversed_at.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * for this resource now, based on stored state. Independent of the caller's permissions;
         * each action still requires its route's scope. Always [] when no action is available. []
         * enum: "reverse". supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
         * Flint accepts for this resource now, based on stored state. Independent of the caller's
         * permissions; each action still requires its route's scope. Always [] when no action is
         * available. [] enum: "reverse". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "reverse". supported_actions.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * When the credit was applied to the invoice balance. anyOf[1] (Value): string. When
             * the credit was applied to the invoice balance. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "allocated_at"?: ((string) | (null));
            /**
             * Credit applied to the invoice balance. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Unique identifier of the allocation. anyOf[1] (Value): string. Unique identifier of
             * the allocation. Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA". anyOf[2] (Value): null.
             */
            "credit_note_allocation_id"?: ((string) | (null));
            /**
             * The credit note whose credit was applied. anyOf[1] (Value): string. The credit note
             * whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". anyOf[2]
             * (Value): null.
             */
            "credit_note_id"?: ((string) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. anyOf[1] (Value): string. The Idempotency-Key of the
             * request that created this resource. `null` when that request sent no key, Flint
             * created the resource, the reader isn't the caller that created it (another app
             * install, a buyer, or the merchant reading an app's or buyer's record), or the caller
             * that created an older record is unknown. Filter its list with `idempotency_key` to
             * find it. Recorded payloads, including replayed responses and webhook events, can
             * return `null`. To find a key that a replay returns as `null`, read the resource.
             * anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * The invoice whose balance the credit reduced. anyOf[1] (Value): string. The invoice
             * whose balance the credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             * anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * When the allocation was reversed and its credit returned. Absent while the
             * allocation stands. anyOf[1] (Value): string. When the allocation was reversed and
             * its credit returned. Absent while the allocation stands. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "reversed_at"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "reverse". anyOf[1] (Value):
             * Array of string. Lifecycle actions Flint accepts for this resource now, based on
             * stored state. Independent of the caller's permissions; each action still requires
             * its route's scope. Always [] when no action is available. [] enum: "reverse".
             * anyOf[1][] (Value): string. Value enum: "reverse". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"reverse" | (string & {})>) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "credit_note_allocation.reversed". */
    "event_type"?: "credit_note_allocation.reversed";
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
 * The `credit_note_allocation.reversed` webhook payload for the `merchant` event source. Fields
 * shared by merchant webhook payloads.
 */
export type CreditNoteAllocationReversedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.allocated_at (Required): string. When the credit was applied to
     * the invoice balance. Format: date-time. Example: "2026-08-02T16:00:00Z". object.amount_money
     * (Required): {@link MoneyValue}. Credit applied to the invoice balance. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     * object.credit_note_allocation_id (Required): string. Unique identifier of the allocation.
     * Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA". object.credit_note_id (Required): string. The
     * credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
     * object.idempotency_key (Required): string or null. The Idempotency-Key of the request that
     * created this resource. `null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
     * responses and webhook events, can return `null`. To find a key that a replay returns as
     * `null`, read the resource. object.invoice_id (Required): string. The invoice whose balance
     * the credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". object.reversed_at
     * (Optional): string. When the allocation was reversed and its credit returned. Absent while
     * the allocation stands. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * object.supported_actions (Required): Array of string. Lifecycle actions Flint accepts for
     * this resource now, based on stored state. Independent of the caller's permissions; each
     * action still requires its route's scope. Always [] when no action is available. [] enum:
     * "reverse". object.supported_actions[] (Value): string. Value enum: "reverse".
     * previous_attributes (Optional): object. Previous values of changed top-level fields in
     * data.object, at this delivery's API version. Nested changes include the whole previous
     * top-level value. A value is null when the field was absent before the change. Omitted when
     * Flint did not record the previous state, including synthetic test events.
     * previous_attributes.allocated_at (Optional): string or null. When the credit was applied to
     * the invoice balance. previous_attributes.allocated_at.anyOf[1] (Value): string. When the
     * credit was applied to the invoice balance. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.allocated_at.anyOf[2] (Value): null.
     * previous_attributes.amount_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * Credit applied to the invoice balance. previous_attributes.amount_money.anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. previous_attributes.amount_money.anyOf[2] (Value):
     * null. previous_attributes.credit_note_allocation_id (Optional): string or null. Unique
     * identifier of the allocation. previous_attributes.credit_note_allocation_id.anyOf[1]
     * (Value): string. Unique identifier of the allocation. Example:
     * "cna_01KEZF7C00EH6DMS9BD8F72CMA". previous_attributes.credit_note_allocation_id.anyOf[2]
     * (Value): null. previous_attributes.credit_note_id (Optional): string or null. The credit
     * note whose credit was applied. previous_attributes.credit_note_id.anyOf[1] (Value): string.
     * The credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
     * previous_attributes.credit_note_id.anyOf[2] (Value): null.
     * previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of the
     * request that created this resource. `null` when that request sent no key, Flint created the
     * resource, the reader isn't the caller that created it (another app install, a buyer, or the
     * merchant reading an app's or buyer's record), or the caller that created an older record is
     * unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including
     * replayed responses and webhook events, can return `null`. To find a key that a replay
     * returns as `null`, read the resource. previous_attributes.idempotency_key.anyOf[1] (Value):
     * string. The Idempotency-Key of the request that created this resource. `null` when that
     * request sent no key, Flint created the resource, the reader isn't the caller that created it
     * (another app install, a buyer, or the merchant reading an app's or buyer's record), or the
     * caller that created an older record is unknown. Filter its list with `idempotency_key` to
     * find it. Recorded payloads, including replayed responses and webhook events, can return
     * `null`. To find a key that a replay returns as `null`, read the resource.
     * previous_attributes.idempotency_key.anyOf[2] (Value): null. previous_attributes.invoice_id
     * (Optional): string or null. The invoice whose balance the credit reduced.
     * previous_attributes.invoice_id.anyOf[1] (Value): string. The invoice whose balance the
     * credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     * previous_attributes.invoice_id.anyOf[2] (Value): null. previous_attributes.reversed_at
     * (Optional): string or null. When the allocation was reversed and its credit returned. Absent
     * while the allocation stands. previous_attributes.reversed_at.anyOf[1] (Value): string. When
     * the allocation was reversed and its credit returned. Absent while the allocation stands.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.reversed_at.anyOf[2]
     * (Value): null. previous_attributes.supported_actions (Optional): Array of string or null.
     * Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of
     * the caller's permissions; each action still requires its route's scope. Always [] when no
     * action is available. [] enum: "reverse". previous_attributes.supported_actions.anyOf[1]
     * (Value): Array of string. Lifecycle actions Flint accepts for this resource now, based on
     * stored state. Independent of the caller's permissions; each action still requires its
     * route's scope. Always [] when no action is available. [] enum: "reverse".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "reverse".
     * previous_attributes.supported_actions.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * allocated_at (Required): string. When the credit was applied to the invoice balance.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". amount_money (Required): {@link
         * MoneyValue}. Credit applied to the invoice balance. Monetary amount represented as
         * integer minor units plus an ISO 4217 currency code. credit_note_allocation_id
         * (Required): string. Unique identifier of the allocation. Example:
         * "cna_01KEZF7C00EH6DMS9BD8F72CMA". credit_note_id (Required): string. The credit note
         * whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". idempotency_key
         * (Required): string or null. The Idempotency-Key of the request that created this
         * resource. `null` when that request sent no key, Flint created the resource, the reader
         * isn't the caller that created it (another app install, a buyer, or the merchant reading
         * an app's or buyer's record), or the caller that created an older record is unknown.
         * Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed
         * responses and webhook events, can return `null`. To find a key that a replay returns as
         * `null`, read the resource. invoice_id (Required): string. The invoice whose balance the
         * credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". reversed_at (Optional):
         * string. When the allocation was reversed and its credit returned. Absent while the
         * allocation stands. Format: date-time. Example: "2026-08-02T16:00:00Z". supported_actions
         * (Required): Array of string. Lifecycle actions Flint accepts for this resource now,
         * based on stored state. Independent of the caller's permissions; each action still
         * requires its route's scope. Always [] when no action is available. [] enum: "reverse".
         * supported_actions[] (Value): string. Value enum: "reverse".
         */
        "object": {
            /**
             * When the credit was applied to the invoice balance. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "allocated_at": string;
            /**
             * Credit applied to the invoice balance. Monetary amount represented as integer minor
             * units plus an ISO 4217 currency code.
             */
            "amount_money": MoneyValue;
            /** Unique identifier of the allocation. Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA". */
            "credit_note_allocation_id": string;
            /**
             * The credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
             */
            "credit_note_id": string;
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource.
             */
            "idempotency_key": string | null;
            /**
             * The invoice whose balance the credit reduced. Example:
             * "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             */
            "invoice_id": string;
            /**
             * When the allocation was reversed and its credit returned. Absent while the
             * allocation stands. Format: date-time. Example: "2026-08-02T16:00:00Z".
             */
            "reversed_at"?: string;
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "reverse". [] (Value):
             * string. Value enum: "reverse".
             */
            "supported_actions": Array<"reverse" | (string & {})>;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. allocated_at (Optional): string or null. When
         * the credit was applied to the invoice balance. allocated_at.anyOf[1] (Value): string.
         * When the credit was applied to the invoice balance. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". allocated_at.anyOf[2] (Value): null. amount_money (Optional):
         * {@link MoneyValuePreviousAttributes} or null. Credit applied to the invoice balance.
         * amount_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * amount_money.anyOf[2] (Value): null. credit_note_allocation_id (Optional): string or
         * null. Unique identifier of the allocation. credit_note_allocation_id.anyOf[1] (Value):
         * string. Unique identifier of the allocation. Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA".
         * credit_note_allocation_id.anyOf[2] (Value): null. credit_note_id (Optional): string or
         * null. The credit note whose credit was applied. credit_note_id.anyOf[1] (Value): string.
         * The credit note whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H".
         * credit_note_id.anyOf[2] (Value): null. idempotency_key (Optional): string or null. The
         * Idempotency-Key of the request that created this resource. `null` when that request sent
         * no key, Flint created the resource, the reader isn't the caller that created it (another
         * app install, a buyer, or the merchant reading an app's or buyer's record), or the caller
         * that created an older record is unknown. Filter its list with `idempotency_key` to find
         * it. Recorded payloads, including replayed responses and webhook events, can return
         * `null`. To find a key that a replay returns as `null`, read the resource.
         * idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that
         * created this resource. `null` when that request sent no key, Flint created the resource,
         * the reader isn't the caller that created it (another app install, a buyer, or the
         * merchant reading an app's or buyer's record), or the caller that created an older record
         * is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads,
         * including replayed responses and webhook events, can return `null`. To find a key that a
         * replay returns as `null`, read the resource. idempotency_key.anyOf[2] (Value): null.
         * invoice_id (Optional): string or null. The invoice whose balance the credit reduced.
         * invoice_id.anyOf[1] (Value): string. The invoice whose balance the credit reduced.
         * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null.
         * reversed_at (Optional): string or null. When the allocation was reversed and its credit
         * returned. Absent while the allocation stands. reversed_at.anyOf[1] (Value): string. When
         * the allocation was reversed and its credit returned. Absent while the allocation stands.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". reversed_at.anyOf[2] (Value): null.
         * supported_actions (Optional): Array of string or null. Lifecycle actions Flint accepts
         * for this resource now, based on stored state. Independent of the caller's permissions;
         * each action still requires its route's scope. Always [] when no action is available. []
         * enum: "reverse". supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions
         * Flint accepts for this resource now, based on stored state. Independent of the caller's
         * permissions; each action still requires its route's scope. Always [] when no action is
         * available. [] enum: "reverse". supported_actions.anyOf[1][] (Value): string. Value enum:
         * "reverse". supported_actions.anyOf[2] (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * When the credit was applied to the invoice balance. anyOf[1] (Value): string. When
             * the credit was applied to the invoice balance. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "allocated_at"?: ((string) | (null));
            /**
             * Credit applied to the invoice balance. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Unique identifier of the allocation. anyOf[1] (Value): string. Unique identifier of
             * the allocation. Example: "cna_01KEZF7C00EH6DMS9BD8F72CMA". anyOf[2] (Value): null.
             */
            "credit_note_allocation_id"?: ((string) | (null));
            /**
             * The credit note whose credit was applied. anyOf[1] (Value): string. The credit note
             * whose credit was applied. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". anyOf[2]
             * (Value): null.
             */
            "credit_note_id"?: ((string) | (null));
            /**
             * The Idempotency-Key of the request that created this resource. `null` when that
             * request sent no key, Flint created the resource, the reader isn't the caller that
             * created it (another app install, a buyer, or the merchant reading an app's or
             * buyer's record), or the caller that created an older record is unknown. Filter its
             * list with `idempotency_key` to find it. Recorded payloads, including replayed
             * responses and webhook events, can return `null`. To find a key that a replay returns
             * as `null`, read the resource. anyOf[1] (Value): string. The Idempotency-Key of the
             * request that created this resource. `null` when that request sent no key, Flint
             * created the resource, the reader isn't the caller that created it (another app
             * install, a buyer, or the merchant reading an app's or buyer's record), or the caller
             * that created an older record is unknown. Filter its list with `idempotency_key` to
             * find it. Recorded payloads, including replayed responses and webhook events, can
             * return `null`. To find a key that a replay returns as `null`, read the resource.
             * anyOf[2] (Value): null.
             */
            "idempotency_key"?: ((string) | (null));
            /**
             * The invoice whose balance the credit reduced. anyOf[1] (Value): string. The invoice
             * whose balance the credit reduced. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
             * anyOf[2] (Value): null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * When the allocation was reversed and its credit returned. Absent while the
             * allocation stands. anyOf[1] (Value): string. When the allocation was reversed and
             * its credit returned. Absent while the allocation stands. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "reversed_at"?: ((string) | (null));
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "reverse". anyOf[1] (Value):
             * Array of string. Lifecycle actions Flint accepts for this resource now, based on
             * stored state. Independent of the caller's permissions; each action still requires
             * its route's scope. Always [] when no action is available. [] enum: "reverse".
             * anyOf[1][] (Value): string. Value enum: "reverse". anyOf[2] (Value): null.
             */
            "supported_actions"?: ((Array<"reverse" | (string & {})>) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "credit_note_allocation.reversed". */
    "event_type"?: "credit_note_allocation.reversed";
});
export type CreditNoteBalanceUpdatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "allocated_money": MoneyValue;
            "available_money": MoneyValue;
            "buyer_tax_identity": ((TaxIdentity) | (null));
            "created_at": string;
            "credit_note_id": string;
            "credit_note_number"?: string;
            "external_reference_id": string | null;
            "invoice"?: ExpandedInvoiceSummary;
            "invoice_id": string;
            "issued_at"?: string;
            "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
            "line_items": Array<CreditNoteLineItem>;
            "memo": string | null;
            "merchant_id": string;
            "pending_refund_money": MoneyValue;
            "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
            "refunded_money": MoneyValue;
            "seller_tax_identity": ((TaxIdentity) | (null));
            "status": "draft" | "issued" | "voided" | (string & {});
            "supported_actions": Array<"issue" | "void" | (string & {})>;
            "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
            "tax_currency_conversions": Array<TaxCurrencyConversion>;
            "total_money": MoneyValue;
            "updated_at": string;
            "version": number;
            "voided_at"?: string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "allocated_money"?: ((MoneyValuePreviousAttributes) | (null));
            "available_money"?: ((MoneyValuePreviousAttributes) | (null));
            "buyer_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "credit_note_id"?: ((string) | (null));
            "credit_note_number"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "invoice"?: ((ExpandedInvoiceSummaryPreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "issued_at"?: ((string) | (null));
            "latest_refund_status"?: (("pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {})) | (null));
            "line_items"?: ((Array<CreditNoteLineItemPreviousAttributes>) | (null));
            "memo"?: ((string) | (null));
            "merchant_id"?: ((string) | (null));
            "pending_refund_money"?: ((MoneyValuePreviousAttributes) | (null));
            "reason"?: (("returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {}))
                | (null));
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            "seller_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            "status"?: (("draft" | "issued" | "voided" | (string & {})) | (null));
            "supported_actions"?: ((Array<"issue" | "void" | (string & {})>) | (null));
            "tax_breakdowns"?: ((Array<CreditNoteTaxBreakdownPreviousAttributes>) | (null));
            "tax_currency_conversions"?: ((Array<TaxCurrencyConversionPreviousAttributes>) | (null));
            "total_money"?: ((MoneyValuePreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "voided_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "credit_note.balance_updated";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "allocated_money": MoneyValue;
            "available_money": MoneyValue;
            "buyer_tax_identity": ((TaxIdentity) | (null));
            "created_at": string;
            "credit_note_id": string;
            "credit_note_number"?: string;
            "external_reference_id": string | null;
            "invoice"?: ExpandedInvoiceSummary;
            "invoice_id": string;
            "issued_at"?: string;
            "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
            "line_items": Array<CreditNoteLineItem>;
            "memo": string | null;
            "merchant_id": string;
            "pending_refund_money": MoneyValue;
            "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
            "refunded_money": MoneyValue;
            "seller_tax_identity": ((TaxIdentity) | (null));
            "status": "draft" | "issued" | "voided" | (string & {});
            "supported_actions": Array<"issue" | "void" | (string & {})>;
            "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
            "tax_currency_conversions": Array<TaxCurrencyConversion>;
            "total_money": MoneyValue;
            "updated_at": string;
            "version": number;
            "voided_at"?: string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "allocated_money"?: ((MoneyValuePreviousAttributes) | (null));
            "available_money"?: ((MoneyValuePreviousAttributes) | (null));
            "buyer_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "credit_note_id"?: ((string) | (null));
            "credit_note_number"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "invoice"?: ((ExpandedInvoiceSummaryPreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "issued_at"?: ((string) | (null));
            "latest_refund_status"?: (("pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {})) | (null));
            "line_items"?: ((Array<CreditNoteLineItemPreviousAttributes>) | (null));
            "memo"?: ((string) | (null));
            "merchant_id"?: ((string) | (null));
            "pending_refund_money"?: ((MoneyValuePreviousAttributes) | (null));
            "reason"?: (("returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {}))
                | (null));
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            "seller_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            "status"?: (("draft" | "issued" | "voided" | (string & {})) | (null));
            "supported_actions"?: ((Array<"issue" | "void" | (string & {})>) | (null));
            "tax_breakdowns"?: ((Array<CreditNoteTaxBreakdownPreviousAttributes>) | (null));
            "tax_currency_conversions"?: ((Array<TaxCurrencyConversionPreviousAttributes>) | (null));
            "total_money"?: ((MoneyValuePreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "voided_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "credit_note.balance_updated";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "credit_note.balance_updated";
});
/**
 * The `credit_note.balance_updated` webhook payload for the `installed_merchants` event source.
 * Fields shared by partner webhook payloads.
 */
export type CreditNoteBalanceUpdatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.allocated_money (Required): {@link MoneyValue}. Credit applied to
     * the invoice, net of reversed allocations. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. object.available_money (Required): {@link MoneyValue}.
     * Credit available to allocate or refund. Zero on draft and voided notes. On issued notes,
     * total_money equals allocated_money plus pending_refund_money plus refunded_money plus
     * available_money. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code. object.buyer_tax_identity (Required): {@link TaxIdentity} or null. Identity
     * frozen on the source invoice at issue. Later profile edits do not change this document.
     * `null` when no buyer tax identity was captured on the source invoice. Customer deletion
     * preserves identities captured on issued invoices and credit notes.
     * object.buyer_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal
     * identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer,
     * automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider,
     * which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an
     * owned collection in display order; replacing the array requires the parent's
     * expected_version. Existing entries retain their document_tax_id; omit an entry to remove it,
     * or omit its ID to add one. object.buyer_tax_identity.anyOf[2] (Value): null.
     * object.created_at (Required): string. When the credit note was created. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.credit_note_id (Required): string. Unique identifier
     * of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". object.credit_note_number
     * (Optional): string. Assigned at issue and stable from then on. Absent while the credit note
     * is a draft. object.external_reference_id (Required): string or null. Caller-owned identifier
     * for this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842". object.invoice (Optional): {@link ExpandedInvoiceSummary}.
     * Summary of the source invoice. Returned only with expand=invoice. An invoice's summary
     * fields, including status, due date, and paid, outstanding, and refunded amounts, returned
     * when the invoice is expanded. object.invoice_id (Required): string. The invoice this credit
     * note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". object.issued_at (Optional):
     * string. When the credit note was issued. Absent on a draft. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.latest_refund_status (Optional): string. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed". object.line_items
     * (Required): Array of {@link CreditNoteLineItem}. Itemized corrections against frozen invoice
     * lines. Amount and quantity corrections share each source line's remaining value, discount,
     * and tax across issued credit notes that have not been voided. Drafts reserve no credit.
     * object.line_items[] (Value): {@link CreditNoteLineItem}. One correction calculated from the
     * frozen invoice line's remaining billed value, discount, and tax. The source line's inclusive
     * or additive tax mode is preserved. Current catalog prices and tax settings do not affect the
     * correction. Stored issued values are never recalculated by a read. object.memo (Required):
     * string or null. Free text shown on the credit note, up to 4096 characters. `null` when
     * unset. object.merchant_id (Required): string. The merchant that owns the credit note.
     * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.pending_refund_money (Required): {@link
     * MoneyValue}. Credit reserved by linked refunds that have not resolved yet. Released if a
     * refund fails or is canceled. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.reason (Required): string. Why the invoice is being corrected.
     * Shown on the credit note document. Value enum: "returned_goods", "order_adjustment",
     * "billing_error", "goodwill", "other". object.refunded_money (Required): {@link MoneyValue}.
     * Credit consumed by linked refunds that succeeded. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. object.seller_tax_identity (Required): {@link
     * TaxIdentity} or null. Identity frozen on the source invoice at issue. Later profile edits do
     * not change this document. `null` when no seller tax identity was captured.
     * object.seller_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal
     * identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer,
     * automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider,
     * which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an
     * owned collection in display order; replacing the array requires the parent's
     * expected_version. Existing entries retain their document_tax_id; omit an entry to remove it,
     * or omit its ID to add one. object.seller_tax_identity.anyOf[2] (Value): null. object.status
     * (Required): string. draft while the credit note is editable, issued once it is numbered and
     * frozen, voided once withdrawn. Value enum: "draft", "issued", "voided".
     * object.supported_actions (Required): Array of string. Lifecycle actions Flint accepts for
     * this resource now, based on stored state. Independent of the caller's permissions; each
     * action still requires its route's scope. Always [] when no action is available. [] enum:
     * "issue", "void". object.supported_actions[] (Value): string. Value enum: "issue", "void".
     * object.tax_breakdowns (Optional): Array of {@link CreditNoteTaxBreakdown}. Tax credited on
     * the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
     * frozen tax rows match the corrections. object.tax_breakdowns[] (Value): {@link
     * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
     * line. object.tax_currency_conversions (Required): Array of {@link TaxCurrencyConversion}.
     * The credit note's VAT stated in the currency of the country that charges it, frozen at
     * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source
     * from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
     * converted the same way. Always [] on drafts and when the invoice froze no conversion. The
     * credit note PDF prints the same figures. object.tax_currency_conversions[] (Value): {@link
     * TaxCurrencyConversion}. VAT on an issued document converted into the currency of the country
     * whose VAT is charged. object.total_money (Required): {@link MoneyValue}. The face value of
     * the credit note, the sum of its lines. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. object.updated_at (Required): string. When the credit note
     * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current credit note version. Send this as expected_version when updating the draft.
     * Format: int64. minimum: 1. object.voided_at (Optional): string. When the credit note was
     * voided. Absent unless its status is voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous values of changed
     * top-level fields in data.object, at this delivery's API version. Nested changes include the
     * whole previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.allocated_money (Optional): {@link MoneyValuePreviousAttributes} or
     * null. Credit applied to the invoice, net of reversed allocations.
     * previous_attributes.allocated_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.allocated_money.anyOf[2] (Value): null.
     * previous_attributes.available_money (Optional): {@link MoneyValuePreviousAttributes} or
     * null. Credit available to allocate or refund. Zero on draft and voided notes. On issued
     * notes, total_money equals allocated_money plus pending_refund_money plus refunded_money plus
     * available_money. previous_attributes.available_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.available_money.anyOf[2] (Value): null.
     * previous_attributes.buyer_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or
     * null. Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no buyer tax identity was captured on the source invoice. Customer
     * deletion preserves identities captured on issued invoices and credit notes.
     * previous_attributes.buyer_tax_identity.anyOf[1] (Value): {@link
     * TaxIdentityPreviousAttributes}. previous_attributes.buyer_tax_identity.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. When the credit note was
     * created. previous_attributes.created_at.anyOf[1] (Value): string. When the credit note was
     * created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.credit_note_id
     * (Optional): string or null. Unique identifier of the credit note.
     * previous_attributes.credit_note_id.anyOf[1] (Value): string. Unique identifier of the credit
     * note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". previous_attributes.credit_note_id.anyOf[2]
     * (Value): null. previous_attributes.credit_note_number (Optional): string or null. Assigned
     * at issue and stable from then on. Absent while the credit note is a draft.
     * previous_attributes.credit_note_number.anyOf[1] (Value): string. Assigned at issue and
     * stable from then on. Absent while the credit note is a draft.
     * previous_attributes.credit_note_number.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system. `null` when unset.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842". previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.invoice (Optional): {@link ExpandedInvoiceSummaryPreviousAttributes} or
     * null. Summary of the source invoice. Returned only with expand=invoice.
     * previous_attributes.invoice.anyOf[1] (Value): {@link
     * ExpandedInvoiceSummaryPreviousAttributes}. previous_attributes.invoice.anyOf[2] (Value):
     * null. previous_attributes.invoice_id (Optional): string or null. The invoice this credit
     * note corrects. previous_attributes.invoice_id.anyOf[1] (Value): string. The invoice this
     * credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     * previous_attributes.invoice_id.anyOf[2] (Value): null. previous_attributes.issued_at
     * (Optional): string or null. When the credit note was issued. Absent on a draft.
     * previous_attributes.issued_at.anyOf[1] (Value): string. When the credit note was issued.
     * Absent on a draft. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.issued_at.anyOf[2] (Value): null.
     * previous_attributes.latest_refund_status (Optional): string or null. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed".
     * previous_attributes.latest_refund_status.anyOf[1] (Value): string. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed".
     * previous_attributes.latest_refund_status.anyOf[2] (Value): null.
     * previous_attributes.line_items (Optional): Array of {@link
     * CreditNoteLineItemPreviousAttributes} or null. Itemized corrections against frozen invoice
     * lines. Amount and quantity corrections share each source line's remaining value, discount,
     * and tax across issued credit notes that have not been voided. Drafts reserve no credit.
     * previous_attributes.line_items.anyOf[1] (Value): Array of {@link
     * CreditNoteLineItemPreviousAttributes}. Itemized corrections against frozen invoice lines.
     * Amount and quantity corrections share each source line's remaining value, discount, and tax
     * across issued credit notes that have not been voided. Drafts reserve no credit.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * CreditNoteLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.memo (Optional): string or null. Free text shown on the credit
     * note, up to 4096 characters. `null` when unset. previous_attributes.memo.anyOf[1] (Value):
     * string. Free text shown on the credit note, up to 4096 characters. `null` when unset.
     * previous_attributes.memo.anyOf[2] (Value): null. previous_attributes.merchant_id (Optional):
     * string or null. The merchant that owns the credit note.
     * previous_attributes.merchant_id.anyOf[1] (Value): string. The merchant that owns the credit
     * note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". previous_attributes.merchant_id.anyOf[2]
     * (Value): null. previous_attributes.pending_refund_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Credit reserved by linked refunds that have not
     * resolved yet. Released if a refund fails or is canceled.
     * previous_attributes.pending_refund_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.pending_refund_money.anyOf[2] (Value):
     * null. previous_attributes.reason (Optional): string or null. Why the invoice is being
     * corrected. Shown on the credit note document. Value enum: "returned_goods",
     * "order_adjustment", "billing_error", "goodwill", "other".
     * previous_attributes.reason.anyOf[1] (Value): string. Why the invoice is being corrected.
     * Shown on the credit note document. Value enum: "returned_goods", "order_adjustment",
     * "billing_error", "goodwill", "other". previous_attributes.reason.anyOf[2] (Value): null.
     * previous_attributes.refunded_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * Credit consumed by linked refunds that succeeded.
     * previous_attributes.refunded_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.refunded_money.anyOf[2] (Value): null.
     * previous_attributes.seller_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or
     * null. Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no seller tax identity was captured.
     * previous_attributes.seller_tax_identity.anyOf[1] (Value): {@link
     * TaxIdentityPreviousAttributes}. previous_attributes.seller_tax_identity.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. draft while the credit note is
     * editable, issued once it is numbered and frozen, voided once withdrawn. Value enum: "draft",
     * "issued", "voided". previous_attributes.status.anyOf[1] (Value): string. draft while the
     * credit note is editable, issued once it is numbered and frozen, voided once withdrawn. Value
     * enum: "draft", "issued", "voided". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions
     * Flint accepts for this resource now, based on stored state. Independent of the caller's
     * permissions; each action still requires its route's scope. Always [] when no action is
     * available. [] enum: "issue", "void". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Lifecycle actions Flint accepts for this resource now, based on stored
     * state. Independent of the caller's permissions; each action still requires its route's
     * scope. Always [] when no action is available. [] enum: "issue", "void".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "issue",
     * "void". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.tax_breakdowns (Optional): Array of {@link
     * CreditNoteTaxBreakdownPreviousAttributes} or null. Tax credited on the corrected lines,
     * apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match
     * the corrections. previous_attributes.tax_breakdowns.anyOf[1] (Value): Array of {@link
     * CreditNoteTaxBreakdownPreviousAttributes}. Tax credited on the corrected lines, apportioned
     * from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the
     * corrections. previous_attributes.tax_breakdowns.anyOf[1][] (Value): {@link
     * CreditNoteTaxBreakdownPreviousAttributes}. previous_attributes.tax_breakdowns.anyOf[2]
     * (Value): null. previous_attributes.tax_currency_conversions (Optional): Array of {@link
     * TaxCurrencyConversionPreviousAttributes} or null. The credit note's VAT stated in the
     * currency of the country that charges it, frozen at issue. Each entry reuses the invoice's
     * currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions,
     * with this note's credited VAT and taxable amount converted the same way. Always [] on drafts
     * and when the invoice froze no conversion. The credit note PDF prints the same figures.
     * previous_attributes.tax_currency_conversions.anyOf[1] (Value): Array of {@link
     * TaxCurrencyConversionPreviousAttributes}. The credit note's VAT stated in the currency of
     * the country that charges it, frozen at issue. Each entry reuses the invoice's currency,
     * exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this
     * note's credited VAT and taxable amount converted the same way. Always [] on drafts and when
     * the invoice froze no conversion. The credit note PDF prints the same figures.
     * previous_attributes.tax_currency_conversions.anyOf[1][] (Value): {@link
     * TaxCurrencyConversionPreviousAttributes}.
     * previous_attributes.tax_currency_conversions.anyOf[2] (Value): null.
     * previous_attributes.total_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * The face value of the credit note, the sum of its lines.
     * previous_attributes.total_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.total_money.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. When the credit note last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the credit note last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Current credit note
     * version. Send this as expected_version when updating the draft.
     * previous_attributes.version.anyOf[1] (Value): integer. Current credit note version. Send
     * this as expected_version when updating the draft. Format: int64. minimum: 1.
     * previous_attributes.version.anyOf[2] (Value): null. previous_attributes.voided_at
     * (Optional): string or null. When the credit note was voided. Absent unless its status is
     * voided. previous_attributes.voided_at.anyOf[1] (Value): string. When the credit note was
     * voided. Absent unless its status is voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * allocated_money (Required): {@link MoneyValue}. Credit applied to the invoice, net of
         * reversed allocations. Monetary amount represented as integer minor units plus an ISO
         * 4217 currency code. available_money (Required): {@link MoneyValue}. Credit available to
         * allocate or refund. Zero on draft and voided notes. On issued notes, total_money equals
         * allocated_money plus pending_refund_money plus refunded_money plus available_money.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * buyer_tax_identity (Required): {@link TaxIdentity} or null. Identity frozen on the
         * source invoice at issue. Later profile edits do not change this document. `null` when no
         * buyer tax identity was captured on the source invoice. Customer deletion preserves
         * identities captured on issued invoices and credit notes. buyer_tax_identity.anyOf[1]
         * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
         * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID
         * for an EU, GB, AU or NZ destination to its tax provider, which can apply a reverse
         * charge; other IDs do not change tax treatment. Tax IDs are an owned collection in
         * display order; replacing the array requires the parent's expected_version. Existing
         * entries retain their document_tax_id; omit an entry to remove it, or omit its ID to add
         * one. buyer_tax_identity.anyOf[2] (Value): null. created_at (Required): string. When the
         * credit note was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * credit_note_id (Required): string. Unique identifier of the credit note. Example:
         * "cn_01KEZF7C00N1TRRCVDNY8S471H". credit_note_number (Optional): string. Assigned at
         * issue and stable from then on. Absent while the credit note is a draft.
         * external_reference_id (Required): string or null. Caller-owned identifier for this
         * resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
         * Example: "warehouse-1842". invoice (Optional): {@link ExpandedInvoiceSummary}. Summary
         * of the source invoice. Returned only with expand=invoice. An invoice's summary fields,
         * including status, due date, and paid, outstanding, and refunded amounts, returned when
         * the invoice is expanded. invoice_id (Required): string. The invoice this credit note
         * corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". issued_at (Optional): string. When
         * the credit note was issued. Absent on a draft. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". latest_refund_status (Optional): string. Status of the latest
         * refund requested through this credit note. Absent when the note has no requested refund.
         * Value enum: "pending", "succeeded", "partially_succeeded", "failed". line_items
         * (Required): Array of {@link CreditNoteLineItem}. Itemized corrections against frozen
         * invoice lines. Amount and quantity corrections share each source line's remaining value,
         * discount, and tax across issued credit notes that have not been voided. Drafts reserve
         * no credit. line_items[] (Value): {@link CreditNoteLineItem}. One correction calculated
         * from the frozen invoice line's remaining billed value, discount, and tax. The source
         * line's inclusive or additive tax mode is preserved. Current catalog prices and tax
         * settings do not affect the correction. Stored issued values are never recalculated by a
         * read. memo (Required): string or null. Free text shown on the credit note, up to 4096
         * characters. `null` when unset. merchant_id (Required): string. The merchant that owns
         * the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". pending_refund_money
         * (Required): {@link MoneyValue}. Credit reserved by linked refunds that have not resolved
         * yet. Released if a refund fails or is canceled. Monetary amount represented as integer
         * minor units plus an ISO 4217 currency code. reason (Required): string. Why the invoice
         * is being corrected. Shown on the credit note document. Value enum: "returned_goods",
         * "order_adjustment", "billing_error", "goodwill", "other". refunded_money (Required):
         * {@link MoneyValue}. Credit consumed by linked refunds that succeeded. Monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. seller_tax_identity
         * (Required): {@link TaxIdentity} or null. Identity frozen on the source invoice at issue.
         * Later profile edits do not change this document. `null` when no seller tax identity was
         * captured. seller_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided
         * legal identity displayed on invoices and credit notes. Flint does not verify IDs. On a
         * customer, automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax
         * provider, which can apply a reverse charge; other IDs do not change tax treatment. Tax
         * IDs are an owned collection in display order; replacing the array requires the parent's
         * expected_version. Existing entries retain their document_tax_id; omit an entry to remove
         * it, or omit its ID to add one. seller_tax_identity.anyOf[2] (Value): null. status
         * (Required): string. draft while the credit note is editable, issued once it is numbered
         * and frozen, voided once withdrawn. Value enum: "draft", "issued", "voided".
         * supported_actions (Required): Array of string. Lifecycle actions Flint accepts for this
         * resource now, based on stored state. Independent of the caller's permissions; each
         * action still requires its route's scope. Always [] when no action is available. [] enum:
         * "issue", "void". supported_actions[] (Value): string. Value enum: "issue", "void".
         * tax_breakdowns (Optional): Array of {@link CreditNoteTaxBreakdown}. Tax credited on the
         * corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
         * frozen tax rows match the corrections. tax_breakdowns[] (Value): {@link
         * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
         * line. tax_currency_conversions (Required): Array of {@link TaxCurrencyConversion}. The
         * credit note's VAT stated in the currency of the country that charges it, frozen at
         * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
         * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and
         * taxable amount converted the same way. Always [] on drafts and when the invoice froze no
         * conversion. The credit note PDF prints the same figures. tax_currency_conversions[]
         * (Value): {@link TaxCurrencyConversion}. VAT on an issued document converted into the
         * currency of the country whose VAT is charged. total_money (Required): {@link
         * MoneyValue}. The face value of the credit note, the sum of its lines. Monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. updated_at
         * (Required): string. When the credit note last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current credit note version. Send
         * this as expected_version when updating the draft. Format: int64. minimum: 1. voided_at
         * (Optional): string. When the credit note was voided. Absent unless its status is voided.
         * Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * Credit applied to the invoice, net of reversed allocations. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "allocated_money": MoneyValue;
            /**
             * Credit available to allocate or refund. Zero on draft and voided notes. On issued
             * notes, total_money equals allocated_money plus pending_refund_money plus
             * refunded_money plus available_money. Monetary amount represented as integer minor
             * units plus an ISO 4217 currency code.
             */
            "available_money": MoneyValue;
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no buyer tax identity was captured on the source invoice.
             * Customer deletion preserves identities captured on issued invoices and credit notes.
             * anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on
             * invoices and credit notes. Flint does not verify IDs. On a customer, automatic tax
             * sends the tax ID for an EU, GB, AU or NZ destination to its tax provider, which can
             * apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "buyer_tax_identity": ((TaxIdentity) | (null));
            /**
             * When the credit note was created. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /** Unique identifier of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". */
            "credit_note_id": string;
            /**
             * Assigned at issue and stable from then on. Absent while the credit note is a draft.
             */
            "credit_note_number"?: string;
            /**
             * Caller-owned identifier for this resource in an external system. `null` when unset.
             * minLength: 1. maxLength: 255. Example: "warehouse-1842".
             */
            "external_reference_id": string | null;
            /**
             * Summary of the source invoice. Returned only with expand=invoice. An invoice's
             * summary fields, including status, due date, and paid, outstanding, and refunded
             * amounts, returned when the invoice is expanded.
             */
            "invoice"?: ExpandedInvoiceSummary;
            /** The invoice this credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
            "invoice_id": string;
            /**
             * When the credit note was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "issued_at"?: string;
            /**
             * Status of the latest refund requested through this credit note. Absent when the note
             * has no requested refund. Value enum: "pending", "succeeded", "partially_succeeded",
             * "failed".
             */
            "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
            /**
             * Itemized corrections against frozen invoice lines. Amount and quantity corrections
             * share each source line's remaining value, discount, and tax across issued credit
             * notes that have not been voided. Drafts reserve no credit. [] (Value): {@link
             * CreditNoteLineItem}. One correction calculated from the frozen invoice line's
             * remaining billed value, discount, and tax. The source line's inclusive or additive
             * tax mode is preserved. Current catalog prices and tax settings do not affect the
             * correction. Stored issued values are never recalculated by a read.
             */
            "line_items": Array<CreditNoteLineItem>;
            /** Free text shown on the credit note, up to 4096 characters. `null` when unset. */
            "memo": string | null;
            /**
             * The merchant that owns the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Credit reserved by linked refunds that have not resolved yet. Released if a refund
             * fails or is canceled. Monetary amount represented as integer minor units plus an ISO
             * 4217 currency code.
             */
            "pending_refund_money": MoneyValue;
            /**
             * Why the invoice is being corrected. Shown on the credit note document. Value enum:
             * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other".
             */
            "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
            /**
             * Credit consumed by linked refunds that succeeded. Monetary amount represented as
             * integer minor units plus an ISO 4217 currency code.
             */
            "refunded_money": MoneyValue;
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no seller tax identity was captured. anyOf[1] (Value):
             * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
             * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax
             * ID for an EU, GB, AU or NZ destination to its tax provider, which can apply a
             * reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "seller_tax_identity": ((TaxIdentity) | (null));
            /**
             * draft while the credit note is editable, issued once it is numbered and frozen,
             * voided once withdrawn. Value enum: "draft", "issued", "voided".
             */
            "status": "draft" | "issued" | "voided" | (string & {});
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "issue", "void". [] (Value):
             * string. Value enum: "issue", "void".
             */
            "supported_actions": Array<"issue" | "void" | (string & {})>;
            /**
             * Tax credited on the corrected lines, apportioned from the invoice's frozen tax
             * breakdowns. Empty when no frozen tax rows match the corrections. [] (Value): {@link
             * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit
             * note line.
             */
            "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
            /**
             * The credit note's VAT stated in the currency of the country that charges it, frozen
             * at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
             * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT
             * and taxable amount converted the same way. Always [] on drafts and when the invoice
             * froze no conversion. The credit note PDF prints the same figures. [] (Value): {@link
             * TaxCurrencyConversion}. VAT on an issued document converted into the currency of the
             * country whose VAT is charged.
             */
            "tax_currency_conversions": Array<TaxCurrencyConversion>;
            /**
             * The face value of the credit note, the sum of its lines. Monetary amount represented
             * as integer minor units plus an ISO 4217 currency code.
             */
            "total_money": MoneyValue;
            /**
             * When the credit note last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * Current credit note version. Send this as expected_version when updating the draft.
             * Format: int64. minimum: 1.
             */
            "version": number;
            /**
             * When the credit note was voided. Absent unless its status is voided. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at"?: string;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. allocated_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Credit applied to the invoice, net of reversed
         * allocations. allocated_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * allocated_money.anyOf[2] (Value): null. available_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Credit available to allocate or refund. Zero on
         * draft and voided notes. On issued notes, total_money equals allocated_money plus
         * pending_refund_money plus refunded_money plus available_money. available_money.anyOf[1]
         * (Value): {@link MoneyValuePreviousAttributes}. available_money.anyOf[2] (Value): null.
         * buyer_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or null. Identity
         * frozen on the source invoice at issue. Later profile edits do not change this document.
         * `null` when no buyer tax identity was captured on the source invoice. Customer deletion
         * preserves identities captured on issued invoices and credit notes.
         * buyer_tax_identity.anyOf[1] (Value): {@link TaxIdentityPreviousAttributes}.
         * buyer_tax_identity.anyOf[2] (Value): null. created_at (Optional): string or null. When
         * the credit note was created. created_at.anyOf[1] (Value): string. When the credit note
         * was created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. credit_note_id (Optional): string or null. Unique identifier of the
         * credit note. credit_note_id.anyOf[1] (Value): string. Unique identifier of the credit
         * note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". credit_note_id.anyOf[2] (Value): null.
         * credit_note_number (Optional): string or null. Assigned at issue and stable from then
         * on. Absent while the credit note is a draft. credit_note_number.anyOf[1] (Value):
         * string. Assigned at issue and stable from then on. Absent while the credit note is a
         * draft. credit_note_number.anyOf[2] (Value): null. external_reference_id (Optional):
         * string or null. Caller-owned identifier for this resource in an external system. `null`
         * when unset. external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for
         * this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null. invoice
         * (Optional): {@link ExpandedInvoiceSummaryPreviousAttributes} or null. Summary of the
         * source invoice. Returned only with expand=invoice. invoice.anyOf[1] (Value): {@link
         * ExpandedInvoiceSummaryPreviousAttributes}. invoice.anyOf[2] (Value): null. invoice_id
         * (Optional): string or null. The invoice this credit note corrects. invoice_id.anyOf[1]
         * (Value): string. The invoice this credit note corrects. Example:
         * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null. issued_at
         * (Optional): string or null. When the credit note was issued. Absent on a draft.
         * issued_at.anyOf[1] (Value): string. When the credit note was issued. Absent on a draft.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". issued_at.anyOf[2] (Value): null.
         * latest_refund_status (Optional): string or null. Status of the latest refund requested
         * through this credit note. Absent when the note has no requested refund. Value enum:
         * "pending", "succeeded", "partially_succeeded", "failed". latest_refund_status.anyOf[1]
         * (Value): string. Status of the latest refund requested through this credit note. Absent
         * when the note has no requested refund. Value enum: "pending", "succeeded",
         * "partially_succeeded", "failed". latest_refund_status.anyOf[2] (Value): null. line_items
         * (Optional): Array of {@link CreditNoteLineItemPreviousAttributes} or null. Itemized
         * corrections against frozen invoice lines. Amount and quantity corrections share each
         * source line's remaining value, discount, and tax across issued credit notes that have
         * not been voided. Drafts reserve no credit. line_items.anyOf[1] (Value): Array of {@link
         * CreditNoteLineItemPreviousAttributes}. Itemized corrections against frozen invoice
         * lines. Amount and quantity corrections share each source line's remaining value,
         * discount, and tax across issued credit notes that have not been voided. Drafts reserve
         * no credit. line_items.anyOf[1][] (Value): {@link CreditNoteLineItemPreviousAttributes}.
         * line_items.anyOf[2] (Value): null. memo (Optional): string or null. Free text shown on
         * the credit note, up to 4096 characters. `null` when unset. memo.anyOf[1] (Value):
         * string. Free text shown on the credit note, up to 4096 characters. `null` when unset.
         * memo.anyOf[2] (Value): null. merchant_id (Optional): string or null. The merchant that
         * owns the credit note. merchant_id.anyOf[1] (Value): string. The merchant that owns the
         * credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value):
         * null. pending_refund_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * Credit reserved by linked refunds that have not resolved yet. Released if a refund fails
         * or is canceled. pending_refund_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. pending_refund_money.anyOf[2] (Value): null. reason
         * (Optional): string or null. Why the invoice is being corrected. Shown on the credit note
         * document. Value enum: "returned_goods", "order_adjustment", "billing_error", "goodwill",
         * "other". reason.anyOf[1] (Value): string. Why the invoice is being corrected. Shown on
         * the credit note document. Value enum: "returned_goods", "order_adjustment",
         * "billing_error", "goodwill", "other". reason.anyOf[2] (Value): null. refunded_money
         * (Optional): {@link MoneyValuePreviousAttributes} or null. Credit consumed by linked
         * refunds that succeeded. refunded_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. refunded_money.anyOf[2] (Value): null.
         * seller_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or null. Identity
         * frozen on the source invoice at issue. Later profile edits do not change this document.
         * `null` when no seller tax identity was captured. seller_tax_identity.anyOf[1] (Value):
         * {@link TaxIdentityPreviousAttributes}. seller_tax_identity.anyOf[2] (Value): null.
         * status (Optional): string or null. draft while the credit note is editable, issued once
         * it is numbered and frozen, voided once withdrawn. Value enum: "draft", "issued",
         * "voided". status.anyOf[1] (Value): string. draft while the credit note is editable,
         * issued once it is numbered and frozen, voided once withdrawn. Value enum: "draft",
         * "issued", "voided". status.anyOf[2] (Value): null. supported_actions (Optional): Array
         * of string or null. Lifecycle actions Flint accepts for this resource now, based on
         * stored state. Independent of the caller's permissions; each action still requires its
         * route's scope. Always [] when no action is available. [] enum: "issue", "void".
         * supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions Flint accepts for
         * this resource now, based on stored state. Independent of the caller's permissions; each
         * action still requires its route's scope. Always [] when no action is available. [] enum:
         * "issue", "void". supported_actions.anyOf[1][] (Value): string. Value enum: "issue",
         * "void". supported_actions.anyOf[2] (Value): null. tax_breakdowns (Optional): Array of
         * {@link CreditNoteTaxBreakdownPreviousAttributes} or null. Tax credited on the corrected
         * lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax
         * rows match the corrections. tax_breakdowns.anyOf[1] (Value): Array of {@link
         * CreditNoteTaxBreakdownPreviousAttributes}. Tax credited on the corrected lines,
         * apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows
         * match the corrections. tax_breakdowns.anyOf[1][] (Value): {@link
         * CreditNoteTaxBreakdownPreviousAttributes}. tax_breakdowns.anyOf[2] (Value): null.
         * tax_currency_conversions (Optional): Array of {@link
         * TaxCurrencyConversionPreviousAttributes} or null. The credit note's VAT stated in the
         * currency of the country that charges it, frozen at issue. Each entry reuses the
         * invoice's currency, exchange_rate, rate_date, and rate_source from
         * snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
         * converted the same way. Always [] on drafts and when the invoice froze no conversion.
         * The credit note PDF prints the same figures. tax_currency_conversions.anyOf[1] (Value):
         * Array of {@link TaxCurrencyConversionPreviousAttributes}. The credit note's VAT stated
         * in the currency of the country that charges it, frozen at issue. Each entry reuses the
         * invoice's currency, exchange_rate, rate_date, and rate_source from
         * snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
         * converted the same way. Always [] on drafts and when the invoice froze no conversion.
         * The credit note PDF prints the same figures. tax_currency_conversions.anyOf[1][]
         * (Value): {@link TaxCurrencyConversionPreviousAttributes}.
         * tax_currency_conversions.anyOf[2] (Value): null. total_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. The face value of the credit note, the sum of its
         * lines. total_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * total_money.anyOf[2] (Value): null. updated_at (Optional): string or null. When the
         * credit note last changed. updated_at.anyOf[1] (Value): string. When the credit note last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Current credit note version. Send
         * this as expected_version when updating the draft. version.anyOf[1] (Value): integer.
         * Current credit note version. Send this as expected_version when updating the draft.
         * Format: int64. minimum: 1. version.anyOf[2] (Value): null. voided_at (Optional): string
         * or null. When the credit note was voided. Absent unless its status is voided.
         * voided_at.anyOf[1] (Value): string. When the credit note was voided. Absent unless its
         * status is voided. Format: date-time. Example: "2026-08-02T16:00:00Z". voided_at.anyOf[2]
         * (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Credit applied to the invoice, net of reversed allocations. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "allocated_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Credit available to allocate or refund. Zero on draft and voided notes. On issued
             * notes, total_money equals allocated_money plus pending_refund_money plus
             * refunded_money plus available_money. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no buyer tax identity was captured on the source invoice.
             * Customer deletion preserves identities captured on issued invoices and credit notes.
             * anyOf[1] (Value): {@link TaxIdentityPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            /**
             * When the credit note was created. anyOf[1] (Value): string. When the credit note was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Unique identifier of the credit note. anyOf[1] (Value): string. Unique identifier of
             * the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". anyOf[2] (Value): null.
             */
            "credit_note_id"?: ((string) | (null));
            /**
             * Assigned at issue and stable from then on. Absent while the credit note is a draft.
             * anyOf[1] (Value): string. Assigned at issue and stable from then on. Absent while
             * the credit note is a draft. anyOf[2] (Value): null.
             */
            "credit_note_number"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. `null` when unset.
             * anyOf[1] (Value): string. Caller-owned identifier for this resource in an external
             * system. `null` when unset. minLength: 1. maxLength: 255. Example: "warehouse-1842".
             * anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Summary of the source invoice. Returned only with expand=invoice. anyOf[1] (Value):
             * {@link ExpandedInvoiceSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "invoice"?: ((ExpandedInvoiceSummaryPreviousAttributes) | (null));
            /**
             * The invoice this credit note corrects. anyOf[1] (Value): string. The invoice this
             * credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". anyOf[2] (Value):
             * null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * When the credit note was issued. Absent on a draft. anyOf[1] (Value): string. When
             * the credit note was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "issued_at"?: ((string) | (null));
            /**
             * Status of the latest refund requested through this credit note. Absent when the note
             * has no requested refund. Value enum: "pending", "succeeded", "partially_succeeded",
             * "failed". anyOf[1] (Value): string. Status of the latest refund requested through
             * this credit note. Absent when the note has no requested refund. Value enum:
             * "pending", "succeeded", "partially_succeeded", "failed". anyOf[2] (Value): null.
             */
            "latest_refund_status"?: (("pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {})) | (null));
            /**
             * Itemized corrections against frozen invoice lines. Amount and quantity corrections
             * share each source line's remaining value, discount, and tax across issued credit
             * notes that have not been voided. Drafts reserve no credit. anyOf[1] (Value): Array
             * of {@link CreditNoteLineItemPreviousAttributes}. Itemized corrections against frozen
             * invoice lines. Amount and quantity corrections share each source line's remaining
             * value, discount, and tax across issued credit notes that have not been voided.
             * Drafts reserve no credit. anyOf[1][] (Value): {@link
             * CreditNoteLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<CreditNoteLineItemPreviousAttributes>) | (null));
            /**
             * Free text shown on the credit note, up to 4096 characters. `null` when unset.
             * anyOf[1] (Value): string. Free text shown on the credit note, up to 4096 characters.
             * `null` when unset. anyOf[2] (Value): null.
             */
            "memo"?: ((string) | (null));
            /**
             * The merchant that owns the credit note. anyOf[1] (Value): string. The merchant that
             * owns the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value):
             * null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Credit reserved by linked refunds that have not resolved yet. Released if a refund
             * fails or is canceled. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "pending_refund_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Why the invoice is being corrected. Shown on the credit note document. Value enum:
             * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other". anyOf[1]
             * (Value): string. Why the invoice is being corrected. Shown on the credit note
             * document. Value enum: "returned_goods", "order_adjustment", "billing_error",
             * "goodwill", "other". anyOf[2] (Value): null.
             */
            "reason"?: (("returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {}))
                | (null));
            /**
             * Credit consumed by linked refunds that succeeded. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no seller tax identity was captured. anyOf[1] (Value):
             * {@link TaxIdentityPreviousAttributes}. anyOf[2] (Value): null.
             */
            "seller_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            /**
             * draft while the credit note is editable, issued once it is numbered and frozen,
             * voided once withdrawn. Value enum: "draft", "issued", "voided". anyOf[1] (Value):
             * string. draft while the credit note is editable, issued once it is numbered and
             * frozen, voided once withdrawn. Value enum: "draft", "issued", "voided". anyOf[2]
             * (Value): null.
             */
            "status"?: (("draft" | "issued" | "voided" | (string & {})) | (null));
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "issue", "void". anyOf[1]
             * (Value): Array of string. Lifecycle actions Flint accepts for this resource now,
             * based on stored state. Independent of the caller's permissions; each action still
             * requires its route's scope. Always [] when no action is available. [] enum: "issue",
             * "void". anyOf[1][] (Value): string. Value enum: "issue", "void". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"issue" | "void" | (string & {})>) | (null));
            /**
             * Tax credited on the corrected lines, apportioned from the invoice's frozen tax
             * breakdowns. Empty when no frozen tax rows match the corrections. anyOf[1] (Value):
             * Array of {@link CreditNoteTaxBreakdownPreviousAttributes}. Tax credited on the
             * corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
             * frozen tax rows match the corrections. anyOf[1][] (Value): {@link
             * CreditNoteTaxBreakdownPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax_breakdowns"?: ((Array<CreditNoteTaxBreakdownPreviousAttributes>) | (null));
            /**
             * The credit note's VAT stated in the currency of the country that charges it, frozen
             * at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
             * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT
             * and taxable amount converted the same way. Always [] on drafts and when the invoice
             * froze no conversion. The credit note PDF prints the same figures. anyOf[1] (Value):
             * Array of {@link TaxCurrencyConversionPreviousAttributes}. The credit note's VAT
             * stated in the currency of the country that charges it, frozen at issue. Each entry
             * reuses the invoice's currency, exchange_rate, rate_date, and rate_source from
             * snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
             * converted the same way. Always [] on drafts and when the invoice froze no
             * conversion. The credit note PDF prints the same figures. anyOf[1][] (Value): {@link
             * TaxCurrencyConversionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax_currency_conversions"?: ((Array<TaxCurrencyConversionPreviousAttributes>) | (null));
            /**
             * The face value of the credit note, the sum of its lines. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "total_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * When the credit note last changed. anyOf[1] (Value): string. When the credit note
             * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value):
             * null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current credit note version. Send this as expected_version when updating the draft.
             * anyOf[1] (Value): integer. Current credit note version. Send this as
             * expected_version when updating the draft. Format: int64. minimum: 1. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
            /**
             * When the credit note was voided. Absent unless its status is voided. anyOf[1]
             * (Value): string. When the credit note was voided. Absent unless its status is
             * voided. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "credit_note.balance_updated". */
    "event_type"?: "credit_note.balance_updated";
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
 * The `credit_note.balance_updated` webhook payload for the `merchant` event source. Fields shared
 * by merchant webhook payloads.
 */
export type CreditNoteBalanceUpdatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.allocated_money (Required): {@link MoneyValue}. Credit applied to
     * the invoice, net of reversed allocations. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. object.available_money (Required): {@link MoneyValue}.
     * Credit available to allocate or refund. Zero on draft and voided notes. On issued notes,
     * total_money equals allocated_money plus pending_refund_money plus refunded_money plus
     * available_money. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code. object.buyer_tax_identity (Required): {@link TaxIdentity} or null. Identity
     * frozen on the source invoice at issue. Later profile edits do not change this document.
     * `null` when no buyer tax identity was captured on the source invoice. Customer deletion
     * preserves identities captured on issued invoices and credit notes.
     * object.buyer_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal
     * identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer,
     * automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider,
     * which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an
     * owned collection in display order; replacing the array requires the parent's
     * expected_version. Existing entries retain their document_tax_id; omit an entry to remove it,
     * or omit its ID to add one. object.buyer_tax_identity.anyOf[2] (Value): null.
     * object.created_at (Required): string. When the credit note was created. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.credit_note_id (Required): string. Unique identifier
     * of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". object.credit_note_number
     * (Optional): string. Assigned at issue and stable from then on. Absent while the credit note
     * is a draft. object.external_reference_id (Required): string or null. Caller-owned identifier
     * for this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842". object.invoice (Optional): {@link ExpandedInvoiceSummary}.
     * Summary of the source invoice. Returned only with expand=invoice. An invoice's summary
     * fields, including status, due date, and paid, outstanding, and refunded amounts, returned
     * when the invoice is expanded. object.invoice_id (Required): string. The invoice this credit
     * note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". object.issued_at (Optional):
     * string. When the credit note was issued. Absent on a draft. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.latest_refund_status (Optional): string. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed". object.line_items
     * (Required): Array of {@link CreditNoteLineItem}. Itemized corrections against frozen invoice
     * lines. Amount and quantity corrections share each source line's remaining value, discount,
     * and tax across issued credit notes that have not been voided. Drafts reserve no credit.
     * object.line_items[] (Value): {@link CreditNoteLineItem}. One correction calculated from the
     * frozen invoice line's remaining billed value, discount, and tax. The source line's inclusive
     * or additive tax mode is preserved. Current catalog prices and tax settings do not affect the
     * correction. Stored issued values are never recalculated by a read. object.memo (Required):
     * string or null. Free text shown on the credit note, up to 4096 characters. `null` when
     * unset. object.merchant_id (Required): string. The merchant that owns the credit note.
     * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.pending_refund_money (Required): {@link
     * MoneyValue}. Credit reserved by linked refunds that have not resolved yet. Released if a
     * refund fails or is canceled. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.reason (Required): string. Why the invoice is being corrected.
     * Shown on the credit note document. Value enum: "returned_goods", "order_adjustment",
     * "billing_error", "goodwill", "other". object.refunded_money (Required): {@link MoneyValue}.
     * Credit consumed by linked refunds that succeeded. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. object.seller_tax_identity (Required): {@link
     * TaxIdentity} or null. Identity frozen on the source invoice at issue. Later profile edits do
     * not change this document. `null` when no seller tax identity was captured.
     * object.seller_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal
     * identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer,
     * automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider,
     * which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an
     * owned collection in display order; replacing the array requires the parent's
     * expected_version. Existing entries retain their document_tax_id; omit an entry to remove it,
     * or omit its ID to add one. object.seller_tax_identity.anyOf[2] (Value): null. object.status
     * (Required): string. draft while the credit note is editable, issued once it is numbered and
     * frozen, voided once withdrawn. Value enum: "draft", "issued", "voided".
     * object.supported_actions (Required): Array of string. Lifecycle actions Flint accepts for
     * this resource now, based on stored state. Independent of the caller's permissions; each
     * action still requires its route's scope. Always [] when no action is available. [] enum:
     * "issue", "void". object.supported_actions[] (Value): string. Value enum: "issue", "void".
     * object.tax_breakdowns (Optional): Array of {@link CreditNoteTaxBreakdown}. Tax credited on
     * the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
     * frozen tax rows match the corrections. object.tax_breakdowns[] (Value): {@link
     * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
     * line. object.tax_currency_conversions (Required): Array of {@link TaxCurrencyConversion}.
     * The credit note's VAT stated in the currency of the country that charges it, frozen at
     * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source
     * from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
     * converted the same way. Always [] on drafts and when the invoice froze no conversion. The
     * credit note PDF prints the same figures. object.tax_currency_conversions[] (Value): {@link
     * TaxCurrencyConversion}. VAT on an issued document converted into the currency of the country
     * whose VAT is charged. object.total_money (Required): {@link MoneyValue}. The face value of
     * the credit note, the sum of its lines. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. object.updated_at (Required): string. When the credit note
     * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current credit note version. Send this as expected_version when updating the draft.
     * Format: int64. minimum: 1. object.voided_at (Optional): string. When the credit note was
     * voided. Absent unless its status is voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous values of changed
     * top-level fields in data.object, at this delivery's API version. Nested changes include the
     * whole previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.allocated_money (Optional): {@link MoneyValuePreviousAttributes} or
     * null. Credit applied to the invoice, net of reversed allocations.
     * previous_attributes.allocated_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.allocated_money.anyOf[2] (Value): null.
     * previous_attributes.available_money (Optional): {@link MoneyValuePreviousAttributes} or
     * null. Credit available to allocate or refund. Zero on draft and voided notes. On issued
     * notes, total_money equals allocated_money plus pending_refund_money plus refunded_money plus
     * available_money. previous_attributes.available_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.available_money.anyOf[2] (Value): null.
     * previous_attributes.buyer_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or
     * null. Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no buyer tax identity was captured on the source invoice. Customer
     * deletion preserves identities captured on issued invoices and credit notes.
     * previous_attributes.buyer_tax_identity.anyOf[1] (Value): {@link
     * TaxIdentityPreviousAttributes}. previous_attributes.buyer_tax_identity.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. When the credit note was
     * created. previous_attributes.created_at.anyOf[1] (Value): string. When the credit note was
     * created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.credit_note_id
     * (Optional): string or null. Unique identifier of the credit note.
     * previous_attributes.credit_note_id.anyOf[1] (Value): string. Unique identifier of the credit
     * note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". previous_attributes.credit_note_id.anyOf[2]
     * (Value): null. previous_attributes.credit_note_number (Optional): string or null. Assigned
     * at issue and stable from then on. Absent while the credit note is a draft.
     * previous_attributes.credit_note_number.anyOf[1] (Value): string. Assigned at issue and
     * stable from then on. Absent while the credit note is a draft.
     * previous_attributes.credit_note_number.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system. `null` when unset.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842". previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.invoice (Optional): {@link ExpandedInvoiceSummaryPreviousAttributes} or
     * null. Summary of the source invoice. Returned only with expand=invoice.
     * previous_attributes.invoice.anyOf[1] (Value): {@link
     * ExpandedInvoiceSummaryPreviousAttributes}. previous_attributes.invoice.anyOf[2] (Value):
     * null. previous_attributes.invoice_id (Optional): string or null. The invoice this credit
     * note corrects. previous_attributes.invoice_id.anyOf[1] (Value): string. The invoice this
     * credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     * previous_attributes.invoice_id.anyOf[2] (Value): null. previous_attributes.issued_at
     * (Optional): string or null. When the credit note was issued. Absent on a draft.
     * previous_attributes.issued_at.anyOf[1] (Value): string. When the credit note was issued.
     * Absent on a draft. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.issued_at.anyOf[2] (Value): null.
     * previous_attributes.latest_refund_status (Optional): string or null. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed".
     * previous_attributes.latest_refund_status.anyOf[1] (Value): string. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed".
     * previous_attributes.latest_refund_status.anyOf[2] (Value): null.
     * previous_attributes.line_items (Optional): Array of {@link
     * CreditNoteLineItemPreviousAttributes} or null. Itemized corrections against frozen invoice
     * lines. Amount and quantity corrections share each source line's remaining value, discount,
     * and tax across issued credit notes that have not been voided. Drafts reserve no credit.
     * previous_attributes.line_items.anyOf[1] (Value): Array of {@link
     * CreditNoteLineItemPreviousAttributes}. Itemized corrections against frozen invoice lines.
     * Amount and quantity corrections share each source line's remaining value, discount, and tax
     * across issued credit notes that have not been voided. Drafts reserve no credit.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * CreditNoteLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.memo (Optional): string or null. Free text shown on the credit
     * note, up to 4096 characters. `null` when unset. previous_attributes.memo.anyOf[1] (Value):
     * string. Free text shown on the credit note, up to 4096 characters. `null` when unset.
     * previous_attributes.memo.anyOf[2] (Value): null. previous_attributes.merchant_id (Optional):
     * string or null. The merchant that owns the credit note.
     * previous_attributes.merchant_id.anyOf[1] (Value): string. The merchant that owns the credit
     * note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". previous_attributes.merchant_id.anyOf[2]
     * (Value): null. previous_attributes.pending_refund_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Credit reserved by linked refunds that have not
     * resolved yet. Released if a refund fails or is canceled.
     * previous_attributes.pending_refund_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.pending_refund_money.anyOf[2] (Value):
     * null. previous_attributes.reason (Optional): string or null. Why the invoice is being
     * corrected. Shown on the credit note document. Value enum: "returned_goods",
     * "order_adjustment", "billing_error", "goodwill", "other".
     * previous_attributes.reason.anyOf[1] (Value): string. Why the invoice is being corrected.
     * Shown on the credit note document. Value enum: "returned_goods", "order_adjustment",
     * "billing_error", "goodwill", "other". previous_attributes.reason.anyOf[2] (Value): null.
     * previous_attributes.refunded_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * Credit consumed by linked refunds that succeeded.
     * previous_attributes.refunded_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.refunded_money.anyOf[2] (Value): null.
     * previous_attributes.seller_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or
     * null. Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no seller tax identity was captured.
     * previous_attributes.seller_tax_identity.anyOf[1] (Value): {@link
     * TaxIdentityPreviousAttributes}. previous_attributes.seller_tax_identity.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. draft while the credit note is
     * editable, issued once it is numbered and frozen, voided once withdrawn. Value enum: "draft",
     * "issued", "voided". previous_attributes.status.anyOf[1] (Value): string. draft while the
     * credit note is editable, issued once it is numbered and frozen, voided once withdrawn. Value
     * enum: "draft", "issued", "voided". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions
     * Flint accepts for this resource now, based on stored state. Independent of the caller's
     * permissions; each action still requires its route's scope. Always [] when no action is
     * available. [] enum: "issue", "void". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Lifecycle actions Flint accepts for this resource now, based on stored
     * state. Independent of the caller's permissions; each action still requires its route's
     * scope. Always [] when no action is available. [] enum: "issue", "void".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "issue",
     * "void". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.tax_breakdowns (Optional): Array of {@link
     * CreditNoteTaxBreakdownPreviousAttributes} or null. Tax credited on the corrected lines,
     * apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match
     * the corrections. previous_attributes.tax_breakdowns.anyOf[1] (Value): Array of {@link
     * CreditNoteTaxBreakdownPreviousAttributes}. Tax credited on the corrected lines, apportioned
     * from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the
     * corrections. previous_attributes.tax_breakdowns.anyOf[1][] (Value): {@link
     * CreditNoteTaxBreakdownPreviousAttributes}. previous_attributes.tax_breakdowns.anyOf[2]
     * (Value): null. previous_attributes.tax_currency_conversions (Optional): Array of {@link
     * TaxCurrencyConversionPreviousAttributes} or null. The credit note's VAT stated in the
     * currency of the country that charges it, frozen at issue. Each entry reuses the invoice's
     * currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions,
     * with this note's credited VAT and taxable amount converted the same way. Always [] on drafts
     * and when the invoice froze no conversion. The credit note PDF prints the same figures.
     * previous_attributes.tax_currency_conversions.anyOf[1] (Value): Array of {@link
     * TaxCurrencyConversionPreviousAttributes}. The credit note's VAT stated in the currency of
     * the country that charges it, frozen at issue. Each entry reuses the invoice's currency,
     * exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this
     * note's credited VAT and taxable amount converted the same way. Always [] on drafts and when
     * the invoice froze no conversion. The credit note PDF prints the same figures.
     * previous_attributes.tax_currency_conversions.anyOf[1][] (Value): {@link
     * TaxCurrencyConversionPreviousAttributes}.
     * previous_attributes.tax_currency_conversions.anyOf[2] (Value): null.
     * previous_attributes.total_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * The face value of the credit note, the sum of its lines.
     * previous_attributes.total_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.total_money.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. When the credit note last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the credit note last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Current credit note
     * version. Send this as expected_version when updating the draft.
     * previous_attributes.version.anyOf[1] (Value): integer. Current credit note version. Send
     * this as expected_version when updating the draft. Format: int64. minimum: 1.
     * previous_attributes.version.anyOf[2] (Value): null. previous_attributes.voided_at
     * (Optional): string or null. When the credit note was voided. Absent unless its status is
     * voided. previous_attributes.voided_at.anyOf[1] (Value): string. When the credit note was
     * voided. Absent unless its status is voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * allocated_money (Required): {@link MoneyValue}. Credit applied to the invoice, net of
         * reversed allocations. Monetary amount represented as integer minor units plus an ISO
         * 4217 currency code. available_money (Required): {@link MoneyValue}. Credit available to
         * allocate or refund. Zero on draft and voided notes. On issued notes, total_money equals
         * allocated_money plus pending_refund_money plus refunded_money plus available_money.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * buyer_tax_identity (Required): {@link TaxIdentity} or null. Identity frozen on the
         * source invoice at issue. Later profile edits do not change this document. `null` when no
         * buyer tax identity was captured on the source invoice. Customer deletion preserves
         * identities captured on issued invoices and credit notes. buyer_tax_identity.anyOf[1]
         * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
         * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID
         * for an EU, GB, AU or NZ destination to its tax provider, which can apply a reverse
         * charge; other IDs do not change tax treatment. Tax IDs are an owned collection in
         * display order; replacing the array requires the parent's expected_version. Existing
         * entries retain their document_tax_id; omit an entry to remove it, or omit its ID to add
         * one. buyer_tax_identity.anyOf[2] (Value): null. created_at (Required): string. When the
         * credit note was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * credit_note_id (Required): string. Unique identifier of the credit note. Example:
         * "cn_01KEZF7C00N1TRRCVDNY8S471H". credit_note_number (Optional): string. Assigned at
         * issue and stable from then on. Absent while the credit note is a draft.
         * external_reference_id (Required): string or null. Caller-owned identifier for this
         * resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
         * Example: "warehouse-1842". invoice (Optional): {@link ExpandedInvoiceSummary}. Summary
         * of the source invoice. Returned only with expand=invoice. An invoice's summary fields,
         * including status, due date, and paid, outstanding, and refunded amounts, returned when
         * the invoice is expanded. invoice_id (Required): string. The invoice this credit note
         * corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". issued_at (Optional): string. When
         * the credit note was issued. Absent on a draft. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". latest_refund_status (Optional): string. Status of the latest
         * refund requested through this credit note. Absent when the note has no requested refund.
         * Value enum: "pending", "succeeded", "partially_succeeded", "failed". line_items
         * (Required): Array of {@link CreditNoteLineItem}. Itemized corrections against frozen
         * invoice lines. Amount and quantity corrections share each source line's remaining value,
         * discount, and tax across issued credit notes that have not been voided. Drafts reserve
         * no credit. line_items[] (Value): {@link CreditNoteLineItem}. One correction calculated
         * from the frozen invoice line's remaining billed value, discount, and tax. The source
         * line's inclusive or additive tax mode is preserved. Current catalog prices and tax
         * settings do not affect the correction. Stored issued values are never recalculated by a
         * read. memo (Required): string or null. Free text shown on the credit note, up to 4096
         * characters. `null` when unset. merchant_id (Required): string. The merchant that owns
         * the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". pending_refund_money
         * (Required): {@link MoneyValue}. Credit reserved by linked refunds that have not resolved
         * yet. Released if a refund fails or is canceled. Monetary amount represented as integer
         * minor units plus an ISO 4217 currency code. reason (Required): string. Why the invoice
         * is being corrected. Shown on the credit note document. Value enum: "returned_goods",
         * "order_adjustment", "billing_error", "goodwill", "other". refunded_money (Required):
         * {@link MoneyValue}. Credit consumed by linked refunds that succeeded. Monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. seller_tax_identity
         * (Required): {@link TaxIdentity} or null. Identity frozen on the source invoice at issue.
         * Later profile edits do not change this document. `null` when no seller tax identity was
         * captured. seller_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided
         * legal identity displayed on invoices and credit notes. Flint does not verify IDs. On a
         * customer, automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax
         * provider, which can apply a reverse charge; other IDs do not change tax treatment. Tax
         * IDs are an owned collection in display order; replacing the array requires the parent's
         * expected_version. Existing entries retain their document_tax_id; omit an entry to remove
         * it, or omit its ID to add one. seller_tax_identity.anyOf[2] (Value): null. status
         * (Required): string. draft while the credit note is editable, issued once it is numbered
         * and frozen, voided once withdrawn. Value enum: "draft", "issued", "voided".
         * supported_actions (Required): Array of string. Lifecycle actions Flint accepts for this
         * resource now, based on stored state. Independent of the caller's permissions; each
         * action still requires its route's scope. Always [] when no action is available. [] enum:
         * "issue", "void". supported_actions[] (Value): string. Value enum: "issue", "void".
         * tax_breakdowns (Optional): Array of {@link CreditNoteTaxBreakdown}. Tax credited on the
         * corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
         * frozen tax rows match the corrections. tax_breakdowns[] (Value): {@link
         * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
         * line. tax_currency_conversions (Required): Array of {@link TaxCurrencyConversion}. The
         * credit note's VAT stated in the currency of the country that charges it, frozen at
         * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
         * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and
         * taxable amount converted the same way. Always [] on drafts and when the invoice froze no
         * conversion. The credit note PDF prints the same figures. tax_currency_conversions[]
         * (Value): {@link TaxCurrencyConversion}. VAT on an issued document converted into the
         * currency of the country whose VAT is charged. total_money (Required): {@link
         * MoneyValue}. The face value of the credit note, the sum of its lines. Monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. updated_at
         * (Required): string. When the credit note last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current credit note version. Send
         * this as expected_version when updating the draft. Format: int64. minimum: 1. voided_at
         * (Optional): string. When the credit note was voided. Absent unless its status is voided.
         * Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * Credit applied to the invoice, net of reversed allocations. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "allocated_money": MoneyValue;
            /**
             * Credit available to allocate or refund. Zero on draft and voided notes. On issued
             * notes, total_money equals allocated_money plus pending_refund_money plus
             * refunded_money plus available_money. Monetary amount represented as integer minor
             * units plus an ISO 4217 currency code.
             */
            "available_money": MoneyValue;
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no buyer tax identity was captured on the source invoice.
             * Customer deletion preserves identities captured on issued invoices and credit notes.
             * anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on
             * invoices and credit notes. Flint does not verify IDs. On a customer, automatic tax
             * sends the tax ID for an EU, GB, AU or NZ destination to its tax provider, which can
             * apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "buyer_tax_identity": ((TaxIdentity) | (null));
            /**
             * When the credit note was created. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /** Unique identifier of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". */
            "credit_note_id": string;
            /**
             * Assigned at issue and stable from then on. Absent while the credit note is a draft.
             */
            "credit_note_number"?: string;
            /**
             * Caller-owned identifier for this resource in an external system. `null` when unset.
             * minLength: 1. maxLength: 255. Example: "warehouse-1842".
             */
            "external_reference_id": string | null;
            /**
             * Summary of the source invoice. Returned only with expand=invoice. An invoice's
             * summary fields, including status, due date, and paid, outstanding, and refunded
             * amounts, returned when the invoice is expanded.
             */
            "invoice"?: ExpandedInvoiceSummary;
            /** The invoice this credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
            "invoice_id": string;
            /**
             * When the credit note was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "issued_at"?: string;
            /**
             * Status of the latest refund requested through this credit note. Absent when the note
             * has no requested refund. Value enum: "pending", "succeeded", "partially_succeeded",
             * "failed".
             */
            "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
            /**
             * Itemized corrections against frozen invoice lines. Amount and quantity corrections
             * share each source line's remaining value, discount, and tax across issued credit
             * notes that have not been voided. Drafts reserve no credit. [] (Value): {@link
             * CreditNoteLineItem}. One correction calculated from the frozen invoice line's
             * remaining billed value, discount, and tax. The source line's inclusive or additive
             * tax mode is preserved. Current catalog prices and tax settings do not affect the
             * correction. Stored issued values are never recalculated by a read.
             */
            "line_items": Array<CreditNoteLineItem>;
            /** Free text shown on the credit note, up to 4096 characters. `null` when unset. */
            "memo": string | null;
            /**
             * The merchant that owns the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Credit reserved by linked refunds that have not resolved yet. Released if a refund
             * fails or is canceled. Monetary amount represented as integer minor units plus an ISO
             * 4217 currency code.
             */
            "pending_refund_money": MoneyValue;
            /**
             * Why the invoice is being corrected. Shown on the credit note document. Value enum:
             * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other".
             */
            "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
            /**
             * Credit consumed by linked refunds that succeeded. Monetary amount represented as
             * integer minor units plus an ISO 4217 currency code.
             */
            "refunded_money": MoneyValue;
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no seller tax identity was captured. anyOf[1] (Value):
             * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
             * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax
             * ID for an EU, GB, AU or NZ destination to its tax provider, which can apply a
             * reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "seller_tax_identity": ((TaxIdentity) | (null));
            /**
             * draft while the credit note is editable, issued once it is numbered and frozen,
             * voided once withdrawn. Value enum: "draft", "issued", "voided".
             */
            "status": "draft" | "issued" | "voided" | (string & {});
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "issue", "void". [] (Value):
             * string. Value enum: "issue", "void".
             */
            "supported_actions": Array<"issue" | "void" | (string & {})>;
            /**
             * Tax credited on the corrected lines, apportioned from the invoice's frozen tax
             * breakdowns. Empty when no frozen tax rows match the corrections. [] (Value): {@link
             * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit
             * note line.
             */
            "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
            /**
             * The credit note's VAT stated in the currency of the country that charges it, frozen
             * at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
             * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT
             * and taxable amount converted the same way. Always [] on drafts and when the invoice
             * froze no conversion. The credit note PDF prints the same figures. [] (Value): {@link
             * TaxCurrencyConversion}. VAT on an issued document converted into the currency of the
             * country whose VAT is charged.
             */
            "tax_currency_conversions": Array<TaxCurrencyConversion>;
            /**
             * The face value of the credit note, the sum of its lines. Monetary amount represented
             * as integer minor units plus an ISO 4217 currency code.
             */
            "total_money": MoneyValue;
            /**
             * When the credit note last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * Current credit note version. Send this as expected_version when updating the draft.
             * Format: int64. minimum: 1.
             */
            "version": number;
            /**
             * When the credit note was voided. Absent unless its status is voided. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at"?: string;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. allocated_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Credit applied to the invoice, net of reversed
         * allocations. allocated_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * allocated_money.anyOf[2] (Value): null. available_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Credit available to allocate or refund. Zero on
         * draft and voided notes. On issued notes, total_money equals allocated_money plus
         * pending_refund_money plus refunded_money plus available_money. available_money.anyOf[1]
         * (Value): {@link MoneyValuePreviousAttributes}. available_money.anyOf[2] (Value): null.
         * buyer_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or null. Identity
         * frozen on the source invoice at issue. Later profile edits do not change this document.
         * `null` when no buyer tax identity was captured on the source invoice. Customer deletion
         * preserves identities captured on issued invoices and credit notes.
         * buyer_tax_identity.anyOf[1] (Value): {@link TaxIdentityPreviousAttributes}.
         * buyer_tax_identity.anyOf[2] (Value): null. created_at (Optional): string or null. When
         * the credit note was created. created_at.anyOf[1] (Value): string. When the credit note
         * was created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. credit_note_id (Optional): string or null. Unique identifier of the
         * credit note. credit_note_id.anyOf[1] (Value): string. Unique identifier of the credit
         * note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". credit_note_id.anyOf[2] (Value): null.
         * credit_note_number (Optional): string or null. Assigned at issue and stable from then
         * on. Absent while the credit note is a draft. credit_note_number.anyOf[1] (Value):
         * string. Assigned at issue and stable from then on. Absent while the credit note is a
         * draft. credit_note_number.anyOf[2] (Value): null. external_reference_id (Optional):
         * string or null. Caller-owned identifier for this resource in an external system. `null`
         * when unset. external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for
         * this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null. invoice
         * (Optional): {@link ExpandedInvoiceSummaryPreviousAttributes} or null. Summary of the
         * source invoice. Returned only with expand=invoice. invoice.anyOf[1] (Value): {@link
         * ExpandedInvoiceSummaryPreviousAttributes}. invoice.anyOf[2] (Value): null. invoice_id
         * (Optional): string or null. The invoice this credit note corrects. invoice_id.anyOf[1]
         * (Value): string. The invoice this credit note corrects. Example:
         * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null. issued_at
         * (Optional): string or null. When the credit note was issued. Absent on a draft.
         * issued_at.anyOf[1] (Value): string. When the credit note was issued. Absent on a draft.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". issued_at.anyOf[2] (Value): null.
         * latest_refund_status (Optional): string or null. Status of the latest refund requested
         * through this credit note. Absent when the note has no requested refund. Value enum:
         * "pending", "succeeded", "partially_succeeded", "failed". latest_refund_status.anyOf[1]
         * (Value): string. Status of the latest refund requested through this credit note. Absent
         * when the note has no requested refund. Value enum: "pending", "succeeded",
         * "partially_succeeded", "failed". latest_refund_status.anyOf[2] (Value): null. line_items
         * (Optional): Array of {@link CreditNoteLineItemPreviousAttributes} or null. Itemized
         * corrections against frozen invoice lines. Amount and quantity corrections share each
         * source line's remaining value, discount, and tax across issued credit notes that have
         * not been voided. Drafts reserve no credit. line_items.anyOf[1] (Value): Array of {@link
         * CreditNoteLineItemPreviousAttributes}. Itemized corrections against frozen invoice
         * lines. Amount and quantity corrections share each source line's remaining value,
         * discount, and tax across issued credit notes that have not been voided. Drafts reserve
         * no credit. line_items.anyOf[1][] (Value): {@link CreditNoteLineItemPreviousAttributes}.
         * line_items.anyOf[2] (Value): null. memo (Optional): string or null. Free text shown on
         * the credit note, up to 4096 characters. `null` when unset. memo.anyOf[1] (Value):
         * string. Free text shown on the credit note, up to 4096 characters. `null` when unset.
         * memo.anyOf[2] (Value): null. merchant_id (Optional): string or null. The merchant that
         * owns the credit note. merchant_id.anyOf[1] (Value): string. The merchant that owns the
         * credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value):
         * null. pending_refund_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * Credit reserved by linked refunds that have not resolved yet. Released if a refund fails
         * or is canceled. pending_refund_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. pending_refund_money.anyOf[2] (Value): null. reason
         * (Optional): string or null. Why the invoice is being corrected. Shown on the credit note
         * document. Value enum: "returned_goods", "order_adjustment", "billing_error", "goodwill",
         * "other". reason.anyOf[1] (Value): string. Why the invoice is being corrected. Shown on
         * the credit note document. Value enum: "returned_goods", "order_adjustment",
         * "billing_error", "goodwill", "other". reason.anyOf[2] (Value): null. refunded_money
         * (Optional): {@link MoneyValuePreviousAttributes} or null. Credit consumed by linked
         * refunds that succeeded. refunded_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. refunded_money.anyOf[2] (Value): null.
         * seller_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or null. Identity
         * frozen on the source invoice at issue. Later profile edits do not change this document.
         * `null` when no seller tax identity was captured. seller_tax_identity.anyOf[1] (Value):
         * {@link TaxIdentityPreviousAttributes}. seller_tax_identity.anyOf[2] (Value): null.
         * status (Optional): string or null. draft while the credit note is editable, issued once
         * it is numbered and frozen, voided once withdrawn. Value enum: "draft", "issued",
         * "voided". status.anyOf[1] (Value): string. draft while the credit note is editable,
         * issued once it is numbered and frozen, voided once withdrawn. Value enum: "draft",
         * "issued", "voided". status.anyOf[2] (Value): null. supported_actions (Optional): Array
         * of string or null. Lifecycle actions Flint accepts for this resource now, based on
         * stored state. Independent of the caller's permissions; each action still requires its
         * route's scope. Always [] when no action is available. [] enum: "issue", "void".
         * supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions Flint accepts for
         * this resource now, based on stored state. Independent of the caller's permissions; each
         * action still requires its route's scope. Always [] when no action is available. [] enum:
         * "issue", "void". supported_actions.anyOf[1][] (Value): string. Value enum: "issue",
         * "void". supported_actions.anyOf[2] (Value): null. tax_breakdowns (Optional): Array of
         * {@link CreditNoteTaxBreakdownPreviousAttributes} or null. Tax credited on the corrected
         * lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax
         * rows match the corrections. tax_breakdowns.anyOf[1] (Value): Array of {@link
         * CreditNoteTaxBreakdownPreviousAttributes}. Tax credited on the corrected lines,
         * apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows
         * match the corrections. tax_breakdowns.anyOf[1][] (Value): {@link
         * CreditNoteTaxBreakdownPreviousAttributes}. tax_breakdowns.anyOf[2] (Value): null.
         * tax_currency_conversions (Optional): Array of {@link
         * TaxCurrencyConversionPreviousAttributes} or null. The credit note's VAT stated in the
         * currency of the country that charges it, frozen at issue. Each entry reuses the
         * invoice's currency, exchange_rate, rate_date, and rate_source from
         * snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
         * converted the same way. Always [] on drafts and when the invoice froze no conversion.
         * The credit note PDF prints the same figures. tax_currency_conversions.anyOf[1] (Value):
         * Array of {@link TaxCurrencyConversionPreviousAttributes}. The credit note's VAT stated
         * in the currency of the country that charges it, frozen at issue. Each entry reuses the
         * invoice's currency, exchange_rate, rate_date, and rate_source from
         * snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
         * converted the same way. Always [] on drafts and when the invoice froze no conversion.
         * The credit note PDF prints the same figures. tax_currency_conversions.anyOf[1][]
         * (Value): {@link TaxCurrencyConversionPreviousAttributes}.
         * tax_currency_conversions.anyOf[2] (Value): null. total_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. The face value of the credit note, the sum of its
         * lines. total_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * total_money.anyOf[2] (Value): null. updated_at (Optional): string or null. When the
         * credit note last changed. updated_at.anyOf[1] (Value): string. When the credit note last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Current credit note version. Send
         * this as expected_version when updating the draft. version.anyOf[1] (Value): integer.
         * Current credit note version. Send this as expected_version when updating the draft.
         * Format: int64. minimum: 1. version.anyOf[2] (Value): null. voided_at (Optional): string
         * or null. When the credit note was voided. Absent unless its status is voided.
         * voided_at.anyOf[1] (Value): string. When the credit note was voided. Absent unless its
         * status is voided. Format: date-time. Example: "2026-08-02T16:00:00Z". voided_at.anyOf[2]
         * (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Credit applied to the invoice, net of reversed allocations. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "allocated_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Credit available to allocate or refund. Zero on draft and voided notes. On issued
             * notes, total_money equals allocated_money plus pending_refund_money plus
             * refunded_money plus available_money. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no buyer tax identity was captured on the source invoice.
             * Customer deletion preserves identities captured on issued invoices and credit notes.
             * anyOf[1] (Value): {@link TaxIdentityPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            /**
             * When the credit note was created. anyOf[1] (Value): string. When the credit note was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Unique identifier of the credit note. anyOf[1] (Value): string. Unique identifier of
             * the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". anyOf[2] (Value): null.
             */
            "credit_note_id"?: ((string) | (null));
            /**
             * Assigned at issue and stable from then on. Absent while the credit note is a draft.
             * anyOf[1] (Value): string. Assigned at issue and stable from then on. Absent while
             * the credit note is a draft. anyOf[2] (Value): null.
             */
            "credit_note_number"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. `null` when unset.
             * anyOf[1] (Value): string. Caller-owned identifier for this resource in an external
             * system. `null` when unset. minLength: 1. maxLength: 255. Example: "warehouse-1842".
             * anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Summary of the source invoice. Returned only with expand=invoice. anyOf[1] (Value):
             * {@link ExpandedInvoiceSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "invoice"?: ((ExpandedInvoiceSummaryPreviousAttributes) | (null));
            /**
             * The invoice this credit note corrects. anyOf[1] (Value): string. The invoice this
             * credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". anyOf[2] (Value):
             * null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * When the credit note was issued. Absent on a draft. anyOf[1] (Value): string. When
             * the credit note was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "issued_at"?: ((string) | (null));
            /**
             * Status of the latest refund requested through this credit note. Absent when the note
             * has no requested refund. Value enum: "pending", "succeeded", "partially_succeeded",
             * "failed". anyOf[1] (Value): string. Status of the latest refund requested through
             * this credit note. Absent when the note has no requested refund. Value enum:
             * "pending", "succeeded", "partially_succeeded", "failed". anyOf[2] (Value): null.
             */
            "latest_refund_status"?: (("pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {})) | (null));
            /**
             * Itemized corrections against frozen invoice lines. Amount and quantity corrections
             * share each source line's remaining value, discount, and tax across issued credit
             * notes that have not been voided. Drafts reserve no credit. anyOf[1] (Value): Array
             * of {@link CreditNoteLineItemPreviousAttributes}. Itemized corrections against frozen
             * invoice lines. Amount and quantity corrections share each source line's remaining
             * value, discount, and tax across issued credit notes that have not been voided.
             * Drafts reserve no credit. anyOf[1][] (Value): {@link
             * CreditNoteLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<CreditNoteLineItemPreviousAttributes>) | (null));
            /**
             * Free text shown on the credit note, up to 4096 characters. `null` when unset.
             * anyOf[1] (Value): string. Free text shown on the credit note, up to 4096 characters.
             * `null` when unset. anyOf[2] (Value): null.
             */
            "memo"?: ((string) | (null));
            /**
             * The merchant that owns the credit note. anyOf[1] (Value): string. The merchant that
             * owns the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value):
             * null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Credit reserved by linked refunds that have not resolved yet. Released if a refund
             * fails or is canceled. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "pending_refund_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Why the invoice is being corrected. Shown on the credit note document. Value enum:
             * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other". anyOf[1]
             * (Value): string. Why the invoice is being corrected. Shown on the credit note
             * document. Value enum: "returned_goods", "order_adjustment", "billing_error",
             * "goodwill", "other". anyOf[2] (Value): null.
             */
            "reason"?: (("returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {}))
                | (null));
            /**
             * Credit consumed by linked refunds that succeeded. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no seller tax identity was captured. anyOf[1] (Value):
             * {@link TaxIdentityPreviousAttributes}. anyOf[2] (Value): null.
             */
            "seller_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            /**
             * draft while the credit note is editable, issued once it is numbered and frozen,
             * voided once withdrawn. Value enum: "draft", "issued", "voided". anyOf[1] (Value):
             * string. draft while the credit note is editable, issued once it is numbered and
             * frozen, voided once withdrawn. Value enum: "draft", "issued", "voided". anyOf[2]
             * (Value): null.
             */
            "status"?: (("draft" | "issued" | "voided" | (string & {})) | (null));
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "issue", "void". anyOf[1]
             * (Value): Array of string. Lifecycle actions Flint accepts for this resource now,
             * based on stored state. Independent of the caller's permissions; each action still
             * requires its route's scope. Always [] when no action is available. [] enum: "issue",
             * "void". anyOf[1][] (Value): string. Value enum: "issue", "void". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"issue" | "void" | (string & {})>) | (null));
            /**
             * Tax credited on the corrected lines, apportioned from the invoice's frozen tax
             * breakdowns. Empty when no frozen tax rows match the corrections. anyOf[1] (Value):
             * Array of {@link CreditNoteTaxBreakdownPreviousAttributes}. Tax credited on the
             * corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
             * frozen tax rows match the corrections. anyOf[1][] (Value): {@link
             * CreditNoteTaxBreakdownPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax_breakdowns"?: ((Array<CreditNoteTaxBreakdownPreviousAttributes>) | (null));
            /**
             * The credit note's VAT stated in the currency of the country that charges it, frozen
             * at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
             * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT
             * and taxable amount converted the same way. Always [] on drafts and when the invoice
             * froze no conversion. The credit note PDF prints the same figures. anyOf[1] (Value):
             * Array of {@link TaxCurrencyConversionPreviousAttributes}. The credit note's VAT
             * stated in the currency of the country that charges it, frozen at issue. Each entry
             * reuses the invoice's currency, exchange_rate, rate_date, and rate_source from
             * snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
             * converted the same way. Always [] on drafts and when the invoice froze no
             * conversion. The credit note PDF prints the same figures. anyOf[1][] (Value): {@link
             * TaxCurrencyConversionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax_currency_conversions"?: ((Array<TaxCurrencyConversionPreviousAttributes>) | (null));
            /**
             * The face value of the credit note, the sum of its lines. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "total_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * When the credit note last changed. anyOf[1] (Value): string. When the credit note
             * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value):
             * null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current credit note version. Send this as expected_version when updating the draft.
             * anyOf[1] (Value): integer. Current credit note version. Send this as
             * expected_version when updating the draft. Format: int64. minimum: 1. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
            /**
             * When the credit note was voided. Absent unless its status is voided. anyOf[1]
             * (Value): string. When the credit note was voided. Absent unless its status is
             * voided. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "credit_note.balance_updated". */
    "event_type"?: "credit_note.balance_updated";
});
/**
 * How much of an invoice line item a credit note line credits, by whole `quantity` or by `amount`,
 * chosen by `type`.
 */
export type CreditNoteCorrectionRequest = ({
    /**
     * Positive billed value to credit in the invoice currency, no more than the frozen source
     * line's remaining value. Consumes proportional remaining tax and discount without consuming
     * quantity; later quantity corrections use the reduced remaining value. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money"?: MoneyValue;
    /**
     * Positive whole units; fractional quantities are not supported. No more than the source
     * line's remaining uncredited quantity. Credits that fraction of its remaining billed value,
     * rounded half up once at line level. Earlier amount corrections reduce that remaining value
     * without consuming quantity. A share that rounds to zero is rejected; use a larger quantity
     * or a positive amount. Format: int64.
     */
    "quantity"?: number;
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "quantity", "amount".
     */
    "type": "quantity" | "amount" | (string & {});
})
    & ((Exclude<CreditNoteCorrectionRequestQuantity & object, readonly unknown[]>)
    | (Exclude<CreditNoteCorrectionRequestAmount & object, readonly unknown[]>)
    | (Record<string, unknown>));
/** The `amount` variant of `CreditNoteCorrectionRequest`. */
export type CreditNoteCorrectionRequestAmount = ({
    /**
     * Positive billed value to credit in the invoice currency, no more than the frozen source
     * line's remaining value. Consumes proportional remaining tax and discount without consuming
     * quantity; later quantity corrections use the reduced remaining value. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "amount".
     */
    "type": "amount" | (string & {});
})
    & (({
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "amount".
     */
    "type": "amount" | (string & {});
    /**
     * Positive billed value to credit in the invoice currency, no more than the frozen source
     * line's remaining value. Consumes proportional remaining tax and discount without consuming
     * quantity; later quantity corrections use the reduced remaining value. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValue;
}));
export type CreditNoteCorrectionRequestAmountPreviousAttributes = ({
    /**
     * Positive billed value to credit in the invoice currency, no more than the frozen source
     * line's remaining value. Consumes proportional remaining tax and discount without consuming
     * quantity; later quantity corrections use the reduced remaining value. anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "amount". anyOf[1]
     * (Value): string. quantity credits whole units and requires quantity. amount credits a named
     * figure and requires amount_money. The two are mutually exclusive. Value enum: "amount".
     * anyOf[2] (Value): null.
     */
    "type"?: (("amount" | (string & {})) | (null));
})
    & ({
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "amount". anyOf[1]
     * (Value): string. quantity credits whole units and requires quantity. amount credits a named
     * figure and requires amount_money. The two are mutually exclusive. Value enum: "amount".
     * anyOf[2] (Value): null.
     */
    "type"?: (("amount" | (string & {})) | (null));
});
/** The `amount` variant of `CreditNoteCorrectionRequest`. */
export type CreditNoteCorrectionRequestAmountRequestInput = ({
    /**
     * Positive billed value to credit in the invoice currency, no more than the frozen source
     * line's remaining value. Consumes proportional remaining tax and discount without consuming
     * quantity; later quantity corrections use the reduced remaining value. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValueInput;
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "amount".
     */
    "type": "amount";
})
    & (({
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "amount".
     */
    "type": "amount";
    /**
     * Positive billed value to credit in the invoice currency, no more than the frozen source
     * line's remaining value. Consumes proportional remaining tax and discount without consuming
     * quantity; later quantity corrections use the reduced remaining value. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money": MoneyValueInput;
})
    & ({
    "quantity"?: never;
}));
/**
 * How much of an invoice line item a credit note line credits, by whole `quantity` or by `amount`,
 * chosen by `type`.
 */
export type CreditNoteCorrectionRequestModelInput = ({
    /**
     * Positive billed value to credit in the invoice currency, no more than the frozen source
     * line's remaining value. Consumes proportional remaining tax and discount without consuming
     * quantity; later quantity corrections use the reduced remaining value. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "amount_money"?: MoneyValueInput;
    /**
     * Positive whole units; fractional quantities are not supported. No more than the source
     * line's remaining uncredited quantity. Credits that fraction of its remaining billed value,
     * rounded half up once at line level. Earlier amount corrections reduce that remaining value
     * without consuming quantity. A share that rounds to zero is rejected; use a larger quantity
     * or a positive amount. Format: int64.
     */
    "quantity"?: number;
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "quantity", "amount".
     */
    "type": "quantity" | "amount";
})
    & ((Exclude<CreditNoteCorrectionRequestQuantityRequestInput & object, readonly unknown[]>)
    | (Exclude<CreditNoteCorrectionRequestAmountRequestInput & object, readonly unknown[]>));
export type CreditNoteCorrectionRequestPreviousAttributes = ({
    /**
     * Positive billed value to credit in the invoice currency, no more than the frozen source
     * line's remaining value. Consumes proportional remaining tax and discount without consuming
     * quantity; later quantity corrections use the reduced remaining value. anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "amount_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Positive whole units; fractional quantities are not supported. No more than the source
     * line's remaining uncredited quantity. Credits that fraction of its remaining billed value,
     * rounded half up once at line level. Earlier amount corrections reduce that remaining value
     * without consuming quantity. A share that rounds to zero is rejected; use a larger quantity
     * or a positive amount. anyOf[1] (Value): integer. Positive whole units; fractional quantities
     * are not supported. No more than the source line's remaining uncredited quantity. Credits
     * that fraction of its remaining billed value, rounded half up once at line level. Earlier
     * amount corrections reduce that remaining value without consuming quantity. A share that
     * rounds to zero is rejected; use a larger quantity or a positive amount. Format: int64.
     * anyOf[2] (Value): null.
     */
    "quantity"?: ((number) | (null));
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "quantity", "amount".
     * anyOf[1] (Value): string. quantity credits whole units and requires quantity. amount credits
     * a named figure and requires amount_money. The two are mutually exclusive. Value enum:
     * "quantity", "amount". anyOf[2] (Value): null.
     */
    "type"?: (("quantity" | "amount" | (string & {})) | (null));
})
    & (((Exclude<CreditNoteCorrectionRequestQuantityPreviousAttributes & object, readonly unknown[]>)
    | (Exclude<CreditNoteCorrectionRequestAmountPreviousAttributes & object, readonly unknown[]>)
    | (Record<string, unknown>)));
/** The `quantity` variant of `CreditNoteCorrectionRequest`. */
export type CreditNoteCorrectionRequestQuantity = ({
    /**
     * Positive whole units; fractional quantities are not supported. No more than the source
     * line's remaining uncredited quantity. Credits that fraction of its remaining billed value,
     * rounded half up once at line level. Earlier amount corrections reduce that remaining value
     * without consuming quantity. A share that rounds to zero is rejected; use a larger quantity
     * or a positive amount. Format: int64.
     */
    "quantity": number;
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "quantity".
     */
    "type": "quantity" | (string & {});
})
    & (({
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "quantity".
     */
    "type": "quantity" | (string & {});
    /**
     * Positive whole units; fractional quantities are not supported. No more than the source
     * line's remaining uncredited quantity. Credits that fraction of its remaining billed value,
     * rounded half up once at line level. Earlier amount corrections reduce that remaining value
     * without consuming quantity. A share that rounds to zero is rejected; use a larger quantity
     * or a positive amount. Format: int64.
     */
    "quantity": number;
}));
export type CreditNoteCorrectionRequestQuantityPreviousAttributes = ({
    /**
     * Positive whole units; fractional quantities are not supported. No more than the source
     * line's remaining uncredited quantity. Credits that fraction of its remaining billed value,
     * rounded half up once at line level. Earlier amount corrections reduce that remaining value
     * without consuming quantity. A share that rounds to zero is rejected; use a larger quantity
     * or a positive amount. anyOf[1] (Value): integer. Positive whole units; fractional quantities
     * are not supported. No more than the source line's remaining uncredited quantity. Credits
     * that fraction of its remaining billed value, rounded half up once at line level. Earlier
     * amount corrections reduce that remaining value without consuming quantity. A share that
     * rounds to zero is rejected; use a larger quantity or a positive amount. Format: int64.
     * anyOf[2] (Value): null.
     */
    "quantity"?: ((number) | (null));
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "quantity". anyOf[1]
     * (Value): string. quantity credits whole units and requires quantity. amount credits a named
     * figure and requires amount_money. The two are mutually exclusive. Value enum: "quantity".
     * anyOf[2] (Value): null.
     */
    "type"?: (("quantity" | (string & {})) | (null));
})
    & ({
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "quantity". anyOf[1]
     * (Value): string. quantity credits whole units and requires quantity. amount credits a named
     * figure and requires amount_money. The two are mutually exclusive. Value enum: "quantity".
     * anyOf[2] (Value): null.
     */
    "type"?: (("quantity" | (string & {})) | (null));
});
/** The `quantity` variant of `CreditNoteCorrectionRequest`. */
export type CreditNoteCorrectionRequestQuantityRequestInput = ({
    /**
     * Positive whole units; fractional quantities are not supported. No more than the source
     * line's remaining uncredited quantity. Credits that fraction of its remaining billed value,
     * rounded half up once at line level. Earlier amount corrections reduce that remaining value
     * without consuming quantity. A share that rounds to zero is rejected; use a larger quantity
     * or a positive amount. Format: int64.
     */
    "quantity": number;
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "quantity".
     */
    "type": "quantity";
})
    & (({
    /**
     * quantity credits whole units and requires quantity. amount credits a named figure and
     * requires amount_money. The two are mutually exclusive. Value enum: "quantity".
     */
    "type": "quantity";
    /**
     * Positive whole units; fractional quantities are not supported. No more than the source
     * line's remaining uncredited quantity. Credits that fraction of its remaining billed value,
     * rounded half up once at line level. Earlier amount corrections reduce that remaining value
     * without consuming quantity. A share that rounds to zero is rejected; use a larger quantity
     * or a positive amount. Format: int64.
     */
    "quantity": number;
})
    & ({
    "amount_money"?: never;
}));
export type CreditNoteCreatedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "allocated_money": MoneyValue;
            "available_money": MoneyValue;
            "buyer_tax_identity": ((TaxIdentity) | (null));
            "created_at": string;
            "credit_note_id": string;
            "credit_note_number"?: string;
            "external_reference_id": string | null;
            "invoice"?: ExpandedInvoiceSummary;
            "invoice_id": string;
            "issued_at"?: string;
            "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
            "line_items": Array<CreditNoteLineItem>;
            "memo": string | null;
            "merchant_id": string;
            "pending_refund_money": MoneyValue;
            "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
            "refunded_money": MoneyValue;
            "seller_tax_identity": ((TaxIdentity) | (null));
            "status": "draft" | "issued" | "voided" | (string & {});
            "supported_actions": Array<"issue" | "void" | (string & {})>;
            "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
            "tax_currency_conversions": Array<TaxCurrencyConversion>;
            "total_money": MoneyValue;
            "updated_at": string;
            "version": number;
            "voided_at"?: string;
        };
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "credit_note.created";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "allocated_money": MoneyValue;
            "available_money": MoneyValue;
            "buyer_tax_identity": ((TaxIdentity) | (null));
            "created_at": string;
            "credit_note_id": string;
            "credit_note_number"?: string;
            "external_reference_id": string | null;
            "invoice"?: ExpandedInvoiceSummary;
            "invoice_id": string;
            "issued_at"?: string;
            "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
            "line_items": Array<CreditNoteLineItem>;
            "memo": string | null;
            "merchant_id": string;
            "pending_refund_money": MoneyValue;
            "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
            "refunded_money": MoneyValue;
            "seller_tax_identity": ((TaxIdentity) | (null));
            "status": "draft" | "issued" | "voided" | (string & {});
            "supported_actions": Array<"issue" | "void" | (string & {})>;
            "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
            "tax_currency_conversions": Array<TaxCurrencyConversion>;
            "total_money": MoneyValue;
            "updated_at": string;
            "version": number;
            "voided_at"?: string;
        };
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "credit_note.created";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "credit_note.created";
});
/**
 * The `credit_note.created` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type CreditNoteCreatedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.allocated_money (Required): {@link MoneyValue}. Credit applied to
     * the invoice, net of reversed allocations. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. object.available_money (Required): {@link MoneyValue}.
     * Credit available to allocate or refund. Zero on draft and voided notes. On issued notes,
     * total_money equals allocated_money plus pending_refund_money plus refunded_money plus
     * available_money. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code. object.buyer_tax_identity (Required): {@link TaxIdentity} or null. Identity
     * frozen on the source invoice at issue. Later profile edits do not change this document.
     * `null` when no buyer tax identity was captured on the source invoice. Customer deletion
     * preserves identities captured on issued invoices and credit notes.
     * object.buyer_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal
     * identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer,
     * automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider,
     * which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an
     * owned collection in display order; replacing the array requires the parent's
     * expected_version. Existing entries retain their document_tax_id; omit an entry to remove it,
     * or omit its ID to add one. object.buyer_tax_identity.anyOf[2] (Value): null.
     * object.created_at (Required): string. When the credit note was created. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.credit_note_id (Required): string. Unique identifier
     * of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". object.credit_note_number
     * (Optional): string. Assigned at issue and stable from then on. Absent while the credit note
     * is a draft. object.external_reference_id (Required): string or null. Caller-owned identifier
     * for this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842". object.invoice (Optional): {@link ExpandedInvoiceSummary}.
     * Summary of the source invoice. Returned only with expand=invoice. An invoice's summary
     * fields, including status, due date, and paid, outstanding, and refunded amounts, returned
     * when the invoice is expanded. object.invoice_id (Required): string. The invoice this credit
     * note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". object.issued_at (Optional):
     * string. When the credit note was issued. Absent on a draft. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.latest_refund_status (Optional): string. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed". object.line_items
     * (Required): Array of {@link CreditNoteLineItem}. Itemized corrections against frozen invoice
     * lines. Amount and quantity corrections share each source line's remaining value, discount,
     * and tax across issued credit notes that have not been voided. Drafts reserve no credit.
     * object.line_items[] (Value): {@link CreditNoteLineItem}. One correction calculated from the
     * frozen invoice line's remaining billed value, discount, and tax. The source line's inclusive
     * or additive tax mode is preserved. Current catalog prices and tax settings do not affect the
     * correction. Stored issued values are never recalculated by a read. object.memo (Required):
     * string or null. Free text shown on the credit note, up to 4096 characters. `null` when
     * unset. object.merchant_id (Required): string. The merchant that owns the credit note.
     * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.pending_refund_money (Required): {@link
     * MoneyValue}. Credit reserved by linked refunds that have not resolved yet. Released if a
     * refund fails or is canceled. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.reason (Required): string. Why the invoice is being corrected.
     * Shown on the credit note document. Value enum: "returned_goods", "order_adjustment",
     * "billing_error", "goodwill", "other". object.refunded_money (Required): {@link MoneyValue}.
     * Credit consumed by linked refunds that succeeded. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. object.seller_tax_identity (Required): {@link
     * TaxIdentity} or null. Identity frozen on the source invoice at issue. Later profile edits do
     * not change this document. `null` when no seller tax identity was captured.
     * object.seller_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal
     * identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer,
     * automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider,
     * which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an
     * owned collection in display order; replacing the array requires the parent's
     * expected_version. Existing entries retain their document_tax_id; omit an entry to remove it,
     * or omit its ID to add one. object.seller_tax_identity.anyOf[2] (Value): null. object.status
     * (Required): string. draft while the credit note is editable, issued once it is numbered and
     * frozen, voided once withdrawn. Value enum: "draft", "issued", "voided".
     * object.supported_actions (Required): Array of string. Lifecycle actions Flint accepts for
     * this resource now, based on stored state. Independent of the caller's permissions; each
     * action still requires its route's scope. Always [] when no action is available. [] enum:
     * "issue", "void". object.supported_actions[] (Value): string. Value enum: "issue", "void".
     * object.tax_breakdowns (Optional): Array of {@link CreditNoteTaxBreakdown}. Tax credited on
     * the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
     * frozen tax rows match the corrections. object.tax_breakdowns[] (Value): {@link
     * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
     * line. object.tax_currency_conversions (Required): Array of {@link TaxCurrencyConversion}.
     * The credit note's VAT stated in the currency of the country that charges it, frozen at
     * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source
     * from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
     * converted the same way. Always [] on drafts and when the invoice froze no conversion. The
     * credit note PDF prints the same figures. object.tax_currency_conversions[] (Value): {@link
     * TaxCurrencyConversion}. VAT on an issued document converted into the currency of the country
     * whose VAT is charged. object.total_money (Required): {@link MoneyValue}. The face value of
     * the credit note, the sum of its lines. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. object.updated_at (Required): string. When the credit note
     * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current credit note version. Send this as expected_version when updating the draft.
     * Format: int64. minimum: 1. object.voided_at (Optional): string. When the credit note was
     * voided. Absent unless its status is voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * allocated_money (Required): {@link MoneyValue}. Credit applied to the invoice, net of
         * reversed allocations. Monetary amount represented as integer minor units plus an ISO
         * 4217 currency code. available_money (Required): {@link MoneyValue}. Credit available to
         * allocate or refund. Zero on draft and voided notes. On issued notes, total_money equals
         * allocated_money plus pending_refund_money plus refunded_money plus available_money.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * buyer_tax_identity (Required): {@link TaxIdentity} or null. Identity frozen on the
         * source invoice at issue. Later profile edits do not change this document. `null` when no
         * buyer tax identity was captured on the source invoice. Customer deletion preserves
         * identities captured on issued invoices and credit notes. buyer_tax_identity.anyOf[1]
         * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
         * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID
         * for an EU, GB, AU or NZ destination to its tax provider, which can apply a reverse
         * charge; other IDs do not change tax treatment. Tax IDs are an owned collection in
         * display order; replacing the array requires the parent's expected_version. Existing
         * entries retain their document_tax_id; omit an entry to remove it, or omit its ID to add
         * one. buyer_tax_identity.anyOf[2] (Value): null. created_at (Required): string. When the
         * credit note was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * credit_note_id (Required): string. Unique identifier of the credit note. Example:
         * "cn_01KEZF7C00N1TRRCVDNY8S471H". credit_note_number (Optional): string. Assigned at
         * issue and stable from then on. Absent while the credit note is a draft.
         * external_reference_id (Required): string or null. Caller-owned identifier for this
         * resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
         * Example: "warehouse-1842". invoice (Optional): {@link ExpandedInvoiceSummary}. Summary
         * of the source invoice. Returned only with expand=invoice. An invoice's summary fields,
         * including status, due date, and paid, outstanding, and refunded amounts, returned when
         * the invoice is expanded. invoice_id (Required): string. The invoice this credit note
         * corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". issued_at (Optional): string. When
         * the credit note was issued. Absent on a draft. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". latest_refund_status (Optional): string. Status of the latest
         * refund requested through this credit note. Absent when the note has no requested refund.
         * Value enum: "pending", "succeeded", "partially_succeeded", "failed". line_items
         * (Required): Array of {@link CreditNoteLineItem}. Itemized corrections against frozen
         * invoice lines. Amount and quantity corrections share each source line's remaining value,
         * discount, and tax across issued credit notes that have not been voided. Drafts reserve
         * no credit. line_items[] (Value): {@link CreditNoteLineItem}. One correction calculated
         * from the frozen invoice line's remaining billed value, discount, and tax. The source
         * line's inclusive or additive tax mode is preserved. Current catalog prices and tax
         * settings do not affect the correction. Stored issued values are never recalculated by a
         * read. memo (Required): string or null. Free text shown on the credit note, up to 4096
         * characters. `null` when unset. merchant_id (Required): string. The merchant that owns
         * the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". pending_refund_money
         * (Required): {@link MoneyValue}. Credit reserved by linked refunds that have not resolved
         * yet. Released if a refund fails or is canceled. Monetary amount represented as integer
         * minor units plus an ISO 4217 currency code. reason (Required): string. Why the invoice
         * is being corrected. Shown on the credit note document. Value enum: "returned_goods",
         * "order_adjustment", "billing_error", "goodwill", "other". refunded_money (Required):
         * {@link MoneyValue}. Credit consumed by linked refunds that succeeded. Monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. seller_tax_identity
         * (Required): {@link TaxIdentity} or null. Identity frozen on the source invoice at issue.
         * Later profile edits do not change this document. `null` when no seller tax identity was
         * captured. seller_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided
         * legal identity displayed on invoices and credit notes. Flint does not verify IDs. On a
         * customer, automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax
         * provider, which can apply a reverse charge; other IDs do not change tax treatment. Tax
         * IDs are an owned collection in display order; replacing the array requires the parent's
         * expected_version. Existing entries retain their document_tax_id; omit an entry to remove
         * it, or omit its ID to add one. seller_tax_identity.anyOf[2] (Value): null. status
         * (Required): string. draft while the credit note is editable, issued once it is numbered
         * and frozen, voided once withdrawn. Value enum: "draft", "issued", "voided".
         * supported_actions (Required): Array of string. Lifecycle actions Flint accepts for this
         * resource now, based on stored state. Independent of the caller's permissions; each
         * action still requires its route's scope. Always [] when no action is available. [] enum:
         * "issue", "void". supported_actions[] (Value): string. Value enum: "issue", "void".
         * tax_breakdowns (Optional): Array of {@link CreditNoteTaxBreakdown}. Tax credited on the
         * corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
         * frozen tax rows match the corrections. tax_breakdowns[] (Value): {@link
         * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
         * line. tax_currency_conversions (Required): Array of {@link TaxCurrencyConversion}. The
         * credit note's VAT stated in the currency of the country that charges it, frozen at
         * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
         * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and
         * taxable amount converted the same way. Always [] on drafts and when the invoice froze no
         * conversion. The credit note PDF prints the same figures. tax_currency_conversions[]
         * (Value): {@link TaxCurrencyConversion}. VAT on an issued document converted into the
         * currency of the country whose VAT is charged. total_money (Required): {@link
         * MoneyValue}. The face value of the credit note, the sum of its lines. Monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. updated_at
         * (Required): string. When the credit note last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current credit note version. Send
         * this as expected_version when updating the draft. Format: int64. minimum: 1. voided_at
         * (Optional): string. When the credit note was voided. Absent unless its status is voided.
         * Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * Credit applied to the invoice, net of reversed allocations. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "allocated_money": MoneyValue;
            /**
             * Credit available to allocate or refund. Zero on draft and voided notes. On issued
             * notes, total_money equals allocated_money plus pending_refund_money plus
             * refunded_money plus available_money. Monetary amount represented as integer minor
             * units plus an ISO 4217 currency code.
             */
            "available_money": MoneyValue;
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no buyer tax identity was captured on the source invoice.
             * Customer deletion preserves identities captured on issued invoices and credit notes.
             * anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on
             * invoices and credit notes. Flint does not verify IDs. On a customer, automatic tax
             * sends the tax ID for an EU, GB, AU or NZ destination to its tax provider, which can
             * apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "buyer_tax_identity": ((TaxIdentity) | (null));
            /**
             * When the credit note was created. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /** Unique identifier of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". */
            "credit_note_id": string;
            /**
             * Assigned at issue and stable from then on. Absent while the credit note is a draft.
             */
            "credit_note_number"?: string;
            /**
             * Caller-owned identifier for this resource in an external system. `null` when unset.
             * minLength: 1. maxLength: 255. Example: "warehouse-1842".
             */
            "external_reference_id": string | null;
            /**
             * Summary of the source invoice. Returned only with expand=invoice. An invoice's
             * summary fields, including status, due date, and paid, outstanding, and refunded
             * amounts, returned when the invoice is expanded.
             */
            "invoice"?: ExpandedInvoiceSummary;
            /** The invoice this credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
            "invoice_id": string;
            /**
             * When the credit note was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "issued_at"?: string;
            /**
             * Status of the latest refund requested through this credit note. Absent when the note
             * has no requested refund. Value enum: "pending", "succeeded", "partially_succeeded",
             * "failed".
             */
            "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
            /**
             * Itemized corrections against frozen invoice lines. Amount and quantity corrections
             * share each source line's remaining value, discount, and tax across issued credit
             * notes that have not been voided. Drafts reserve no credit. [] (Value): {@link
             * CreditNoteLineItem}. One correction calculated from the frozen invoice line's
             * remaining billed value, discount, and tax. The source line's inclusive or additive
             * tax mode is preserved. Current catalog prices and tax settings do not affect the
             * correction. Stored issued values are never recalculated by a read.
             */
            "line_items": Array<CreditNoteLineItem>;
            /** Free text shown on the credit note, up to 4096 characters. `null` when unset. */
            "memo": string | null;
            /**
             * The merchant that owns the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Credit reserved by linked refunds that have not resolved yet. Released if a refund
             * fails or is canceled. Monetary amount represented as integer minor units plus an ISO
             * 4217 currency code.
             */
            "pending_refund_money": MoneyValue;
            /**
             * Why the invoice is being corrected. Shown on the credit note document. Value enum:
             * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other".
             */
            "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
            /**
             * Credit consumed by linked refunds that succeeded. Monetary amount represented as
             * integer minor units plus an ISO 4217 currency code.
             */
            "refunded_money": MoneyValue;
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no seller tax identity was captured. anyOf[1] (Value):
             * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
             * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax
             * ID for an EU, GB, AU or NZ destination to its tax provider, which can apply a
             * reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "seller_tax_identity": ((TaxIdentity) | (null));
            /**
             * draft while the credit note is editable, issued once it is numbered and frozen,
             * voided once withdrawn. Value enum: "draft", "issued", "voided".
             */
            "status": "draft" | "issued" | "voided" | (string & {});
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "issue", "void". [] (Value):
             * string. Value enum: "issue", "void".
             */
            "supported_actions": Array<"issue" | "void" | (string & {})>;
            /**
             * Tax credited on the corrected lines, apportioned from the invoice's frozen tax
             * breakdowns. Empty when no frozen tax rows match the corrections. [] (Value): {@link
             * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit
             * note line.
             */
            "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
            /**
             * The credit note's VAT stated in the currency of the country that charges it, frozen
             * at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
             * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT
             * and taxable amount converted the same way. Always [] on drafts and when the invoice
             * froze no conversion. The credit note PDF prints the same figures. [] (Value): {@link
             * TaxCurrencyConversion}. VAT on an issued document converted into the currency of the
             * country whose VAT is charged.
             */
            "tax_currency_conversions": Array<TaxCurrencyConversion>;
            /**
             * The face value of the credit note, the sum of its lines. Monetary amount represented
             * as integer minor units plus an ISO 4217 currency code.
             */
            "total_money": MoneyValue;
            /**
             * When the credit note last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * Current credit note version. Send this as expected_version when updating the draft.
             * Format: int64. minimum: 1.
             */
            "version": number;
            /**
             * When the credit note was voided. Absent unless its status is voided. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at"?: string;
        };
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "credit_note.created". */
    "event_type"?: "credit_note.created";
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
 * The `credit_note.created` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type CreditNoteCreatedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.allocated_money (Required): {@link MoneyValue}. Credit applied to
     * the invoice, net of reversed allocations. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. object.available_money (Required): {@link MoneyValue}.
     * Credit available to allocate or refund. Zero on draft and voided notes. On issued notes,
     * total_money equals allocated_money plus pending_refund_money plus refunded_money plus
     * available_money. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code. object.buyer_tax_identity (Required): {@link TaxIdentity} or null. Identity
     * frozen on the source invoice at issue. Later profile edits do not change this document.
     * `null` when no buyer tax identity was captured on the source invoice. Customer deletion
     * preserves identities captured on issued invoices and credit notes.
     * object.buyer_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal
     * identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer,
     * automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider,
     * which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an
     * owned collection in display order; replacing the array requires the parent's
     * expected_version. Existing entries retain their document_tax_id; omit an entry to remove it,
     * or omit its ID to add one. object.buyer_tax_identity.anyOf[2] (Value): null.
     * object.created_at (Required): string. When the credit note was created. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.credit_note_id (Required): string. Unique identifier
     * of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". object.credit_note_number
     * (Optional): string. Assigned at issue and stable from then on. Absent while the credit note
     * is a draft. object.external_reference_id (Required): string or null. Caller-owned identifier
     * for this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842". object.invoice (Optional): {@link ExpandedInvoiceSummary}.
     * Summary of the source invoice. Returned only with expand=invoice. An invoice's summary
     * fields, including status, due date, and paid, outstanding, and refunded amounts, returned
     * when the invoice is expanded. object.invoice_id (Required): string. The invoice this credit
     * note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". object.issued_at (Optional):
     * string. When the credit note was issued. Absent on a draft. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.latest_refund_status (Optional): string. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed". object.line_items
     * (Required): Array of {@link CreditNoteLineItem}. Itemized corrections against frozen invoice
     * lines. Amount and quantity corrections share each source line's remaining value, discount,
     * and tax across issued credit notes that have not been voided. Drafts reserve no credit.
     * object.line_items[] (Value): {@link CreditNoteLineItem}. One correction calculated from the
     * frozen invoice line's remaining billed value, discount, and tax. The source line's inclusive
     * or additive tax mode is preserved. Current catalog prices and tax settings do not affect the
     * correction. Stored issued values are never recalculated by a read. object.memo (Required):
     * string or null. Free text shown on the credit note, up to 4096 characters. `null` when
     * unset. object.merchant_id (Required): string. The merchant that owns the credit note.
     * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.pending_refund_money (Required): {@link
     * MoneyValue}. Credit reserved by linked refunds that have not resolved yet. Released if a
     * refund fails or is canceled. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.reason (Required): string. Why the invoice is being corrected.
     * Shown on the credit note document. Value enum: "returned_goods", "order_adjustment",
     * "billing_error", "goodwill", "other". object.refunded_money (Required): {@link MoneyValue}.
     * Credit consumed by linked refunds that succeeded. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. object.seller_tax_identity (Required): {@link
     * TaxIdentity} or null. Identity frozen on the source invoice at issue. Later profile edits do
     * not change this document. `null` when no seller tax identity was captured.
     * object.seller_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal
     * identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer,
     * automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider,
     * which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an
     * owned collection in display order; replacing the array requires the parent's
     * expected_version. Existing entries retain their document_tax_id; omit an entry to remove it,
     * or omit its ID to add one. object.seller_tax_identity.anyOf[2] (Value): null. object.status
     * (Required): string. draft while the credit note is editable, issued once it is numbered and
     * frozen, voided once withdrawn. Value enum: "draft", "issued", "voided".
     * object.supported_actions (Required): Array of string. Lifecycle actions Flint accepts for
     * this resource now, based on stored state. Independent of the caller's permissions; each
     * action still requires its route's scope. Always [] when no action is available. [] enum:
     * "issue", "void". object.supported_actions[] (Value): string. Value enum: "issue", "void".
     * object.tax_breakdowns (Optional): Array of {@link CreditNoteTaxBreakdown}. Tax credited on
     * the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
     * frozen tax rows match the corrections. object.tax_breakdowns[] (Value): {@link
     * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
     * line. object.tax_currency_conversions (Required): Array of {@link TaxCurrencyConversion}.
     * The credit note's VAT stated in the currency of the country that charges it, frozen at
     * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source
     * from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
     * converted the same way. Always [] on drafts and when the invoice froze no conversion. The
     * credit note PDF prints the same figures. object.tax_currency_conversions[] (Value): {@link
     * TaxCurrencyConversion}. VAT on an issued document converted into the currency of the country
     * whose VAT is charged. object.total_money (Required): {@link MoneyValue}. The face value of
     * the credit note, the sum of its lines. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. object.updated_at (Required): string. When the credit note
     * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current credit note version. Send this as expected_version when updating the draft.
     * Format: int64. minimum: 1. object.voided_at (Optional): string. When the credit note was
     * voided. Absent unless its status is voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * allocated_money (Required): {@link MoneyValue}. Credit applied to the invoice, net of
         * reversed allocations. Monetary amount represented as integer minor units plus an ISO
         * 4217 currency code. available_money (Required): {@link MoneyValue}. Credit available to
         * allocate or refund. Zero on draft and voided notes. On issued notes, total_money equals
         * allocated_money plus pending_refund_money plus refunded_money plus available_money.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * buyer_tax_identity (Required): {@link TaxIdentity} or null. Identity frozen on the
         * source invoice at issue. Later profile edits do not change this document. `null` when no
         * buyer tax identity was captured on the source invoice. Customer deletion preserves
         * identities captured on issued invoices and credit notes. buyer_tax_identity.anyOf[1]
         * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
         * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID
         * for an EU, GB, AU or NZ destination to its tax provider, which can apply a reverse
         * charge; other IDs do not change tax treatment. Tax IDs are an owned collection in
         * display order; replacing the array requires the parent's expected_version. Existing
         * entries retain their document_tax_id; omit an entry to remove it, or omit its ID to add
         * one. buyer_tax_identity.anyOf[2] (Value): null. created_at (Required): string. When the
         * credit note was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * credit_note_id (Required): string. Unique identifier of the credit note. Example:
         * "cn_01KEZF7C00N1TRRCVDNY8S471H". credit_note_number (Optional): string. Assigned at
         * issue and stable from then on. Absent while the credit note is a draft.
         * external_reference_id (Required): string or null. Caller-owned identifier for this
         * resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
         * Example: "warehouse-1842". invoice (Optional): {@link ExpandedInvoiceSummary}. Summary
         * of the source invoice. Returned only with expand=invoice. An invoice's summary fields,
         * including status, due date, and paid, outstanding, and refunded amounts, returned when
         * the invoice is expanded. invoice_id (Required): string. The invoice this credit note
         * corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". issued_at (Optional): string. When
         * the credit note was issued. Absent on a draft. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". latest_refund_status (Optional): string. Status of the latest
         * refund requested through this credit note. Absent when the note has no requested refund.
         * Value enum: "pending", "succeeded", "partially_succeeded", "failed". line_items
         * (Required): Array of {@link CreditNoteLineItem}. Itemized corrections against frozen
         * invoice lines. Amount and quantity corrections share each source line's remaining value,
         * discount, and tax across issued credit notes that have not been voided. Drafts reserve
         * no credit. line_items[] (Value): {@link CreditNoteLineItem}. One correction calculated
         * from the frozen invoice line's remaining billed value, discount, and tax. The source
         * line's inclusive or additive tax mode is preserved. Current catalog prices and tax
         * settings do not affect the correction. Stored issued values are never recalculated by a
         * read. memo (Required): string or null. Free text shown on the credit note, up to 4096
         * characters. `null` when unset. merchant_id (Required): string. The merchant that owns
         * the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". pending_refund_money
         * (Required): {@link MoneyValue}. Credit reserved by linked refunds that have not resolved
         * yet. Released if a refund fails or is canceled. Monetary amount represented as integer
         * minor units plus an ISO 4217 currency code. reason (Required): string. Why the invoice
         * is being corrected. Shown on the credit note document. Value enum: "returned_goods",
         * "order_adjustment", "billing_error", "goodwill", "other". refunded_money (Required):
         * {@link MoneyValue}. Credit consumed by linked refunds that succeeded. Monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. seller_tax_identity
         * (Required): {@link TaxIdentity} or null. Identity frozen on the source invoice at issue.
         * Later profile edits do not change this document. `null` when no seller tax identity was
         * captured. seller_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided
         * legal identity displayed on invoices and credit notes. Flint does not verify IDs. On a
         * customer, automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax
         * provider, which can apply a reverse charge; other IDs do not change tax treatment. Tax
         * IDs are an owned collection in display order; replacing the array requires the parent's
         * expected_version. Existing entries retain their document_tax_id; omit an entry to remove
         * it, or omit its ID to add one. seller_tax_identity.anyOf[2] (Value): null. status
         * (Required): string. draft while the credit note is editable, issued once it is numbered
         * and frozen, voided once withdrawn. Value enum: "draft", "issued", "voided".
         * supported_actions (Required): Array of string. Lifecycle actions Flint accepts for this
         * resource now, based on stored state. Independent of the caller's permissions; each
         * action still requires its route's scope. Always [] when no action is available. [] enum:
         * "issue", "void". supported_actions[] (Value): string. Value enum: "issue", "void".
         * tax_breakdowns (Optional): Array of {@link CreditNoteTaxBreakdown}. Tax credited on the
         * corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
         * frozen tax rows match the corrections. tax_breakdowns[] (Value): {@link
         * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
         * line. tax_currency_conversions (Required): Array of {@link TaxCurrencyConversion}. The
         * credit note's VAT stated in the currency of the country that charges it, frozen at
         * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
         * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and
         * taxable amount converted the same way. Always [] on drafts and when the invoice froze no
         * conversion. The credit note PDF prints the same figures. tax_currency_conversions[]
         * (Value): {@link TaxCurrencyConversion}. VAT on an issued document converted into the
         * currency of the country whose VAT is charged. total_money (Required): {@link
         * MoneyValue}. The face value of the credit note, the sum of its lines. Monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. updated_at
         * (Required): string. When the credit note last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current credit note version. Send
         * this as expected_version when updating the draft. Format: int64. minimum: 1. voided_at
         * (Optional): string. When the credit note was voided. Absent unless its status is voided.
         * Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * Credit applied to the invoice, net of reversed allocations. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "allocated_money": MoneyValue;
            /**
             * Credit available to allocate or refund. Zero on draft and voided notes. On issued
             * notes, total_money equals allocated_money plus pending_refund_money plus
             * refunded_money plus available_money. Monetary amount represented as integer minor
             * units plus an ISO 4217 currency code.
             */
            "available_money": MoneyValue;
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no buyer tax identity was captured on the source invoice.
             * Customer deletion preserves identities captured on issued invoices and credit notes.
             * anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on
             * invoices and credit notes. Flint does not verify IDs. On a customer, automatic tax
             * sends the tax ID for an EU, GB, AU or NZ destination to its tax provider, which can
             * apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "buyer_tax_identity": ((TaxIdentity) | (null));
            /**
             * When the credit note was created. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /** Unique identifier of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". */
            "credit_note_id": string;
            /**
             * Assigned at issue and stable from then on. Absent while the credit note is a draft.
             */
            "credit_note_number"?: string;
            /**
             * Caller-owned identifier for this resource in an external system. `null` when unset.
             * minLength: 1. maxLength: 255. Example: "warehouse-1842".
             */
            "external_reference_id": string | null;
            /**
             * Summary of the source invoice. Returned only with expand=invoice. An invoice's
             * summary fields, including status, due date, and paid, outstanding, and refunded
             * amounts, returned when the invoice is expanded.
             */
            "invoice"?: ExpandedInvoiceSummary;
            /** The invoice this credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
            "invoice_id": string;
            /**
             * When the credit note was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "issued_at"?: string;
            /**
             * Status of the latest refund requested through this credit note. Absent when the note
             * has no requested refund. Value enum: "pending", "succeeded", "partially_succeeded",
             * "failed".
             */
            "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
            /**
             * Itemized corrections against frozen invoice lines. Amount and quantity corrections
             * share each source line's remaining value, discount, and tax across issued credit
             * notes that have not been voided. Drafts reserve no credit. [] (Value): {@link
             * CreditNoteLineItem}. One correction calculated from the frozen invoice line's
             * remaining billed value, discount, and tax. The source line's inclusive or additive
             * tax mode is preserved. Current catalog prices and tax settings do not affect the
             * correction. Stored issued values are never recalculated by a read.
             */
            "line_items": Array<CreditNoteLineItem>;
            /** Free text shown on the credit note, up to 4096 characters. `null` when unset. */
            "memo": string | null;
            /**
             * The merchant that owns the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Credit reserved by linked refunds that have not resolved yet. Released if a refund
             * fails or is canceled. Monetary amount represented as integer minor units plus an ISO
             * 4217 currency code.
             */
            "pending_refund_money": MoneyValue;
            /**
             * Why the invoice is being corrected. Shown on the credit note document. Value enum:
             * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other".
             */
            "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
            /**
             * Credit consumed by linked refunds that succeeded. Monetary amount represented as
             * integer minor units plus an ISO 4217 currency code.
             */
            "refunded_money": MoneyValue;
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no seller tax identity was captured. anyOf[1] (Value):
             * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
             * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax
             * ID for an EU, GB, AU or NZ destination to its tax provider, which can apply a
             * reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "seller_tax_identity": ((TaxIdentity) | (null));
            /**
             * draft while the credit note is editable, issued once it is numbered and frozen,
             * voided once withdrawn. Value enum: "draft", "issued", "voided".
             */
            "status": "draft" | "issued" | "voided" | (string & {});
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "issue", "void". [] (Value):
             * string. Value enum: "issue", "void".
             */
            "supported_actions": Array<"issue" | "void" | (string & {})>;
            /**
             * Tax credited on the corrected lines, apportioned from the invoice's frozen tax
             * breakdowns. Empty when no frozen tax rows match the corrections. [] (Value): {@link
             * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit
             * note line.
             */
            "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
            /**
             * The credit note's VAT stated in the currency of the country that charges it, frozen
             * at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
             * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT
             * and taxable amount converted the same way. Always [] on drafts and when the invoice
             * froze no conversion. The credit note PDF prints the same figures. [] (Value): {@link
             * TaxCurrencyConversion}. VAT on an issued document converted into the currency of the
             * country whose VAT is charged.
             */
            "tax_currency_conversions": Array<TaxCurrencyConversion>;
            /**
             * The face value of the credit note, the sum of its lines. Monetary amount represented
             * as integer minor units plus an ISO 4217 currency code.
             */
            "total_money": MoneyValue;
            /**
             * When the credit note last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * Current credit note version. Send this as expected_version when updating the draft.
             * Format: int64. minimum: 1.
             */
            "version": number;
            /**
             * When the credit note was voided. Absent unless its status is voided. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at"?: string;
        };
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "credit_note.created". */
    "event_type"?: "credit_note.created";
});
/** Credit to apply to the invoice when issuing a credit note. */
export type CreditNoteIssueAllocationRequest = {
    /**
     * Credit to apply. Omit to apply the smaller of the credit available after issue and the
     * invoice's outstanding balance. An explicit amount must be positive, use the invoice's
     * currency, and fit both balances. Either way, the allocation must leave the order's unpaid
     * tip outstanding. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "amount_money"?: MoneyValue;
};
/** Credit to apply to the invoice when issuing a credit note. */
export type CreditNoteIssueAllocationRequestInput = {
    /**
     * Credit to apply. Omit to apply the smaller of the credit available after issue and the
     * invoice's outstanding balance. An explicit amount must be positive, use the invoice's
     * currency, and fit both balances. Either way, the allocation must leave the order's unpaid
     * tip outstanding. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "amount_money"?: MoneyValueInput;
};
export type CreditNoteIssuedEvent = ((((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "allocated_money": MoneyValue;
            "available_money": MoneyValue;
            "buyer_tax_identity": ((TaxIdentity) | (null));
            "created_at": string;
            "credit_note_id": string;
            "credit_note_number"?: string;
            "external_reference_id": string | null;
            "invoice"?: ExpandedInvoiceSummary;
            "invoice_id": string;
            "issued_at"?: string;
            "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
            "line_items": Array<CreditNoteLineItem>;
            "memo": string | null;
            "merchant_id": string;
            "pending_refund_money": MoneyValue;
            "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
            "refunded_money": MoneyValue;
            "seller_tax_identity": ((TaxIdentity) | (null));
            "status": "draft" | "issued" | "voided" | (string & {});
            "supported_actions": Array<"issue" | "void" | (string & {})>;
            "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
            "tax_currency_conversions": Array<TaxCurrencyConversion>;
            "total_money": MoneyValue;
            "updated_at": string;
            "version": number;
            "voided_at"?: string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "allocated_money"?: ((MoneyValuePreviousAttributes) | (null));
            "available_money"?: ((MoneyValuePreviousAttributes) | (null));
            "buyer_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "credit_note_id"?: ((string) | (null));
            "credit_note_number"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "invoice"?: ((ExpandedInvoiceSummaryPreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "issued_at"?: ((string) | (null));
            "latest_refund_status"?: (("pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {})) | (null));
            "line_items"?: ((Array<CreditNoteLineItemPreviousAttributes>) | (null));
            "memo"?: ((string) | (null));
            "merchant_id"?: ((string) | (null));
            "pending_refund_money"?: ((MoneyValuePreviousAttributes) | (null));
            "reason"?: (("returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {}))
                | (null));
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            "seller_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            "status"?: (("draft" | "issued" | "voided" | (string & {})) | (null));
            "supported_actions"?: ((Array<"issue" | "void" | (string & {})>) | (null));
            "tax_breakdowns"?: ((Array<CreditNoteTaxBreakdownPreviousAttributes>) | (null));
            "tax_currency_conversions"?: ((Array<TaxCurrencyConversionPreviousAttributes>) | (null));
            "total_money"?: ((MoneyValuePreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "voided_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("merchant") & ("merchant");
    "event_type"?: "credit_note.issued";
}))
    | ((Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "allocated_money": MoneyValue;
            "available_money": MoneyValue;
            "buyer_tax_identity": ((TaxIdentity) | (null));
            "created_at": string;
            "credit_note_id": string;
            "credit_note_number"?: string;
            "external_reference_id": string | null;
            "invoice"?: ExpandedInvoiceSummary;
            "invoice_id": string;
            "issued_at"?: string;
            "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
            "line_items": Array<CreditNoteLineItem>;
            "memo": string | null;
            "merchant_id": string;
            "pending_refund_money": MoneyValue;
            "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
            "refunded_money": MoneyValue;
            "seller_tax_identity": ((TaxIdentity) | (null));
            "status": "draft" | "issued" | "voided" | (string & {});
            "supported_actions": Array<"issue" | "void" | (string & {})>;
            "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
            "tax_currency_conversions": Array<TaxCurrencyConversion>;
            "total_money": MoneyValue;
            "updated_at": string;
            "version": number;
            "voided_at"?: string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "allocated_money"?: ((MoneyValuePreviousAttributes) | (null));
            "available_money"?: ((MoneyValuePreviousAttributes) | (null));
            "buyer_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            "created_at"?: ((string) | (null));
            "credit_note_id"?: ((string) | (null));
            "credit_note_number"?: ((string) | (null));
            "external_reference_id"?: ((string) | (null));
            "invoice"?: ((ExpandedInvoiceSummaryPreviousAttributes) | (null));
            "invoice_id"?: ((string) | (null));
            "issued_at"?: ((string) | (null));
            "latest_refund_status"?: (("pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {})) | (null));
            "line_items"?: ((Array<CreditNoteLineItemPreviousAttributes>) | (null));
            "memo"?: ((string) | (null));
            "merchant_id"?: ((string) | (null));
            "pending_refund_money"?: ((MoneyValuePreviousAttributes) | (null));
            "reason"?: (("returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {}))
                | (null));
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            "seller_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            "status"?: (("draft" | "issued" | "voided" | (string & {})) | (null));
            "supported_actions"?: ((Array<"issue" | "void" | (string & {})>) | (null));
            "tax_breakdowns"?: ((Array<CreditNoteTaxBreakdownPreviousAttributes>) | (null));
            "tax_currency_conversions"?: ((Array<TaxCurrencyConversionPreviousAttributes>) | (null));
            "total_money"?: ((MoneyValuePreviousAttributes) | (null));
            "updated_at"?: ((string) | (null));
            "version"?: ((number) | (null));
            "voided_at"?: ((string) | (null));
        });
    };
    "event_source"?: ("installed_merchants") & ("installed_merchants");
    "event_type"?: "credit_note.issued";
    "source"?: ({
        "environment_grant_id": string;
        "merchant_id": string;
        "mode": "test" | "live" | (string & {});
        "partner_app_install_id": string;
        "sandbox_id"?: string;
    });
})))
    & {
    "event_type": "credit_note.issued";
});
/**
 * The `credit_note.issued` webhook payload for the `installed_merchants` event source. Fields
 * shared by partner webhook payloads.
 */
export type CreditNoteIssuedInstalledMerchantsEvent = (Exclude<PartnerWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.allocated_money (Required): {@link MoneyValue}. Credit applied to
     * the invoice, net of reversed allocations. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. object.available_money (Required): {@link MoneyValue}.
     * Credit available to allocate or refund. Zero on draft and voided notes. On issued notes,
     * total_money equals allocated_money plus pending_refund_money plus refunded_money plus
     * available_money. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code. object.buyer_tax_identity (Required): {@link TaxIdentity} or null. Identity
     * frozen on the source invoice at issue. Later profile edits do not change this document.
     * `null` when no buyer tax identity was captured on the source invoice. Customer deletion
     * preserves identities captured on issued invoices and credit notes.
     * object.buyer_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal
     * identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer,
     * automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider,
     * which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an
     * owned collection in display order; replacing the array requires the parent's
     * expected_version. Existing entries retain their document_tax_id; omit an entry to remove it,
     * or omit its ID to add one. object.buyer_tax_identity.anyOf[2] (Value): null.
     * object.created_at (Required): string. When the credit note was created. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.credit_note_id (Required): string. Unique identifier
     * of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". object.credit_note_number
     * (Optional): string. Assigned at issue and stable from then on. Absent while the credit note
     * is a draft. object.external_reference_id (Required): string or null. Caller-owned identifier
     * for this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842". object.invoice (Optional): {@link ExpandedInvoiceSummary}.
     * Summary of the source invoice. Returned only with expand=invoice. An invoice's summary
     * fields, including status, due date, and paid, outstanding, and refunded amounts, returned
     * when the invoice is expanded. object.invoice_id (Required): string. The invoice this credit
     * note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". object.issued_at (Optional):
     * string. When the credit note was issued. Absent on a draft. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.latest_refund_status (Optional): string. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed". object.line_items
     * (Required): Array of {@link CreditNoteLineItem}. Itemized corrections against frozen invoice
     * lines. Amount and quantity corrections share each source line's remaining value, discount,
     * and tax across issued credit notes that have not been voided. Drafts reserve no credit.
     * object.line_items[] (Value): {@link CreditNoteLineItem}. One correction calculated from the
     * frozen invoice line's remaining billed value, discount, and tax. The source line's inclusive
     * or additive tax mode is preserved. Current catalog prices and tax settings do not affect the
     * correction. Stored issued values are never recalculated by a read. object.memo (Required):
     * string or null. Free text shown on the credit note, up to 4096 characters. `null` when
     * unset. object.merchant_id (Required): string. The merchant that owns the credit note.
     * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.pending_refund_money (Required): {@link
     * MoneyValue}. Credit reserved by linked refunds that have not resolved yet. Released if a
     * refund fails or is canceled. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.reason (Required): string. Why the invoice is being corrected.
     * Shown on the credit note document. Value enum: "returned_goods", "order_adjustment",
     * "billing_error", "goodwill", "other". object.refunded_money (Required): {@link MoneyValue}.
     * Credit consumed by linked refunds that succeeded. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. object.seller_tax_identity (Required): {@link
     * TaxIdentity} or null. Identity frozen on the source invoice at issue. Later profile edits do
     * not change this document. `null` when no seller tax identity was captured.
     * object.seller_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal
     * identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer,
     * automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider,
     * which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an
     * owned collection in display order; replacing the array requires the parent's
     * expected_version. Existing entries retain their document_tax_id; omit an entry to remove it,
     * or omit its ID to add one. object.seller_tax_identity.anyOf[2] (Value): null. object.status
     * (Required): string. draft while the credit note is editable, issued once it is numbered and
     * frozen, voided once withdrawn. Value enum: "draft", "issued", "voided".
     * object.supported_actions (Required): Array of string. Lifecycle actions Flint accepts for
     * this resource now, based on stored state. Independent of the caller's permissions; each
     * action still requires its route's scope. Always [] when no action is available. [] enum:
     * "issue", "void". object.supported_actions[] (Value): string. Value enum: "issue", "void".
     * object.tax_breakdowns (Optional): Array of {@link CreditNoteTaxBreakdown}. Tax credited on
     * the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
     * frozen tax rows match the corrections. object.tax_breakdowns[] (Value): {@link
     * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
     * line. object.tax_currency_conversions (Required): Array of {@link TaxCurrencyConversion}.
     * The credit note's VAT stated in the currency of the country that charges it, frozen at
     * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source
     * from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
     * converted the same way. Always [] on drafts and when the invoice froze no conversion. The
     * credit note PDF prints the same figures. object.tax_currency_conversions[] (Value): {@link
     * TaxCurrencyConversion}. VAT on an issued document converted into the currency of the country
     * whose VAT is charged. object.total_money (Required): {@link MoneyValue}. The face value of
     * the credit note, the sum of its lines. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. object.updated_at (Required): string. When the credit note
     * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current credit note version. Send this as expected_version when updating the draft.
     * Format: int64. minimum: 1. object.voided_at (Optional): string. When the credit note was
     * voided. Absent unless its status is voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous values of changed
     * top-level fields in data.object, at this delivery's API version. Nested changes include the
     * whole previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.allocated_money (Optional): {@link MoneyValuePreviousAttributes} or
     * null. Credit applied to the invoice, net of reversed allocations.
     * previous_attributes.allocated_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.allocated_money.anyOf[2] (Value): null.
     * previous_attributes.available_money (Optional): {@link MoneyValuePreviousAttributes} or
     * null. Credit available to allocate or refund. Zero on draft and voided notes. On issued
     * notes, total_money equals allocated_money plus pending_refund_money plus refunded_money plus
     * available_money. previous_attributes.available_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.available_money.anyOf[2] (Value): null.
     * previous_attributes.buyer_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or
     * null. Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no buyer tax identity was captured on the source invoice. Customer
     * deletion preserves identities captured on issued invoices and credit notes.
     * previous_attributes.buyer_tax_identity.anyOf[1] (Value): {@link
     * TaxIdentityPreviousAttributes}. previous_attributes.buyer_tax_identity.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. When the credit note was
     * created. previous_attributes.created_at.anyOf[1] (Value): string. When the credit note was
     * created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.credit_note_id
     * (Optional): string or null. Unique identifier of the credit note.
     * previous_attributes.credit_note_id.anyOf[1] (Value): string. Unique identifier of the credit
     * note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". previous_attributes.credit_note_id.anyOf[2]
     * (Value): null. previous_attributes.credit_note_number (Optional): string or null. Assigned
     * at issue and stable from then on. Absent while the credit note is a draft.
     * previous_attributes.credit_note_number.anyOf[1] (Value): string. Assigned at issue and
     * stable from then on. Absent while the credit note is a draft.
     * previous_attributes.credit_note_number.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system. `null` when unset.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842". previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.invoice (Optional): {@link ExpandedInvoiceSummaryPreviousAttributes} or
     * null. Summary of the source invoice. Returned only with expand=invoice.
     * previous_attributes.invoice.anyOf[1] (Value): {@link
     * ExpandedInvoiceSummaryPreviousAttributes}. previous_attributes.invoice.anyOf[2] (Value):
     * null. previous_attributes.invoice_id (Optional): string or null. The invoice this credit
     * note corrects. previous_attributes.invoice_id.anyOf[1] (Value): string. The invoice this
     * credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     * previous_attributes.invoice_id.anyOf[2] (Value): null. previous_attributes.issued_at
     * (Optional): string or null. When the credit note was issued. Absent on a draft.
     * previous_attributes.issued_at.anyOf[1] (Value): string. When the credit note was issued.
     * Absent on a draft. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.issued_at.anyOf[2] (Value): null.
     * previous_attributes.latest_refund_status (Optional): string or null. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed".
     * previous_attributes.latest_refund_status.anyOf[1] (Value): string. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed".
     * previous_attributes.latest_refund_status.anyOf[2] (Value): null.
     * previous_attributes.line_items (Optional): Array of {@link
     * CreditNoteLineItemPreviousAttributes} or null. Itemized corrections against frozen invoice
     * lines. Amount and quantity corrections share each source line's remaining value, discount,
     * and tax across issued credit notes that have not been voided. Drafts reserve no credit.
     * previous_attributes.line_items.anyOf[1] (Value): Array of {@link
     * CreditNoteLineItemPreviousAttributes}. Itemized corrections against frozen invoice lines.
     * Amount and quantity corrections share each source line's remaining value, discount, and tax
     * across issued credit notes that have not been voided. Drafts reserve no credit.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * CreditNoteLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.memo (Optional): string or null. Free text shown on the credit
     * note, up to 4096 characters. `null` when unset. previous_attributes.memo.anyOf[1] (Value):
     * string. Free text shown on the credit note, up to 4096 characters. `null` when unset.
     * previous_attributes.memo.anyOf[2] (Value): null. previous_attributes.merchant_id (Optional):
     * string or null. The merchant that owns the credit note.
     * previous_attributes.merchant_id.anyOf[1] (Value): string. The merchant that owns the credit
     * note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". previous_attributes.merchant_id.anyOf[2]
     * (Value): null. previous_attributes.pending_refund_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Credit reserved by linked refunds that have not
     * resolved yet. Released if a refund fails or is canceled.
     * previous_attributes.pending_refund_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.pending_refund_money.anyOf[2] (Value):
     * null. previous_attributes.reason (Optional): string or null. Why the invoice is being
     * corrected. Shown on the credit note document. Value enum: "returned_goods",
     * "order_adjustment", "billing_error", "goodwill", "other".
     * previous_attributes.reason.anyOf[1] (Value): string. Why the invoice is being corrected.
     * Shown on the credit note document. Value enum: "returned_goods", "order_adjustment",
     * "billing_error", "goodwill", "other". previous_attributes.reason.anyOf[2] (Value): null.
     * previous_attributes.refunded_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * Credit consumed by linked refunds that succeeded.
     * previous_attributes.refunded_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.refunded_money.anyOf[2] (Value): null.
     * previous_attributes.seller_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or
     * null. Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no seller tax identity was captured.
     * previous_attributes.seller_tax_identity.anyOf[1] (Value): {@link
     * TaxIdentityPreviousAttributes}. previous_attributes.seller_tax_identity.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. draft while the credit note is
     * editable, issued once it is numbered and frozen, voided once withdrawn. Value enum: "draft",
     * "issued", "voided". previous_attributes.status.anyOf[1] (Value): string. draft while the
     * credit note is editable, issued once it is numbered and frozen, voided once withdrawn. Value
     * enum: "draft", "issued", "voided". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions
     * Flint accepts for this resource now, based on stored state. Independent of the caller's
     * permissions; each action still requires its route's scope. Always [] when no action is
     * available. [] enum: "issue", "void". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Lifecycle actions Flint accepts for this resource now, based on stored
     * state. Independent of the caller's permissions; each action still requires its route's
     * scope. Always [] when no action is available. [] enum: "issue", "void".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "issue",
     * "void". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.tax_breakdowns (Optional): Array of {@link
     * CreditNoteTaxBreakdownPreviousAttributes} or null. Tax credited on the corrected lines,
     * apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match
     * the corrections. previous_attributes.tax_breakdowns.anyOf[1] (Value): Array of {@link
     * CreditNoteTaxBreakdownPreviousAttributes}. Tax credited on the corrected lines, apportioned
     * from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the
     * corrections. previous_attributes.tax_breakdowns.anyOf[1][] (Value): {@link
     * CreditNoteTaxBreakdownPreviousAttributes}. previous_attributes.tax_breakdowns.anyOf[2]
     * (Value): null. previous_attributes.tax_currency_conversions (Optional): Array of {@link
     * TaxCurrencyConversionPreviousAttributes} or null. The credit note's VAT stated in the
     * currency of the country that charges it, frozen at issue. Each entry reuses the invoice's
     * currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions,
     * with this note's credited VAT and taxable amount converted the same way. Always [] on drafts
     * and when the invoice froze no conversion. The credit note PDF prints the same figures.
     * previous_attributes.tax_currency_conversions.anyOf[1] (Value): Array of {@link
     * TaxCurrencyConversionPreviousAttributes}. The credit note's VAT stated in the currency of
     * the country that charges it, frozen at issue. Each entry reuses the invoice's currency,
     * exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this
     * note's credited VAT and taxable amount converted the same way. Always [] on drafts and when
     * the invoice froze no conversion. The credit note PDF prints the same figures.
     * previous_attributes.tax_currency_conversions.anyOf[1][] (Value): {@link
     * TaxCurrencyConversionPreviousAttributes}.
     * previous_attributes.tax_currency_conversions.anyOf[2] (Value): null.
     * previous_attributes.total_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * The face value of the credit note, the sum of its lines.
     * previous_attributes.total_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.total_money.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. When the credit note last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the credit note last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Current credit note
     * version. Send this as expected_version when updating the draft.
     * previous_attributes.version.anyOf[1] (Value): integer. Current credit note version. Send
     * this as expected_version when updating the draft. Format: int64. minimum: 1.
     * previous_attributes.version.anyOf[2] (Value): null. previous_attributes.voided_at
     * (Optional): string or null. When the credit note was voided. Absent unless its status is
     * voided. previous_attributes.voided_at.anyOf[1] (Value): string. When the credit note was
     * voided. Absent unless its status is voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * allocated_money (Required): {@link MoneyValue}. Credit applied to the invoice, net of
         * reversed allocations. Monetary amount represented as integer minor units plus an ISO
         * 4217 currency code. available_money (Required): {@link MoneyValue}. Credit available to
         * allocate or refund. Zero on draft and voided notes. On issued notes, total_money equals
         * allocated_money plus pending_refund_money plus refunded_money plus available_money.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * buyer_tax_identity (Required): {@link TaxIdentity} or null. Identity frozen on the
         * source invoice at issue. Later profile edits do not change this document. `null` when no
         * buyer tax identity was captured on the source invoice. Customer deletion preserves
         * identities captured on issued invoices and credit notes. buyer_tax_identity.anyOf[1]
         * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
         * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID
         * for an EU, GB, AU or NZ destination to its tax provider, which can apply a reverse
         * charge; other IDs do not change tax treatment. Tax IDs are an owned collection in
         * display order; replacing the array requires the parent's expected_version. Existing
         * entries retain their document_tax_id; omit an entry to remove it, or omit its ID to add
         * one. buyer_tax_identity.anyOf[2] (Value): null. created_at (Required): string. When the
         * credit note was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * credit_note_id (Required): string. Unique identifier of the credit note. Example:
         * "cn_01KEZF7C00N1TRRCVDNY8S471H". credit_note_number (Optional): string. Assigned at
         * issue and stable from then on. Absent while the credit note is a draft.
         * external_reference_id (Required): string or null. Caller-owned identifier for this
         * resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
         * Example: "warehouse-1842". invoice (Optional): {@link ExpandedInvoiceSummary}. Summary
         * of the source invoice. Returned only with expand=invoice. An invoice's summary fields,
         * including status, due date, and paid, outstanding, and refunded amounts, returned when
         * the invoice is expanded. invoice_id (Required): string. The invoice this credit note
         * corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". issued_at (Optional): string. When
         * the credit note was issued. Absent on a draft. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". latest_refund_status (Optional): string. Status of the latest
         * refund requested through this credit note. Absent when the note has no requested refund.
         * Value enum: "pending", "succeeded", "partially_succeeded", "failed". line_items
         * (Required): Array of {@link CreditNoteLineItem}. Itemized corrections against frozen
         * invoice lines. Amount and quantity corrections share each source line's remaining value,
         * discount, and tax across issued credit notes that have not been voided. Drafts reserve
         * no credit. line_items[] (Value): {@link CreditNoteLineItem}. One correction calculated
         * from the frozen invoice line's remaining billed value, discount, and tax. The source
         * line's inclusive or additive tax mode is preserved. Current catalog prices and tax
         * settings do not affect the correction. Stored issued values are never recalculated by a
         * read. memo (Required): string or null. Free text shown on the credit note, up to 4096
         * characters. `null` when unset. merchant_id (Required): string. The merchant that owns
         * the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". pending_refund_money
         * (Required): {@link MoneyValue}. Credit reserved by linked refunds that have not resolved
         * yet. Released if a refund fails or is canceled. Monetary amount represented as integer
         * minor units plus an ISO 4217 currency code. reason (Required): string. Why the invoice
         * is being corrected. Shown on the credit note document. Value enum: "returned_goods",
         * "order_adjustment", "billing_error", "goodwill", "other". refunded_money (Required):
         * {@link MoneyValue}. Credit consumed by linked refunds that succeeded. Monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. seller_tax_identity
         * (Required): {@link TaxIdentity} or null. Identity frozen on the source invoice at issue.
         * Later profile edits do not change this document. `null` when no seller tax identity was
         * captured. seller_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided
         * legal identity displayed on invoices and credit notes. Flint does not verify IDs. On a
         * customer, automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax
         * provider, which can apply a reverse charge; other IDs do not change tax treatment. Tax
         * IDs are an owned collection in display order; replacing the array requires the parent's
         * expected_version. Existing entries retain their document_tax_id; omit an entry to remove
         * it, or omit its ID to add one. seller_tax_identity.anyOf[2] (Value): null. status
         * (Required): string. draft while the credit note is editable, issued once it is numbered
         * and frozen, voided once withdrawn. Value enum: "draft", "issued", "voided".
         * supported_actions (Required): Array of string. Lifecycle actions Flint accepts for this
         * resource now, based on stored state. Independent of the caller's permissions; each
         * action still requires its route's scope. Always [] when no action is available. [] enum:
         * "issue", "void". supported_actions[] (Value): string. Value enum: "issue", "void".
         * tax_breakdowns (Optional): Array of {@link CreditNoteTaxBreakdown}. Tax credited on the
         * corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
         * frozen tax rows match the corrections. tax_breakdowns[] (Value): {@link
         * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
         * line. tax_currency_conversions (Required): Array of {@link TaxCurrencyConversion}. The
         * credit note's VAT stated in the currency of the country that charges it, frozen at
         * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
         * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and
         * taxable amount converted the same way. Always [] on drafts and when the invoice froze no
         * conversion. The credit note PDF prints the same figures. tax_currency_conversions[]
         * (Value): {@link TaxCurrencyConversion}. VAT on an issued document converted into the
         * currency of the country whose VAT is charged. total_money (Required): {@link
         * MoneyValue}. The face value of the credit note, the sum of its lines. Monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. updated_at
         * (Required): string. When the credit note last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current credit note version. Send
         * this as expected_version when updating the draft. Format: int64. minimum: 1. voided_at
         * (Optional): string. When the credit note was voided. Absent unless its status is voided.
         * Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * Credit applied to the invoice, net of reversed allocations. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "allocated_money": MoneyValue;
            /**
             * Credit available to allocate or refund. Zero on draft and voided notes. On issued
             * notes, total_money equals allocated_money plus pending_refund_money plus
             * refunded_money plus available_money. Monetary amount represented as integer minor
             * units plus an ISO 4217 currency code.
             */
            "available_money": MoneyValue;
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no buyer tax identity was captured on the source invoice.
             * Customer deletion preserves identities captured on issued invoices and credit notes.
             * anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on
             * invoices and credit notes. Flint does not verify IDs. On a customer, automatic tax
             * sends the tax ID for an EU, GB, AU or NZ destination to its tax provider, which can
             * apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "buyer_tax_identity": ((TaxIdentity) | (null));
            /**
             * When the credit note was created. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /** Unique identifier of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". */
            "credit_note_id": string;
            /**
             * Assigned at issue and stable from then on. Absent while the credit note is a draft.
             */
            "credit_note_number"?: string;
            /**
             * Caller-owned identifier for this resource in an external system. `null` when unset.
             * minLength: 1. maxLength: 255. Example: "warehouse-1842".
             */
            "external_reference_id": string | null;
            /**
             * Summary of the source invoice. Returned only with expand=invoice. An invoice's
             * summary fields, including status, due date, and paid, outstanding, and refunded
             * amounts, returned when the invoice is expanded.
             */
            "invoice"?: ExpandedInvoiceSummary;
            /** The invoice this credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
            "invoice_id": string;
            /**
             * When the credit note was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "issued_at"?: string;
            /**
             * Status of the latest refund requested through this credit note. Absent when the note
             * has no requested refund. Value enum: "pending", "succeeded", "partially_succeeded",
             * "failed".
             */
            "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
            /**
             * Itemized corrections against frozen invoice lines. Amount and quantity corrections
             * share each source line's remaining value, discount, and tax across issued credit
             * notes that have not been voided. Drafts reserve no credit. [] (Value): {@link
             * CreditNoteLineItem}. One correction calculated from the frozen invoice line's
             * remaining billed value, discount, and tax. The source line's inclusive or additive
             * tax mode is preserved. Current catalog prices and tax settings do not affect the
             * correction. Stored issued values are never recalculated by a read.
             */
            "line_items": Array<CreditNoteLineItem>;
            /** Free text shown on the credit note, up to 4096 characters. `null` when unset. */
            "memo": string | null;
            /**
             * The merchant that owns the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Credit reserved by linked refunds that have not resolved yet. Released if a refund
             * fails or is canceled. Monetary amount represented as integer minor units plus an ISO
             * 4217 currency code.
             */
            "pending_refund_money": MoneyValue;
            /**
             * Why the invoice is being corrected. Shown on the credit note document. Value enum:
             * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other".
             */
            "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
            /**
             * Credit consumed by linked refunds that succeeded. Monetary amount represented as
             * integer minor units plus an ISO 4217 currency code.
             */
            "refunded_money": MoneyValue;
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no seller tax identity was captured. anyOf[1] (Value):
             * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
             * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax
             * ID for an EU, GB, AU or NZ destination to its tax provider, which can apply a
             * reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "seller_tax_identity": ((TaxIdentity) | (null));
            /**
             * draft while the credit note is editable, issued once it is numbered and frozen,
             * voided once withdrawn. Value enum: "draft", "issued", "voided".
             */
            "status": "draft" | "issued" | "voided" | (string & {});
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "issue", "void". [] (Value):
             * string. Value enum: "issue", "void".
             */
            "supported_actions": Array<"issue" | "void" | (string & {})>;
            /**
             * Tax credited on the corrected lines, apportioned from the invoice's frozen tax
             * breakdowns. Empty when no frozen tax rows match the corrections. [] (Value): {@link
             * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit
             * note line.
             */
            "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
            /**
             * The credit note's VAT stated in the currency of the country that charges it, frozen
             * at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
             * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT
             * and taxable amount converted the same way. Always [] on drafts and when the invoice
             * froze no conversion. The credit note PDF prints the same figures. [] (Value): {@link
             * TaxCurrencyConversion}. VAT on an issued document converted into the currency of the
             * country whose VAT is charged.
             */
            "tax_currency_conversions": Array<TaxCurrencyConversion>;
            /**
             * The face value of the credit note, the sum of its lines. Monetary amount represented
             * as integer minor units plus an ISO 4217 currency code.
             */
            "total_money": MoneyValue;
            /**
             * When the credit note last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * Current credit note version. Send this as expected_version when updating the draft.
             * Format: int64. minimum: 1.
             */
            "version": number;
            /**
             * When the credit note was voided. Absent unless its status is voided. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at"?: string;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. allocated_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Credit applied to the invoice, net of reversed
         * allocations. allocated_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * allocated_money.anyOf[2] (Value): null. available_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Credit available to allocate or refund. Zero on
         * draft and voided notes. On issued notes, total_money equals allocated_money plus
         * pending_refund_money plus refunded_money plus available_money. available_money.anyOf[1]
         * (Value): {@link MoneyValuePreviousAttributes}. available_money.anyOf[2] (Value): null.
         * buyer_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or null. Identity
         * frozen on the source invoice at issue. Later profile edits do not change this document.
         * `null` when no buyer tax identity was captured on the source invoice. Customer deletion
         * preserves identities captured on issued invoices and credit notes.
         * buyer_tax_identity.anyOf[1] (Value): {@link TaxIdentityPreviousAttributes}.
         * buyer_tax_identity.anyOf[2] (Value): null. created_at (Optional): string or null. When
         * the credit note was created. created_at.anyOf[1] (Value): string. When the credit note
         * was created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. credit_note_id (Optional): string or null. Unique identifier of the
         * credit note. credit_note_id.anyOf[1] (Value): string. Unique identifier of the credit
         * note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". credit_note_id.anyOf[2] (Value): null.
         * credit_note_number (Optional): string or null. Assigned at issue and stable from then
         * on. Absent while the credit note is a draft. credit_note_number.anyOf[1] (Value):
         * string. Assigned at issue and stable from then on. Absent while the credit note is a
         * draft. credit_note_number.anyOf[2] (Value): null. external_reference_id (Optional):
         * string or null. Caller-owned identifier for this resource in an external system. `null`
         * when unset. external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for
         * this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null. invoice
         * (Optional): {@link ExpandedInvoiceSummaryPreviousAttributes} or null. Summary of the
         * source invoice. Returned only with expand=invoice. invoice.anyOf[1] (Value): {@link
         * ExpandedInvoiceSummaryPreviousAttributes}. invoice.anyOf[2] (Value): null. invoice_id
         * (Optional): string or null. The invoice this credit note corrects. invoice_id.anyOf[1]
         * (Value): string. The invoice this credit note corrects. Example:
         * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null. issued_at
         * (Optional): string or null. When the credit note was issued. Absent on a draft.
         * issued_at.anyOf[1] (Value): string. When the credit note was issued. Absent on a draft.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". issued_at.anyOf[2] (Value): null.
         * latest_refund_status (Optional): string or null. Status of the latest refund requested
         * through this credit note. Absent when the note has no requested refund. Value enum:
         * "pending", "succeeded", "partially_succeeded", "failed". latest_refund_status.anyOf[1]
         * (Value): string. Status of the latest refund requested through this credit note. Absent
         * when the note has no requested refund. Value enum: "pending", "succeeded",
         * "partially_succeeded", "failed". latest_refund_status.anyOf[2] (Value): null. line_items
         * (Optional): Array of {@link CreditNoteLineItemPreviousAttributes} or null. Itemized
         * corrections against frozen invoice lines. Amount and quantity corrections share each
         * source line's remaining value, discount, and tax across issued credit notes that have
         * not been voided. Drafts reserve no credit. line_items.anyOf[1] (Value): Array of {@link
         * CreditNoteLineItemPreviousAttributes}. Itemized corrections against frozen invoice
         * lines. Amount and quantity corrections share each source line's remaining value,
         * discount, and tax across issued credit notes that have not been voided. Drafts reserve
         * no credit. line_items.anyOf[1][] (Value): {@link CreditNoteLineItemPreviousAttributes}.
         * line_items.anyOf[2] (Value): null. memo (Optional): string or null. Free text shown on
         * the credit note, up to 4096 characters. `null` when unset. memo.anyOf[1] (Value):
         * string. Free text shown on the credit note, up to 4096 characters. `null` when unset.
         * memo.anyOf[2] (Value): null. merchant_id (Optional): string or null. The merchant that
         * owns the credit note. merchant_id.anyOf[1] (Value): string. The merchant that owns the
         * credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value):
         * null. pending_refund_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * Credit reserved by linked refunds that have not resolved yet. Released if a refund fails
         * or is canceled. pending_refund_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. pending_refund_money.anyOf[2] (Value): null. reason
         * (Optional): string or null. Why the invoice is being corrected. Shown on the credit note
         * document. Value enum: "returned_goods", "order_adjustment", "billing_error", "goodwill",
         * "other". reason.anyOf[1] (Value): string. Why the invoice is being corrected. Shown on
         * the credit note document. Value enum: "returned_goods", "order_adjustment",
         * "billing_error", "goodwill", "other". reason.anyOf[2] (Value): null. refunded_money
         * (Optional): {@link MoneyValuePreviousAttributes} or null. Credit consumed by linked
         * refunds that succeeded. refunded_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. refunded_money.anyOf[2] (Value): null.
         * seller_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or null. Identity
         * frozen on the source invoice at issue. Later profile edits do not change this document.
         * `null` when no seller tax identity was captured. seller_tax_identity.anyOf[1] (Value):
         * {@link TaxIdentityPreviousAttributes}. seller_tax_identity.anyOf[2] (Value): null.
         * status (Optional): string or null. draft while the credit note is editable, issued once
         * it is numbered and frozen, voided once withdrawn. Value enum: "draft", "issued",
         * "voided". status.anyOf[1] (Value): string. draft while the credit note is editable,
         * issued once it is numbered and frozen, voided once withdrawn. Value enum: "draft",
         * "issued", "voided". status.anyOf[2] (Value): null. supported_actions (Optional): Array
         * of string or null. Lifecycle actions Flint accepts for this resource now, based on
         * stored state. Independent of the caller's permissions; each action still requires its
         * route's scope. Always [] when no action is available. [] enum: "issue", "void".
         * supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions Flint accepts for
         * this resource now, based on stored state. Independent of the caller's permissions; each
         * action still requires its route's scope. Always [] when no action is available. [] enum:
         * "issue", "void". supported_actions.anyOf[1][] (Value): string. Value enum: "issue",
         * "void". supported_actions.anyOf[2] (Value): null. tax_breakdowns (Optional): Array of
         * {@link CreditNoteTaxBreakdownPreviousAttributes} or null. Tax credited on the corrected
         * lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax
         * rows match the corrections. tax_breakdowns.anyOf[1] (Value): Array of {@link
         * CreditNoteTaxBreakdownPreviousAttributes}. Tax credited on the corrected lines,
         * apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows
         * match the corrections. tax_breakdowns.anyOf[1][] (Value): {@link
         * CreditNoteTaxBreakdownPreviousAttributes}. tax_breakdowns.anyOf[2] (Value): null.
         * tax_currency_conversions (Optional): Array of {@link
         * TaxCurrencyConversionPreviousAttributes} or null. The credit note's VAT stated in the
         * currency of the country that charges it, frozen at issue. Each entry reuses the
         * invoice's currency, exchange_rate, rate_date, and rate_source from
         * snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
         * converted the same way. Always [] on drafts and when the invoice froze no conversion.
         * The credit note PDF prints the same figures. tax_currency_conversions.anyOf[1] (Value):
         * Array of {@link TaxCurrencyConversionPreviousAttributes}. The credit note's VAT stated
         * in the currency of the country that charges it, frozen at issue. Each entry reuses the
         * invoice's currency, exchange_rate, rate_date, and rate_source from
         * snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
         * converted the same way. Always [] on drafts and when the invoice froze no conversion.
         * The credit note PDF prints the same figures. tax_currency_conversions.anyOf[1][]
         * (Value): {@link TaxCurrencyConversionPreviousAttributes}.
         * tax_currency_conversions.anyOf[2] (Value): null. total_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. The face value of the credit note, the sum of its
         * lines. total_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * total_money.anyOf[2] (Value): null. updated_at (Optional): string or null. When the
         * credit note last changed. updated_at.anyOf[1] (Value): string. When the credit note last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Current credit note version. Send
         * this as expected_version when updating the draft. version.anyOf[1] (Value): integer.
         * Current credit note version. Send this as expected_version when updating the draft.
         * Format: int64. minimum: 1. version.anyOf[2] (Value): null. voided_at (Optional): string
         * or null. When the credit note was voided. Absent unless its status is voided.
         * voided_at.anyOf[1] (Value): string. When the credit note was voided. Absent unless its
         * status is voided. Format: date-time. Example: "2026-08-02T16:00:00Z". voided_at.anyOf[2]
         * (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Credit applied to the invoice, net of reversed allocations. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "allocated_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Credit available to allocate or refund. Zero on draft and voided notes. On issued
             * notes, total_money equals allocated_money plus pending_refund_money plus
             * refunded_money plus available_money. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no buyer tax identity was captured on the source invoice.
             * Customer deletion preserves identities captured on issued invoices and credit notes.
             * anyOf[1] (Value): {@link TaxIdentityPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            /**
             * When the credit note was created. anyOf[1] (Value): string. When the credit note was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Unique identifier of the credit note. anyOf[1] (Value): string. Unique identifier of
             * the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". anyOf[2] (Value): null.
             */
            "credit_note_id"?: ((string) | (null));
            /**
             * Assigned at issue and stable from then on. Absent while the credit note is a draft.
             * anyOf[1] (Value): string. Assigned at issue and stable from then on. Absent while
             * the credit note is a draft. anyOf[2] (Value): null.
             */
            "credit_note_number"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. `null` when unset.
             * anyOf[1] (Value): string. Caller-owned identifier for this resource in an external
             * system. `null` when unset. minLength: 1. maxLength: 255. Example: "warehouse-1842".
             * anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Summary of the source invoice. Returned only with expand=invoice. anyOf[1] (Value):
             * {@link ExpandedInvoiceSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "invoice"?: ((ExpandedInvoiceSummaryPreviousAttributes) | (null));
            /**
             * The invoice this credit note corrects. anyOf[1] (Value): string. The invoice this
             * credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". anyOf[2] (Value):
             * null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * When the credit note was issued. Absent on a draft. anyOf[1] (Value): string. When
             * the credit note was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "issued_at"?: ((string) | (null));
            /**
             * Status of the latest refund requested through this credit note. Absent when the note
             * has no requested refund. Value enum: "pending", "succeeded", "partially_succeeded",
             * "failed". anyOf[1] (Value): string. Status of the latest refund requested through
             * this credit note. Absent when the note has no requested refund. Value enum:
             * "pending", "succeeded", "partially_succeeded", "failed". anyOf[2] (Value): null.
             */
            "latest_refund_status"?: (("pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {})) | (null));
            /**
             * Itemized corrections against frozen invoice lines. Amount and quantity corrections
             * share each source line's remaining value, discount, and tax across issued credit
             * notes that have not been voided. Drafts reserve no credit. anyOf[1] (Value): Array
             * of {@link CreditNoteLineItemPreviousAttributes}. Itemized corrections against frozen
             * invoice lines. Amount and quantity corrections share each source line's remaining
             * value, discount, and tax across issued credit notes that have not been voided.
             * Drafts reserve no credit. anyOf[1][] (Value): {@link
             * CreditNoteLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<CreditNoteLineItemPreviousAttributes>) | (null));
            /**
             * Free text shown on the credit note, up to 4096 characters. `null` when unset.
             * anyOf[1] (Value): string. Free text shown on the credit note, up to 4096 characters.
             * `null` when unset. anyOf[2] (Value): null.
             */
            "memo"?: ((string) | (null));
            /**
             * The merchant that owns the credit note. anyOf[1] (Value): string. The merchant that
             * owns the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value):
             * null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Credit reserved by linked refunds that have not resolved yet. Released if a refund
             * fails or is canceled. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "pending_refund_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Why the invoice is being corrected. Shown on the credit note document. Value enum:
             * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other". anyOf[1]
             * (Value): string. Why the invoice is being corrected. Shown on the credit note
             * document. Value enum: "returned_goods", "order_adjustment", "billing_error",
             * "goodwill", "other". anyOf[2] (Value): null.
             */
            "reason"?: (("returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {}))
                | (null));
            /**
             * Credit consumed by linked refunds that succeeded. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no seller tax identity was captured. anyOf[1] (Value):
             * {@link TaxIdentityPreviousAttributes}. anyOf[2] (Value): null.
             */
            "seller_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            /**
             * draft while the credit note is editable, issued once it is numbered and frozen,
             * voided once withdrawn. Value enum: "draft", "issued", "voided". anyOf[1] (Value):
             * string. draft while the credit note is editable, issued once it is numbered and
             * frozen, voided once withdrawn. Value enum: "draft", "issued", "voided". anyOf[2]
             * (Value): null.
             */
            "status"?: (("draft" | "issued" | "voided" | (string & {})) | (null));
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "issue", "void". anyOf[1]
             * (Value): Array of string. Lifecycle actions Flint accepts for this resource now,
             * based on stored state. Independent of the caller's permissions; each action still
             * requires its route's scope. Always [] when no action is available. [] enum: "issue",
             * "void". anyOf[1][] (Value): string. Value enum: "issue", "void". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"issue" | "void" | (string & {})>) | (null));
            /**
             * Tax credited on the corrected lines, apportioned from the invoice's frozen tax
             * breakdowns. Empty when no frozen tax rows match the corrections. anyOf[1] (Value):
             * Array of {@link CreditNoteTaxBreakdownPreviousAttributes}. Tax credited on the
             * corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
             * frozen tax rows match the corrections. anyOf[1][] (Value): {@link
             * CreditNoteTaxBreakdownPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax_breakdowns"?: ((Array<CreditNoteTaxBreakdownPreviousAttributes>) | (null));
            /**
             * The credit note's VAT stated in the currency of the country that charges it, frozen
             * at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
             * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT
             * and taxable amount converted the same way. Always [] on drafts and when the invoice
             * froze no conversion. The credit note PDF prints the same figures. anyOf[1] (Value):
             * Array of {@link TaxCurrencyConversionPreviousAttributes}. The credit note's VAT
             * stated in the currency of the country that charges it, frozen at issue. Each entry
             * reuses the invoice's currency, exchange_rate, rate_date, and rate_source from
             * snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
             * converted the same way. Always [] on drafts and when the invoice froze no
             * conversion. The credit note PDF prints the same figures. anyOf[1][] (Value): {@link
             * TaxCurrencyConversionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax_currency_conversions"?: ((Array<TaxCurrencyConversionPreviousAttributes>) | (null));
            /**
             * The face value of the credit note, the sum of its lines. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "total_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * When the credit note last changed. anyOf[1] (Value): string. When the credit note
             * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value):
             * null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current credit note version. Send this as expected_version when updating the draft.
             * anyOf[1] (Value): integer. Current credit note version. Send this as
             * expected_version when updating the draft. Format: int64. minimum: 1. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
            /**
             * When the credit note was voided. Absent unless its status is voided. anyOf[1]
             * (Value): string. When the credit note was voided. Absent unless its status is
             * voided. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "installed_merchants". */
    "event_source"?: "installed_merchants" | (string & {});
    /** Value enum: "credit_note.issued". */
    "event_type"?: "credit_note.issued";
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
 * The `credit_note.issued` webhook payload for the `merchant` event source. Fields shared by
 * merchant webhook payloads.
 */
export type CreditNoteIssuedMerchantEvent = (Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    /**
     *  object (Required): object. The resource snapshot, without expansions. Webhooks omit no
     * additional fields. object.allocated_money (Required): {@link MoneyValue}. Credit applied to
     * the invoice, net of reversed allocations. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. object.available_money (Required): {@link MoneyValue}.
     * Credit available to allocate or refund. Zero on draft and voided notes. On issued notes,
     * total_money equals allocated_money plus pending_refund_money plus refunded_money plus
     * available_money. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code. object.buyer_tax_identity (Required): {@link TaxIdentity} or null. Identity
     * frozen on the source invoice at issue. Later profile edits do not change this document.
     * `null` when no buyer tax identity was captured on the source invoice. Customer deletion
     * preserves identities captured on issued invoices and credit notes.
     * object.buyer_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal
     * identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer,
     * automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider,
     * which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an
     * owned collection in display order; replacing the array requires the parent's
     * expected_version. Existing entries retain their document_tax_id; omit an entry to remove it,
     * or omit its ID to add one. object.buyer_tax_identity.anyOf[2] (Value): null.
     * object.created_at (Required): string. When the credit note was created. Format: date-time.
     * Example: "2026-08-02T16:00:00Z". object.credit_note_id (Required): string. Unique identifier
     * of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". object.credit_note_number
     * (Optional): string. Assigned at issue and stable from then on. Absent while the credit note
     * is a draft. object.external_reference_id (Required): string or null. Caller-owned identifier
     * for this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842". object.invoice (Optional): {@link ExpandedInvoiceSummary}.
     * Summary of the source invoice. Returned only with expand=invoice. An invoice's summary
     * fields, including status, due date, and paid, outstanding, and refunded amounts, returned
     * when the invoice is expanded. object.invoice_id (Required): string. The invoice this credit
     * note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". object.issued_at (Optional):
     * string. When the credit note was issued. Absent on a draft. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". object.latest_refund_status (Optional): string. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed". object.line_items
     * (Required): Array of {@link CreditNoteLineItem}. Itemized corrections against frozen invoice
     * lines. Amount and quantity corrections share each source line's remaining value, discount,
     * and tax across issued credit notes that have not been voided. Drafts reserve no credit.
     * object.line_items[] (Value): {@link CreditNoteLineItem}. One correction calculated from the
     * frozen invoice line's remaining billed value, discount, and tax. The source line's inclusive
     * or additive tax mode is preserved. Current catalog prices and tax settings do not affect the
     * correction. Stored issued values are never recalculated by a read. object.memo (Required):
     * string or null. Free text shown on the credit note, up to 4096 characters. `null` when
     * unset. object.merchant_id (Required): string. The merchant that owns the credit note.
     * Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.pending_refund_money (Required): {@link
     * MoneyValue}. Credit reserved by linked refunds that have not resolved yet. Released if a
     * refund fails or is canceled. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code. object.reason (Required): string. Why the invoice is being corrected.
     * Shown on the credit note document. Value enum: "returned_goods", "order_adjustment",
     * "billing_error", "goodwill", "other". object.refunded_money (Required): {@link MoneyValue}.
     * Credit consumed by linked refunds that succeeded. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code. object.seller_tax_identity (Required): {@link
     * TaxIdentity} or null. Identity frozen on the source invoice at issue. Later profile edits do
     * not change this document. `null` when no seller tax identity was captured.
     * object.seller_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal
     * identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer,
     * automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider,
     * which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an
     * owned collection in display order; replacing the array requires the parent's
     * expected_version. Existing entries retain their document_tax_id; omit an entry to remove it,
     * or omit its ID to add one. object.seller_tax_identity.anyOf[2] (Value): null. object.status
     * (Required): string. draft while the credit note is editable, issued once it is numbered and
     * frozen, voided once withdrawn. Value enum: "draft", "issued", "voided".
     * object.supported_actions (Required): Array of string. Lifecycle actions Flint accepts for
     * this resource now, based on stored state. Independent of the caller's permissions; each
     * action still requires its route's scope. Always [] when no action is available. [] enum:
     * "issue", "void". object.supported_actions[] (Value): string. Value enum: "issue", "void".
     * object.tax_breakdowns (Optional): Array of {@link CreditNoteTaxBreakdown}. Tax credited on
     * the corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
     * frozen tax rows match the corrections. object.tax_breakdowns[] (Value): {@link
     * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
     * line. object.tax_currency_conversions (Required): Array of {@link TaxCurrencyConversion}.
     * The credit note's VAT stated in the currency of the country that charges it, frozen at
     * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and rate_source
     * from snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
     * converted the same way. Always [] on drafts and when the invoice froze no conversion. The
     * credit note PDF prints the same figures. object.tax_currency_conversions[] (Value): {@link
     * TaxCurrencyConversion}. VAT on an issued document converted into the currency of the country
     * whose VAT is charged. object.total_money (Required): {@link MoneyValue}. The face value of
     * the credit note, the sum of its lines. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. object.updated_at (Required): string. When the credit note
     * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required):
     * integer. Current credit note version. Send this as expected_version when updating the draft.
     * Format: int64. minimum: 1. object.voided_at (Optional): string. When the credit note was
     * voided. Absent unless its status is voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous values of changed
     * top-level fields in data.object, at this delivery's API version. Nested changes include the
     * whole previous top-level value. A value is null when the field was absent before the change.
     * Omitted when Flint did not record the previous state, including synthetic test events.
     * previous_attributes.allocated_money (Optional): {@link MoneyValuePreviousAttributes} or
     * null. Credit applied to the invoice, net of reversed allocations.
     * previous_attributes.allocated_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.allocated_money.anyOf[2] (Value): null.
     * previous_attributes.available_money (Optional): {@link MoneyValuePreviousAttributes} or
     * null. Credit available to allocate or refund. Zero on draft and voided notes. On issued
     * notes, total_money equals allocated_money plus pending_refund_money plus refunded_money plus
     * available_money. previous_attributes.available_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.available_money.anyOf[2] (Value): null.
     * previous_attributes.buyer_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or
     * null. Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no buyer tax identity was captured on the source invoice. Customer
     * deletion preserves identities captured on issued invoices and credit notes.
     * previous_attributes.buyer_tax_identity.anyOf[1] (Value): {@link
     * TaxIdentityPreviousAttributes}. previous_attributes.buyer_tax_identity.anyOf[2] (Value):
     * null. previous_attributes.created_at (Optional): string or null. When the credit note was
     * created. previous_attributes.created_at.anyOf[1] (Value): string. When the credit note was
     * created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.credit_note_id
     * (Optional): string or null. Unique identifier of the credit note.
     * previous_attributes.credit_note_id.anyOf[1] (Value): string. Unique identifier of the credit
     * note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". previous_attributes.credit_note_id.anyOf[2]
     * (Value): null. previous_attributes.credit_note_number (Optional): string or null. Assigned
     * at issue and stable from then on. Absent while the credit note is a draft.
     * previous_attributes.credit_note_number.anyOf[1] (Value): string. Assigned at issue and
     * stable from then on. Absent while the credit note is a draft.
     * previous_attributes.credit_note_number.anyOf[2] (Value): null.
     * previous_attributes.external_reference_id (Optional): string or null. Caller-owned
     * identifier for this resource in an external system. `null` when unset.
     * previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier
     * for this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842". previous_attributes.external_reference_id.anyOf[2] (Value): null.
     * previous_attributes.invoice (Optional): {@link ExpandedInvoiceSummaryPreviousAttributes} or
     * null. Summary of the source invoice. Returned only with expand=invoice.
     * previous_attributes.invoice.anyOf[1] (Value): {@link
     * ExpandedInvoiceSummaryPreviousAttributes}. previous_attributes.invoice.anyOf[2] (Value):
     * null. previous_attributes.invoice_id (Optional): string or null. The invoice this credit
     * note corrects. previous_attributes.invoice_id.anyOf[1] (Value): string. The invoice this
     * credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     * previous_attributes.invoice_id.anyOf[2] (Value): null. previous_attributes.issued_at
     * (Optional): string or null. When the credit note was issued. Absent on a draft.
     * previous_attributes.issued_at.anyOf[1] (Value): string. When the credit note was issued.
     * Absent on a draft. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * previous_attributes.issued_at.anyOf[2] (Value): null.
     * previous_attributes.latest_refund_status (Optional): string or null. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed".
     * previous_attributes.latest_refund_status.anyOf[1] (Value): string. Status of the latest
     * refund requested through this credit note. Absent when the note has no requested refund.
     * Value enum: "pending", "succeeded", "partially_succeeded", "failed".
     * previous_attributes.latest_refund_status.anyOf[2] (Value): null.
     * previous_attributes.line_items (Optional): Array of {@link
     * CreditNoteLineItemPreviousAttributes} or null. Itemized corrections against frozen invoice
     * lines. Amount and quantity corrections share each source line's remaining value, discount,
     * and tax across issued credit notes that have not been voided. Drafts reserve no credit.
     * previous_attributes.line_items.anyOf[1] (Value): Array of {@link
     * CreditNoteLineItemPreviousAttributes}. Itemized corrections against frozen invoice lines.
     * Amount and quantity corrections share each source line's remaining value, discount, and tax
     * across issued credit notes that have not been voided. Drafts reserve no credit.
     * previous_attributes.line_items.anyOf[1][] (Value): {@link
     * CreditNoteLineItemPreviousAttributes}. previous_attributes.line_items.anyOf[2] (Value):
     * null. previous_attributes.memo (Optional): string or null. Free text shown on the credit
     * note, up to 4096 characters. `null` when unset. previous_attributes.memo.anyOf[1] (Value):
     * string. Free text shown on the credit note, up to 4096 characters. `null` when unset.
     * previous_attributes.memo.anyOf[2] (Value): null. previous_attributes.merchant_id (Optional):
     * string or null. The merchant that owns the credit note.
     * previous_attributes.merchant_id.anyOf[1] (Value): string. The merchant that owns the credit
     * note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". previous_attributes.merchant_id.anyOf[2]
     * (Value): null. previous_attributes.pending_refund_money (Optional): {@link
     * MoneyValuePreviousAttributes} or null. Credit reserved by linked refunds that have not
     * resolved yet. Released if a refund fails or is canceled.
     * previous_attributes.pending_refund_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. previous_attributes.pending_refund_money.anyOf[2] (Value):
     * null. previous_attributes.reason (Optional): string or null. Why the invoice is being
     * corrected. Shown on the credit note document. Value enum: "returned_goods",
     * "order_adjustment", "billing_error", "goodwill", "other".
     * previous_attributes.reason.anyOf[1] (Value): string. Why the invoice is being corrected.
     * Shown on the credit note document. Value enum: "returned_goods", "order_adjustment",
     * "billing_error", "goodwill", "other". previous_attributes.reason.anyOf[2] (Value): null.
     * previous_attributes.refunded_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * Credit consumed by linked refunds that succeeded.
     * previous_attributes.refunded_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.refunded_money.anyOf[2] (Value): null.
     * previous_attributes.seller_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or
     * null. Identity frozen on the source invoice at issue. Later profile edits do not change this
     * document. `null` when no seller tax identity was captured.
     * previous_attributes.seller_tax_identity.anyOf[1] (Value): {@link
     * TaxIdentityPreviousAttributes}. previous_attributes.seller_tax_identity.anyOf[2] (Value):
     * null. previous_attributes.status (Optional): string or null. draft while the credit note is
     * editable, issued once it is numbered and frozen, voided once withdrawn. Value enum: "draft",
     * "issued", "voided". previous_attributes.status.anyOf[1] (Value): string. draft while the
     * credit note is editable, issued once it is numbered and frozen, voided once withdrawn. Value
     * enum: "draft", "issued", "voided". previous_attributes.status.anyOf[2] (Value): null.
     * previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions
     * Flint accepts for this resource now, based on stored state. Independent of the caller's
     * permissions; each action still requires its route's scope. Always [] when no action is
     * available. [] enum: "issue", "void". previous_attributes.supported_actions.anyOf[1] (Value):
     * Array of string. Lifecycle actions Flint accepts for this resource now, based on stored
     * state. Independent of the caller's permissions; each action still requires its route's
     * scope. Always [] when no action is available. [] enum: "issue", "void".
     * previous_attributes.supported_actions.anyOf[1][] (Value): string. Value enum: "issue",
     * "void". previous_attributes.supported_actions.anyOf[2] (Value): null.
     * previous_attributes.tax_breakdowns (Optional): Array of {@link
     * CreditNoteTaxBreakdownPreviousAttributes} or null. Tax credited on the corrected lines,
     * apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match
     * the corrections. previous_attributes.tax_breakdowns.anyOf[1] (Value): Array of {@link
     * CreditNoteTaxBreakdownPreviousAttributes}. Tax credited on the corrected lines, apportioned
     * from the invoice's frozen tax breakdowns. Empty when no frozen tax rows match the
     * corrections. previous_attributes.tax_breakdowns.anyOf[1][] (Value): {@link
     * CreditNoteTaxBreakdownPreviousAttributes}. previous_attributes.tax_breakdowns.anyOf[2]
     * (Value): null. previous_attributes.tax_currency_conversions (Optional): Array of {@link
     * TaxCurrencyConversionPreviousAttributes} or null. The credit note's VAT stated in the
     * currency of the country that charges it, frozen at issue. Each entry reuses the invoice's
     * currency, exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions,
     * with this note's credited VAT and taxable amount converted the same way. Always [] on drafts
     * and when the invoice froze no conversion. The credit note PDF prints the same figures.
     * previous_attributes.tax_currency_conversions.anyOf[1] (Value): Array of {@link
     * TaxCurrencyConversionPreviousAttributes}. The credit note's VAT stated in the currency of
     * the country that charges it, frozen at issue. Each entry reuses the invoice's currency,
     * exchange_rate, rate_date, and rate_source from snapshot.tax_currency_conversions, with this
     * note's credited VAT and taxable amount converted the same way. Always [] on drafts and when
     * the invoice froze no conversion. The credit note PDF prints the same figures.
     * previous_attributes.tax_currency_conversions.anyOf[1][] (Value): {@link
     * TaxCurrencyConversionPreviousAttributes}.
     * previous_attributes.tax_currency_conversions.anyOf[2] (Value): null.
     * previous_attributes.total_money (Optional): {@link MoneyValuePreviousAttributes} or null.
     * The face value of the credit note, the sum of its lines.
     * previous_attributes.total_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * previous_attributes.total_money.anyOf[2] (Value): null. previous_attributes.updated_at
     * (Optional): string or null. When the credit note last changed.
     * previous_attributes.updated_at.anyOf[1] (Value): string. When the credit note last changed.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2]
     * (Value): null. previous_attributes.version (Optional): integer or null. Current credit note
     * version. Send this as expected_version when updating the draft.
     * previous_attributes.version.anyOf[1] (Value): integer. Current credit note version. Send
     * this as expected_version when updating the draft. Format: int64. minimum: 1.
     * previous_attributes.version.anyOf[2] (Value): null. previous_attributes.voided_at
     * (Optional): string or null. When the credit note was voided. Absent unless its status is
     * voided. previous_attributes.voided_at.anyOf[1] (Value): string. When the credit note was
     * voided. Absent unless its status is voided. Format: date-time. Example:
     * "2026-08-02T16:00:00Z". previous_attributes.voided_at.anyOf[2] (Value): null.
     */
    "data"?: {
        /**
         * The resource snapshot, without expansions. Webhooks omit no additional fields.
         * allocated_money (Required): {@link MoneyValue}. Credit applied to the invoice, net of
         * reversed allocations. Monetary amount represented as integer minor units plus an ISO
         * 4217 currency code. available_money (Required): {@link MoneyValue}. Credit available to
         * allocate or refund. Zero on draft and voided notes. On issued notes, total_money equals
         * allocated_money plus pending_refund_money plus refunded_money plus available_money.
         * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
         * buyer_tax_identity (Required): {@link TaxIdentity} or null. Identity frozen on the
         * source invoice at issue. Later profile edits do not change this document. `null` when no
         * buyer tax identity was captured on the source invoice. Customer deletion preserves
         * identities captured on issued invoices and credit notes. buyer_tax_identity.anyOf[1]
         * (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
         * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID
         * for an EU, GB, AU or NZ destination to its tax provider, which can apply a reverse
         * charge; other IDs do not change tax treatment. Tax IDs are an owned collection in
         * display order; replacing the array requires the parent's expected_version. Existing
         * entries retain their document_tax_id; omit an entry to remove it, or omit its ID to add
         * one. buyer_tax_identity.anyOf[2] (Value): null. created_at (Required): string. When the
         * credit note was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
         * credit_note_id (Required): string. Unique identifier of the credit note. Example:
         * "cn_01KEZF7C00N1TRRCVDNY8S471H". credit_note_number (Optional): string. Assigned at
         * issue and stable from then on. Absent while the credit note is a draft.
         * external_reference_id (Required): string or null. Caller-owned identifier for this
         * resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
         * Example: "warehouse-1842". invoice (Optional): {@link ExpandedInvoiceSummary}. Summary
         * of the source invoice. Returned only with expand=invoice. An invoice's summary fields,
         * including status, due date, and paid, outstanding, and refunded amounts, returned when
         * the invoice is expanded. invoice_id (Required): string. The invoice this credit note
         * corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". issued_at (Optional): string. When
         * the credit note was issued. Absent on a draft. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". latest_refund_status (Optional): string. Status of the latest
         * refund requested through this credit note. Absent when the note has no requested refund.
         * Value enum: "pending", "succeeded", "partially_succeeded", "failed". line_items
         * (Required): Array of {@link CreditNoteLineItem}. Itemized corrections against frozen
         * invoice lines. Amount and quantity corrections share each source line's remaining value,
         * discount, and tax across issued credit notes that have not been voided. Drafts reserve
         * no credit. line_items[] (Value): {@link CreditNoteLineItem}. One correction calculated
         * from the frozen invoice line's remaining billed value, discount, and tax. The source
         * line's inclusive or additive tax mode is preserved. Current catalog prices and tax
         * settings do not affect the correction. Stored issued values are never recalculated by a
         * read. memo (Required): string or null. Free text shown on the credit note, up to 4096
         * characters. `null` when unset. merchant_id (Required): string. The merchant that owns
         * the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". pending_refund_money
         * (Required): {@link MoneyValue}. Credit reserved by linked refunds that have not resolved
         * yet. Released if a refund fails or is canceled. Monetary amount represented as integer
         * minor units plus an ISO 4217 currency code. reason (Required): string. Why the invoice
         * is being corrected. Shown on the credit note document. Value enum: "returned_goods",
         * "order_adjustment", "billing_error", "goodwill", "other". refunded_money (Required):
         * {@link MoneyValue}. Credit consumed by linked refunds that succeeded. Monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. seller_tax_identity
         * (Required): {@link TaxIdentity} or null. Identity frozen on the source invoice at issue.
         * Later profile edits do not change this document. `null` when no seller tax identity was
         * captured. seller_tax_identity.anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided
         * legal identity displayed on invoices and credit notes. Flint does not verify IDs. On a
         * customer, automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax
         * provider, which can apply a reverse charge; other IDs do not change tax treatment. Tax
         * IDs are an owned collection in display order; replacing the array requires the parent's
         * expected_version. Existing entries retain their document_tax_id; omit an entry to remove
         * it, or omit its ID to add one. seller_tax_identity.anyOf[2] (Value): null. status
         * (Required): string. draft while the credit note is editable, issued once it is numbered
         * and frozen, voided once withdrawn. Value enum: "draft", "issued", "voided".
         * supported_actions (Required): Array of string. Lifecycle actions Flint accepts for this
         * resource now, based on stored state. Independent of the caller's permissions; each
         * action still requires its route's scope. Always [] when no action is available. [] enum:
         * "issue", "void". supported_actions[] (Value): string. Value enum: "issue", "void".
         * tax_breakdowns (Optional): Array of {@link CreditNoteTaxBreakdown}. Tax credited on the
         * corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
         * frozen tax rows match the corrections. tax_breakdowns[] (Value): {@link
         * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit note
         * line. tax_currency_conversions (Required): Array of {@link TaxCurrencyConversion}. The
         * credit note's VAT stated in the currency of the country that charges it, frozen at
         * issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
         * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT and
         * taxable amount converted the same way. Always [] on drafts and when the invoice froze no
         * conversion. The credit note PDF prints the same figures. tax_currency_conversions[]
         * (Value): {@link TaxCurrencyConversion}. VAT on an issued document converted into the
         * currency of the country whose VAT is charged. total_money (Required): {@link
         * MoneyValue}. The face value of the credit note, the sum of its lines. Monetary amount
         * represented as integer minor units plus an ISO 4217 currency code. updated_at
         * (Required): string. When the credit note last changed. Format: date-time. Example:
         * "2026-08-02T16:00:00Z". version (Required): integer. Current credit note version. Send
         * this as expected_version when updating the draft. Format: int64. minimum: 1. voided_at
         * (Optional): string. When the credit note was voided. Absent unless its status is voided.
         * Format: date-time. Example: "2026-08-02T16:00:00Z".
         */
        "object": {
            /**
             * Credit applied to the invoice, net of reversed allocations. Monetary amount
             * represented as integer minor units plus an ISO 4217 currency code.
             */
            "allocated_money": MoneyValue;
            /**
             * Credit available to allocate or refund. Zero on draft and voided notes. On issued
             * notes, total_money equals allocated_money plus pending_refund_money plus
             * refunded_money plus available_money. Monetary amount represented as integer minor
             * units plus an ISO 4217 currency code.
             */
            "available_money": MoneyValue;
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no buyer tax identity was captured on the source invoice.
             * Customer deletion preserves identities captured on issued invoices and credit notes.
             * anyOf[1] (Value): {@link TaxIdentity}. Merchant-provided legal identity displayed on
             * invoices and credit notes. Flint does not verify IDs. On a customer, automatic tax
             * sends the tax ID for an EU, GB, AU or NZ destination to its tax provider, which can
             * apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "buyer_tax_identity": ((TaxIdentity) | (null));
            /**
             * When the credit note was created. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "created_at": string;
            /** Unique identifier of the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". */
            "credit_note_id": string;
            /**
             * Assigned at issue and stable from then on. Absent while the credit note is a draft.
             */
            "credit_note_number"?: string;
            /**
             * Caller-owned identifier for this resource in an external system. `null` when unset.
             * minLength: 1. maxLength: 255. Example: "warehouse-1842".
             */
            "external_reference_id": string | null;
            /**
             * Summary of the source invoice. Returned only with expand=invoice. An invoice's
             * summary fields, including status, due date, and paid, outstanding, and refunded
             * amounts, returned when the invoice is expanded.
             */
            "invoice"?: ExpandedInvoiceSummary;
            /** The invoice this credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". */
            "invoice_id": string;
            /**
             * When the credit note was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "issued_at"?: string;
            /**
             * Status of the latest refund requested through this credit note. Absent when the note
             * has no requested refund. Value enum: "pending", "succeeded", "partially_succeeded",
             * "failed".
             */
            "latest_refund_status"?: "pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {});
            /**
             * Itemized corrections against frozen invoice lines. Amount and quantity corrections
             * share each source line's remaining value, discount, and tax across issued credit
             * notes that have not been voided. Drafts reserve no credit. [] (Value): {@link
             * CreditNoteLineItem}. One correction calculated from the frozen invoice line's
             * remaining billed value, discount, and tax. The source line's inclusive or additive
             * tax mode is preserved. Current catalog prices and tax settings do not affect the
             * correction. Stored issued values are never recalculated by a read.
             */
            "line_items": Array<CreditNoteLineItem>;
            /** Free text shown on the credit note, up to 4096 characters. `null` when unset. */
            "memo": string | null;
            /**
             * The merchant that owns the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
             */
            "merchant_id": string;
            /**
             * Credit reserved by linked refunds that have not resolved yet. Released if a refund
             * fails or is canceled. Monetary amount represented as integer minor units plus an ISO
             * 4217 currency code.
             */
            "pending_refund_money": MoneyValue;
            /**
             * Why the invoice is being corrected. Shown on the credit note document. Value enum:
             * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other".
             */
            "reason": "returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {});
            /**
             * Credit consumed by linked refunds that succeeded. Monetary amount represented as
             * integer minor units plus an ISO 4217 currency code.
             */
            "refunded_money": MoneyValue;
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no seller tax identity was captured. anyOf[1] (Value):
             * {@link TaxIdentity}. Merchant-provided legal identity displayed on invoices and
             * credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax
             * ID for an EU, GB, AU or NZ destination to its tax provider, which can apply a
             * reverse charge; other IDs do not change tax treatment. Tax IDs are an owned
             * collection in display order; replacing the array requires the parent's
             * expected_version. Existing entries retain their document_tax_id; omit an entry to
             * remove it, or omit its ID to add one. anyOf[2] (Value): null.
             */
            "seller_tax_identity": ((TaxIdentity) | (null));
            /**
             * draft while the credit note is editable, issued once it is numbered and frozen,
             * voided once withdrawn. Value enum: "draft", "issued", "voided".
             */
            "status": "draft" | "issued" | "voided" | (string & {});
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "issue", "void". [] (Value):
             * string. Value enum: "issue", "void".
             */
            "supported_actions": Array<"issue" | "void" | (string & {})>;
            /**
             * Tax credited on the corrected lines, apportioned from the invoice's frozen tax
             * breakdowns. Empty when no frozen tax rows match the corrections. [] (Value): {@link
             * CreditNoteTaxBreakdown}. The credited share of a frozen invoice tax row on a credit
             * note line.
             */
            "tax_breakdowns"?: Array<CreditNoteTaxBreakdown>;
            /**
             * The credit note's VAT stated in the currency of the country that charges it, frozen
             * at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
             * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT
             * and taxable amount converted the same way. Always [] on drafts and when the invoice
             * froze no conversion. The credit note PDF prints the same figures. [] (Value): {@link
             * TaxCurrencyConversion}. VAT on an issued document converted into the currency of the
             * country whose VAT is charged.
             */
            "tax_currency_conversions": Array<TaxCurrencyConversion>;
            /**
             * The face value of the credit note, the sum of its lines. Monetary amount represented
             * as integer minor units plus an ISO 4217 currency code.
             */
            "total_money": MoneyValue;
            /**
             * When the credit note last changed. Format: date-time. Example:
             * "2026-08-02T16:00:00Z".
             */
            "updated_at": string;
            /**
             * Current credit note version. Send this as expected_version when updating the draft.
             * Format: int64. minimum: 1.
             */
            "version": number;
            /**
             * When the credit note was voided. Absent unless its status is voided. Format:
             * date-time. Example: "2026-08-02T16:00:00Z".
             */
            "voided_at"?: string;
        };
        /**
         * Previous values of changed top-level fields in data.object, at this delivery's API
         * version. Nested changes include the whole previous top-level value. A value is null when
         * the field was absent before the change. Omitted when Flint did not record the previous
         * state, including synthetic test events. allocated_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Credit applied to the invoice, net of reversed
         * allocations. allocated_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * allocated_money.anyOf[2] (Value): null. available_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. Credit available to allocate or refund. Zero on
         * draft and voided notes. On issued notes, total_money equals allocated_money plus
         * pending_refund_money plus refunded_money plus available_money. available_money.anyOf[1]
         * (Value): {@link MoneyValuePreviousAttributes}. available_money.anyOf[2] (Value): null.
         * buyer_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or null. Identity
         * frozen on the source invoice at issue. Later profile edits do not change this document.
         * `null` when no buyer tax identity was captured on the source invoice. Customer deletion
         * preserves identities captured on issued invoices and credit notes.
         * buyer_tax_identity.anyOf[1] (Value): {@link TaxIdentityPreviousAttributes}.
         * buyer_tax_identity.anyOf[2] (Value): null. created_at (Optional): string or null. When
         * the credit note was created. created_at.anyOf[1] (Value): string. When the credit note
         * was created. Format: date-time. Example: "2026-08-02T16:00:00Z". created_at.anyOf[2]
         * (Value): null. credit_note_id (Optional): string or null. Unique identifier of the
         * credit note. credit_note_id.anyOf[1] (Value): string. Unique identifier of the credit
         * note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". credit_note_id.anyOf[2] (Value): null.
         * credit_note_number (Optional): string or null. Assigned at issue and stable from then
         * on. Absent while the credit note is a draft. credit_note_number.anyOf[1] (Value):
         * string. Assigned at issue and stable from then on. Absent while the credit note is a
         * draft. credit_note_number.anyOf[2] (Value): null. external_reference_id (Optional):
         * string or null. Caller-owned identifier for this resource in an external system. `null`
         * when unset. external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for
         * this resource in an external system. `null` when unset. minLength: 1. maxLength: 255.
         * Example: "warehouse-1842". external_reference_id.anyOf[2] (Value): null. invoice
         * (Optional): {@link ExpandedInvoiceSummaryPreviousAttributes} or null. Summary of the
         * source invoice. Returned only with expand=invoice. invoice.anyOf[1] (Value): {@link
         * ExpandedInvoiceSummaryPreviousAttributes}. invoice.anyOf[2] (Value): null. invoice_id
         * (Optional): string or null. The invoice this credit note corrects. invoice_id.anyOf[1]
         * (Value): string. The invoice this credit note corrects. Example:
         * "inv_01KEZF7C00A5GEBMWHEAJFSAR4". invoice_id.anyOf[2] (Value): null. issued_at
         * (Optional): string or null. When the credit note was issued. Absent on a draft.
         * issued_at.anyOf[1] (Value): string. When the credit note was issued. Absent on a draft.
         * Format: date-time. Example: "2026-08-02T16:00:00Z". issued_at.anyOf[2] (Value): null.
         * latest_refund_status (Optional): string or null. Status of the latest refund requested
         * through this credit note. Absent when the note has no requested refund. Value enum:
         * "pending", "succeeded", "partially_succeeded", "failed". latest_refund_status.anyOf[1]
         * (Value): string. Status of the latest refund requested through this credit note. Absent
         * when the note has no requested refund. Value enum: "pending", "succeeded",
         * "partially_succeeded", "failed". latest_refund_status.anyOf[2] (Value): null. line_items
         * (Optional): Array of {@link CreditNoteLineItemPreviousAttributes} or null. Itemized
         * corrections against frozen invoice lines. Amount and quantity corrections share each
         * source line's remaining value, discount, and tax across issued credit notes that have
         * not been voided. Drafts reserve no credit. line_items.anyOf[1] (Value): Array of {@link
         * CreditNoteLineItemPreviousAttributes}. Itemized corrections against frozen invoice
         * lines. Amount and quantity corrections share each source line's remaining value,
         * discount, and tax across issued credit notes that have not been voided. Drafts reserve
         * no credit. line_items.anyOf[1][] (Value): {@link CreditNoteLineItemPreviousAttributes}.
         * line_items.anyOf[2] (Value): null. memo (Optional): string or null. Free text shown on
         * the credit note, up to 4096 characters. `null` when unset. memo.anyOf[1] (Value):
         * string. Free text shown on the credit note, up to 4096 characters. `null` when unset.
         * memo.anyOf[2] (Value): null. merchant_id (Optional): string or null. The merchant that
         * owns the credit note. merchant_id.anyOf[1] (Value): string. The merchant that owns the
         * credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". merchant_id.anyOf[2] (Value):
         * null. pending_refund_money (Optional): {@link MoneyValuePreviousAttributes} or null.
         * Credit reserved by linked refunds that have not resolved yet. Released if a refund fails
         * or is canceled. pending_refund_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. pending_refund_money.anyOf[2] (Value): null. reason
         * (Optional): string or null. Why the invoice is being corrected. Shown on the credit note
         * document. Value enum: "returned_goods", "order_adjustment", "billing_error", "goodwill",
         * "other". reason.anyOf[1] (Value): string. Why the invoice is being corrected. Shown on
         * the credit note document. Value enum: "returned_goods", "order_adjustment",
         * "billing_error", "goodwill", "other". reason.anyOf[2] (Value): null. refunded_money
         * (Optional): {@link MoneyValuePreviousAttributes} or null. Credit consumed by linked
         * refunds that succeeded. refunded_money.anyOf[1] (Value): {@link
         * MoneyValuePreviousAttributes}. refunded_money.anyOf[2] (Value): null.
         * seller_tax_identity (Optional): {@link TaxIdentityPreviousAttributes} or null. Identity
         * frozen on the source invoice at issue. Later profile edits do not change this document.
         * `null` when no seller tax identity was captured. seller_tax_identity.anyOf[1] (Value):
         * {@link TaxIdentityPreviousAttributes}. seller_tax_identity.anyOf[2] (Value): null.
         * status (Optional): string or null. draft while the credit note is editable, issued once
         * it is numbered and frozen, voided once withdrawn. Value enum: "draft", "issued",
         * "voided". status.anyOf[1] (Value): string. draft while the credit note is editable,
         * issued once it is numbered and frozen, voided once withdrawn. Value enum: "draft",
         * "issued", "voided". status.anyOf[2] (Value): null. supported_actions (Optional): Array
         * of string or null. Lifecycle actions Flint accepts for this resource now, based on
         * stored state. Independent of the caller's permissions; each action still requires its
         * route's scope. Always [] when no action is available. [] enum: "issue", "void".
         * supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions Flint accepts for
         * this resource now, based on stored state. Independent of the caller's permissions; each
         * action still requires its route's scope. Always [] when no action is available. [] enum:
         * "issue", "void". supported_actions.anyOf[1][] (Value): string. Value enum: "issue",
         * "void". supported_actions.anyOf[2] (Value): null. tax_breakdowns (Optional): Array of
         * {@link CreditNoteTaxBreakdownPreviousAttributes} or null. Tax credited on the corrected
         * lines, apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax
         * rows match the corrections. tax_breakdowns.anyOf[1] (Value): Array of {@link
         * CreditNoteTaxBreakdownPreviousAttributes}. Tax credited on the corrected lines,
         * apportioned from the invoice's frozen tax breakdowns. Empty when no frozen tax rows
         * match the corrections. tax_breakdowns.anyOf[1][] (Value): {@link
         * CreditNoteTaxBreakdownPreviousAttributes}. tax_breakdowns.anyOf[2] (Value): null.
         * tax_currency_conversions (Optional): Array of {@link
         * TaxCurrencyConversionPreviousAttributes} or null. The credit note's VAT stated in the
         * currency of the country that charges it, frozen at issue. Each entry reuses the
         * invoice's currency, exchange_rate, rate_date, and rate_source from
         * snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
         * converted the same way. Always [] on drafts and when the invoice froze no conversion.
         * The credit note PDF prints the same figures. tax_currency_conversions.anyOf[1] (Value):
         * Array of {@link TaxCurrencyConversionPreviousAttributes}. The credit note's VAT stated
         * in the currency of the country that charges it, frozen at issue. Each entry reuses the
         * invoice's currency, exchange_rate, rate_date, and rate_source from
         * snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
         * converted the same way. Always [] on drafts and when the invoice froze no conversion.
         * The credit note PDF prints the same figures. tax_currency_conversions.anyOf[1][]
         * (Value): {@link TaxCurrencyConversionPreviousAttributes}.
         * tax_currency_conversions.anyOf[2] (Value): null. total_money (Optional): {@link
         * MoneyValuePreviousAttributes} or null. The face value of the credit note, the sum of its
         * lines. total_money.anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * total_money.anyOf[2] (Value): null. updated_at (Optional): string or null. When the
         * credit note last changed. updated_at.anyOf[1] (Value): string. When the credit note last
         * changed. Format: date-time. Example: "2026-08-02T16:00:00Z". updated_at.anyOf[2]
         * (Value): null. version (Optional): integer or null. Current credit note version. Send
         * this as expected_version when updating the draft. version.anyOf[1] (Value): integer.
         * Current credit note version. Send this as expected_version when updating the draft.
         * Format: int64. minimum: 1. version.anyOf[2] (Value): null. voided_at (Optional): string
         * or null. When the credit note was voided. Absent unless its status is voided.
         * voided_at.anyOf[1] (Value): string. When the credit note was voided. Absent unless its
         * status is voided. Format: date-time. Example: "2026-08-02T16:00:00Z". voided_at.anyOf[2]
         * (Value): null.
         */
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            /**
             * Credit applied to the invoice, net of reversed allocations. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "allocated_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Credit available to allocate or refund. Zero on draft and voided notes. On issued
             * notes, total_money equals allocated_money plus pending_refund_money plus
             * refunded_money plus available_money. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "available_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no buyer tax identity was captured on the source invoice.
             * Customer deletion preserves identities captured on issued invoices and credit notes.
             * anyOf[1] (Value): {@link TaxIdentityPreviousAttributes}. anyOf[2] (Value): null.
             */
            "buyer_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            /**
             * When the credit note was created. anyOf[1] (Value): string. When the credit note was
             * created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "created_at"?: ((string) | (null));
            /**
             * Unique identifier of the credit note. anyOf[1] (Value): string. Unique identifier of
             * the credit note. Example: "cn_01KEZF7C00N1TRRCVDNY8S471H". anyOf[2] (Value): null.
             */
            "credit_note_id"?: ((string) | (null));
            /**
             * Assigned at issue and stable from then on. Absent while the credit note is a draft.
             * anyOf[1] (Value): string. Assigned at issue and stable from then on. Absent while
             * the credit note is a draft. anyOf[2] (Value): null.
             */
            "credit_note_number"?: ((string) | (null));
            /**
             * Caller-owned identifier for this resource in an external system. `null` when unset.
             * anyOf[1] (Value): string. Caller-owned identifier for this resource in an external
             * system. `null` when unset. minLength: 1. maxLength: 255. Example: "warehouse-1842".
             * anyOf[2] (Value): null.
             */
            "external_reference_id"?: ((string) | (null));
            /**
             * Summary of the source invoice. Returned only with expand=invoice. anyOf[1] (Value):
             * {@link ExpandedInvoiceSummaryPreviousAttributes}. anyOf[2] (Value): null.
             */
            "invoice"?: ((ExpandedInvoiceSummaryPreviousAttributes) | (null));
            /**
             * The invoice this credit note corrects. anyOf[1] (Value): string. The invoice this
             * credit note corrects. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". anyOf[2] (Value):
             * null.
             */
            "invoice_id"?: ((string) | (null));
            /**
             * When the credit note was issued. Absent on a draft. anyOf[1] (Value): string. When
             * the credit note was issued. Absent on a draft. Format: date-time. Example:
             * "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "issued_at"?: ((string) | (null));
            /**
             * Status of the latest refund requested through this credit note. Absent when the note
             * has no requested refund. Value enum: "pending", "succeeded", "partially_succeeded",
             * "failed". anyOf[1] (Value): string. Status of the latest refund requested through
             * this credit note. Absent when the note has no requested refund. Value enum:
             * "pending", "succeeded", "partially_succeeded", "failed". anyOf[2] (Value): null.
             */
            "latest_refund_status"?: (("pending" | "succeeded" | "partially_succeeded" | "failed" | (string & {})) | (null));
            /**
             * Itemized corrections against frozen invoice lines. Amount and quantity corrections
             * share each source line's remaining value, discount, and tax across issued credit
             * notes that have not been voided. Drafts reserve no credit. anyOf[1] (Value): Array
             * of {@link CreditNoteLineItemPreviousAttributes}. Itemized corrections against frozen
             * invoice lines. Amount and quantity corrections share each source line's remaining
             * value, discount, and tax across issued credit notes that have not been voided.
             * Drafts reserve no credit. anyOf[1][] (Value): {@link
             * CreditNoteLineItemPreviousAttributes}. anyOf[2] (Value): null.
             */
            "line_items"?: ((Array<CreditNoteLineItemPreviousAttributes>) | (null));
            /**
             * Free text shown on the credit note, up to 4096 characters. `null` when unset.
             * anyOf[1] (Value): string. Free text shown on the credit note, up to 4096 characters.
             * `null` when unset. anyOf[2] (Value): null.
             */
            "memo"?: ((string) | (null));
            /**
             * The merchant that owns the credit note. anyOf[1] (Value): string. The merchant that
             * owns the credit note. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". anyOf[2] (Value):
             * null.
             */
            "merchant_id"?: ((string) | (null));
            /**
             * Credit reserved by linked refunds that have not resolved yet. Released if a refund
             * fails or is canceled. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
             * anyOf[2] (Value): null.
             */
            "pending_refund_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Why the invoice is being corrected. Shown on the credit note document. Value enum:
             * "returned_goods", "order_adjustment", "billing_error", "goodwill", "other". anyOf[1]
             * (Value): string. Why the invoice is being corrected. Shown on the credit note
             * document. Value enum: "returned_goods", "order_adjustment", "billing_error",
             * "goodwill", "other". anyOf[2] (Value): null.
             */
            "reason"?: (("returned_goods" | "order_adjustment" | "billing_error" | "goodwill" | "other" | (string & {}))
                | (null));
            /**
             * Credit consumed by linked refunds that succeeded. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "refunded_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * Identity frozen on the source invoice at issue. Later profile edits do not change
             * this document. `null` when no seller tax identity was captured. anyOf[1] (Value):
             * {@link TaxIdentityPreviousAttributes}. anyOf[2] (Value): null.
             */
            "seller_tax_identity"?: ((TaxIdentityPreviousAttributes) | (null));
            /**
             * draft while the credit note is editable, issued once it is numbered and frozen,
             * voided once withdrawn. Value enum: "draft", "issued", "voided". anyOf[1] (Value):
             * string. draft while the credit note is editable, issued once it is numbered and
             * frozen, voided once withdrawn. Value enum: "draft", "issued", "voided". anyOf[2]
             * (Value): null.
             */
            "status"?: (("draft" | "issued" | "voided" | (string & {})) | (null));
            /**
             * Lifecycle actions Flint accepts for this resource now, based on stored state.
             * Independent of the caller's permissions; each action still requires its route's
             * scope. Always [] when no action is available. [] enum: "issue", "void". anyOf[1]
             * (Value): Array of string. Lifecycle actions Flint accepts for this resource now,
             * based on stored state. Independent of the caller's permissions; each action still
             * requires its route's scope. Always [] when no action is available. [] enum: "issue",
             * "void". anyOf[1][] (Value): string. Value enum: "issue", "void". anyOf[2] (Value):
             * null.
             */
            "supported_actions"?: ((Array<"issue" | "void" | (string & {})>) | (null));
            /**
             * Tax credited on the corrected lines, apportioned from the invoice's frozen tax
             * breakdowns. Empty when no frozen tax rows match the corrections. anyOf[1] (Value):
             * Array of {@link CreditNoteTaxBreakdownPreviousAttributes}. Tax credited on the
             * corrected lines, apportioned from the invoice's frozen tax breakdowns. Empty when no
             * frozen tax rows match the corrections. anyOf[1][] (Value): {@link
             * CreditNoteTaxBreakdownPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax_breakdowns"?: ((Array<CreditNoteTaxBreakdownPreviousAttributes>) | (null));
            /**
             * The credit note's VAT stated in the currency of the country that charges it, frozen
             * at issue. Each entry reuses the invoice's currency, exchange_rate, rate_date, and
             * rate_source from snapshot.tax_currency_conversions, with this note's credited VAT
             * and taxable amount converted the same way. Always [] on drafts and when the invoice
             * froze no conversion. The credit note PDF prints the same figures. anyOf[1] (Value):
             * Array of {@link TaxCurrencyConversionPreviousAttributes}. The credit note's VAT
             * stated in the currency of the country that charges it, frozen at issue. Each entry
             * reuses the invoice's currency, exchange_rate, rate_date, and rate_source from
             * snapshot.tax_currency_conversions, with this note's credited VAT and taxable amount
             * converted the same way. Always [] on drafts and when the invoice froze no
             * conversion. The credit note PDF prints the same figures. anyOf[1][] (Value): {@link
             * TaxCurrencyConversionPreviousAttributes}. anyOf[2] (Value): null.
             */
            "tax_currency_conversions"?: ((Array<TaxCurrencyConversionPreviousAttributes>) | (null));
            /**
             * The face value of the credit note, the sum of its lines. anyOf[1] (Value): {@link
             * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
             */
            "total_money"?: ((MoneyValuePreviousAttributes) | (null));
            /**
             * When the credit note last changed. anyOf[1] (Value): string. When the credit note
             * last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value):
             * null.
             */
            "updated_at"?: ((string) | (null));
            /**
             * Current credit note version. Send this as expected_version when updating the draft.
             * anyOf[1] (Value): integer. Current credit note version. Send this as
             * expected_version when updating the draft. Format: int64. minimum: 1. anyOf[2]
             * (Value): null.
             */
            "version"?: ((number) | (null));
            /**
             * When the credit note was voided. Absent unless its status is voided. anyOf[1]
             * (Value): string. When the credit note was voided. Absent unless its status is
             * voided. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
             */
            "voided_at"?: ((string) | (null));
        });
    };
    /** Value enum: "merchant". */
    "event_source"?: "merchant" | (string & {});
    /** Value enum: "credit_note.issued". */
    "event_type"?: "credit_note.issued";
});
/**
 * One correction calculated from the frozen invoice line's remaining billed value, discount, and
 * tax. The source line's inclusive or additive tax mode is preserved. Current catalog prices and
 * tax settings do not affect the correction. Stored issued values are never recalculated by a
 * read.
 */
export type CreditNoteLineItem = {
    /**
     * The correction that produced this line, using the same shape accepted by draft writes.
     * Amount corrections return the requested billed value in amount_money, equal to total_money.
     * How much of an invoice line item a credit note line credits, by whole `quantity` or by
     * `amount`, chosen by `type`.
     */
    "correction": CreditNoteCorrectionRequest;
    /**
     * Unique identifier of the credit note line item. Example: "cnli_01KEZF7C006N101PGMWKNHFD1J".
     */
    "credit_note_line_item_id": string;
    /**
     * The credited share of the frozen line's remaining allocated merchandise discount, rounded
     * half up in currency minor units. Monetary amount represented as integer minor units plus an
     * ISO 4217 currency code.
     */
    "discount_money": MoneyValue;
    /** The invoice snapshot line this corrects. Example: "invli_01KEZF7C00H767MAT1DY7ZWSVW". */
    "invoice_line_item_id": string;
    /** Label of the credited invoice line. */
    "name": string;
    /**
     * Credited subtotal before the credited discount, in the source line's inclusive or additive
     * price units. Balances the total after tax and discount are rounded from the remaining pool;
     * it is not a rounded per-unit price. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "subtotal_money": MoneyValue;
    /**
     * The credited share of the frozen line's remaining tax, rounded half up in currency minor
     * units. Included tax is already part of total_money. Tax-exclusive consideration is
     * total_money minus tax_money. Monetary amount represented as integer minor units plus an ISO
     * 4217 currency code.
     */
    "tax_money": MoneyValue;
    /**
     * Billed value credited by this line. For inclusive tax, subtotal_money minus discount_money.
     * For additive tax, subtotal_money minus discount_money plus tax_money. A full remaining-value
     * correction consumes the exact remaining components. Monetary amount represented as integer
     * minor units plus an ISO 4217 currency code.
     */
    "total_money": MoneyValue;
};
export type CreditNoteLineItemPreviousAttributes = {
    /**
     * The correction that produced this line, using the same shape accepted by draft writes.
     * Amount corrections return the requested billed value in amount_money, equal to total_money.
     * anyOf[1] (Value): {@link CreditNoteCorrectionRequestPreviousAttributes}. anyOf[2] (Value):
     * null.
     */
    "correction"?: ((CreditNoteCorrectionRequestPreviousAttributes) | (null));
    /**
     * Unique identifier of the credit note line item. anyOf[1] (Value): string. Unique identifier
     * of the credit note line item. Example: "cnli_01KEZF7C006N101PGMWKNHFD1J". anyOf[2] (Value):
     * null.
     */
    "credit_note_line_item_id"?: ((string) | (null));
    /**
     * The credited share of the frozen line's remaining allocated merchandise discount, rounded
     * half up in currency minor units. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "discount_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The invoice snapshot line this corrects. anyOf[1] (Value): string. The invoice snapshot line
     * this corrects. Example: "invli_01KEZF7C00H767MAT1DY7ZWSVW". anyOf[2] (Value): null.
     */
    "invoice_line_item_id"?: ((string) | (null));
    /**
     * Label of the credited invoice line. anyOf[1] (Value): string. Label of the credited invoice
     * line. anyOf[2] (Value): null.
     */
    "name"?: ((string) | (null));
    /**
     * Credited subtotal before the credited discount, in the source line's inclusive or additive
     * price units. Balances the total after tax and discount are rounded from the remaining pool;
     * it is not a rounded per-unit price. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "subtotal_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The credited share of the frozen line's remaining tax, rounded half up in currency minor
     * units. Included tax is already part of total_money. Tax-exclusive consideration is
     * total_money minus tax_money. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "tax_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Billed value credited by this line. For inclusive tax, subtotal_money minus discount_money.
     * For additive tax, subtotal_money minus discount_money plus tax_money. A full remaining-value
     * correction consumes the exact remaining components. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "total_money"?: ((MoneyValuePreviousAttributes) | (null));
};
/**
 * A credit note line you supply when creating or updating a credit note: the invoice line item it
 * credits and how much, or an existing line to keep.
 */
export type CreditNoteLineItemRequest = {
    /**
     * How much of the invoice line to credit, by quantity or by amount. How much of an invoice
     * line item a credit note line credits, by whole `quantity` or by `amount`, chosen by `type`.
     */
    "correction": CreditNoteCorrectionRequest;
    /**
     * Existing credit note line item to retain. Omit to create a new line item. minLength: 1.
     * Example: "cnli_01KEZF7C006N101PGMWKNHFD1J".
     */
    "credit_note_line_item_id"?: string;
    /**
     * The invoice snapshot line to credit. minLength: 1. Example:
     * "invli_01KEZF7C00H767MAT1DY7ZWSVW".
     */
    "invoice_line_item_id": string;
};
/**
 * A credit note line you supply when creating or updating a credit note: the invoice line item it
 * credits and how much, or an existing line to keep.
 */
export type CreditNoteLineItemRequestInput = {
    /**
     * How much of the invoice line to credit, by quantity or by amount. How much of an invoice
     * line item a credit note line credits, by whole `quantity` or by `amount`, chosen by `type`.
     */
    "correction": CreditNoteCorrectionRequestModelInput;
    /**
     * Existing credit note line item to retain. Omit to create a new line item. minLength: 1.
     * Example: "cnli_01KEZF7C006N101PGMWKNHFD1J".
     */
    "credit_note_line_item_id"?: string;
    /**
     * The invoice snapshot line to credit. minLength: 1. Example:
     * "invli_01KEZF7C00H767MAT1DY7ZWSVW".
     */
    "invoice_line_item_id": string;
};
/** A page of `CreditNote` objects. */
export type CreditNoteListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * CreditNote}. A correction against an issued invoice. Credit notes reduce what is owed;
     * refunds return what was already collected.
     */
    "data": Array<CreditNote>;
    /**
     * Additional information about this response. Metadata returned with a response: the
     * `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings.
     */
    "meta"?: ResponseMeta;
    /**
     * Opaque token to send as `page_token` to retrieve the next page. Omitted when there is no
     * next page.
     */
    "next_page_token"?: string;
    /**
     * Identifier of this API request, used to correlate logs and support requests. maxLength: 128.
     * pattern: ^req_[0-9A-HJKMNP-TV-Z]{26}$. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
};
/**
 * Refund details you supply when issuing a credit note: the reason, an optional message, and an
 * optional amount.
 */
export type CreditNoteRefundRequest = {
    /**
     * Credit to refund. Omit to refund all available credit, which Flint resolves once when it
     * accepts the request. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "amount_money"?: MoneyValue;
    /**
     * Why the refund is being made. Omit to record no reason. Value enum: "duplicate",
     * "fraudulent", "requested_by_customer", "defective_product", "wrong_item_shipped",
     * "never_received", "not_as_described", "arrived_too_late", "customer_changed_mind",
     * "better_price_found", "accidental_order", "other", "out_of_stock".
     */
    "reason"?: "duplicate"
        | "fraudulent"
        | "requested_by_customer"
        | "defective_product"
        | "wrong_item_shipped"
        | "never_received"
        | "not_as_described"
        | "arrived_too_late"
        | "customer_changed_mind"
        | "better_price_found"
        | "accidental_order"
        | "other"
        | "out_of_stock"
        | (string & {});
    /**
     * Optional note explaining the refund, up to 1,024 characters. minLength: 1. maxLength: 1024.
     */
    "reason_message"?: string;
};
/**
 * Refund details you supply when issuing a credit note: the reason, an optional message, and an
 * optional amount.
 */
export type CreditNoteRefundRequestInput = {
    /**
     * Credit to refund. Omit to refund all available credit, which Flint resolves once when it
     * accepts the request. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code.
     */
    "amount_money"?: MoneyValueInput;
    /**
     * Why the refund is being made. Omit to record no reason. Value enum: "duplicate",
     * "fraudulent", "requested_by_customer", "defective_product", "wrong_item_shipped",
     * "never_received", "not_as_described", "arrived_too_late", "customer_changed_mind",
     * "better_price_found", "accidental_order", "other", "out_of_stock".
     */
    "reason"?: "duplicate"
        | "fraudulent"
        | "requested_by_customer"
        | "defective_product"
        | "wrong_item_shipped"
        | "never_received"
        | "not_as_described"
        | "arrived_too_late"
        | "customer_changed_mind"
        | "better_price_found"
        | "accidental_order"
        | "other"
        | "out_of_stock";
    /**
     * Optional note explaining the refund, up to 1,024 characters. minLength: 1. maxLength: 1024.
     */
    "reason_message"?: string;
};
/** A response containing `CreditNote` data. */
export type CreditNoteResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A correction against an
     * issued invoice. Credit notes reduce what is owed; refunds return what was already collected.
     */
    "data": CreditNote;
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
/** The credited share of a frozen invoice tax row on a credit note line. */
export type CreditNoteTaxBreakdown = ({
    /**
     * How the invoice calculated this tax, using a percentage rate or a fixed amount. Value enum:
     * "percentage", "flat_amount".
     */
    "calculation_type": "percentage" | "flat_amount" | (string & {});
    /**
     * The corrected line in this credit note's line_items. Example:
     * "cnli_01KEZF7C006N101PGMWKNHFD1J".
     */
    "credit_note_line_item_id": string;
    /**
     * The flat rate on the source invoice. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "flat_money"?: MoneyValue;
    /**
     * The source tax_breakdown_id in the invoice snapshot. Example:
     * "txb_01KEZF7C00SHMN8QWCA8PT1HSB".
     */
    "invoice_tax_breakdown_id": string;
    /**
     * The taxing authority that collected the tax on the invoice. A taxing jurisdiction with its
     * level, such as state or city, name, state, and country.
     */
    "jurisdiction": TaxJurisdiction;
    /**
     * The original tax rate in percentage points, with up to four decimal places. Present on
     * percentage rows. minimum: 0. maximum: 100. multipleOf: 0.0001.
     */
    "percent"?: number;
    /** Whether the invoice price already included the tax. Value enum: "additive", "inclusive". */
    "price_mode": "additive" | "inclusive" | (string & {});
    /**
     * The tax amount credited by this row in the invoice currency. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "tax_money": MoneyValue;
    /**
     * The kind of tax credited by this row. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none".
     */
    "tax_type": "sales_tax"
        | "use_tax"
        | "retail_delivery_fee"
        | "vat"
        | "gst"
        | "hst"
        | "pst"
        | "qst"
        | "none"
        | (string & {});
    /**
     * Why the source invoice charged tax at this rate or charged no tax. Value enum:
     * "standard_rated", "not_taxable", "customer_exempt", "tax_disabled", "location_required",
     * "calculation_incomplete", "reverse_charge", "not_collecting", "not_supported",
     * "not_subject_to_tax".
     */
    "taxability_reason": "standard_rated"
        | "not_taxable"
        | "customer_exempt"
        | "tax_disabled"
        | "location_required"
        | "calculation_incomplete"
        | "reverse_charge"
        | "not_collecting"
        | "not_supported"
        | "not_subject_to_tax"
        | (string & {});
    /**
     * The taxable amount credited by this row in the invoice currency. Monetary amount represented
     * as integer minor units plus an ISO 4217 currency code.
     */
    "taxable_money": MoneyValue;
})
    & ((Exclude<CreditNoteTaxBreakdownPercentage & object, readonly unknown[]>)
    | (Exclude<CreditNoteTaxBreakdownFlatAmount & object, readonly unknown[]>)
    | (Record<string, unknown>));
/** The credited share of a frozen invoice tax row on a credit note line. */
export type CreditNoteTaxBreakdownFlatAmount = ({
    /**
     * How the invoice calculated this tax, using a percentage rate or a fixed amount. Value enum:
     * "flat_amount".
     */
    "calculation_type": "flat_amount" | (string & {});
    /**
     * The corrected line in this credit note's line_items. Example:
     * "cnli_01KEZF7C006N101PGMWKNHFD1J".
     */
    "credit_note_line_item_id": string;
    /**
     * The flat rate on the source invoice. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "flat_money": MoneyValue;
    /**
     * The source tax_breakdown_id in the invoice snapshot. Example:
     * "txb_01KEZF7C00SHMN8QWCA8PT1HSB".
     */
    "invoice_tax_breakdown_id": string;
    /**
     * The taxing authority that collected the tax on the invoice. A taxing jurisdiction with its
     * level, such as state or city, name, state, and country.
     */
    "jurisdiction": TaxJurisdiction;
    /**
     * The original tax rate in percentage points, with up to four decimal places. Present on
     * percentage rows. minimum: 0. maximum: 100. multipleOf: 0.0001.
     */
    "percent"?: number;
    /** Whether the invoice price already included the tax. Value enum: "additive", "inclusive". */
    "price_mode": "additive" | "inclusive" | (string & {});
    /**
     * The tax amount credited by this row in the invoice currency. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "tax_money": MoneyValue;
    /**
     * The kind of tax credited by this row. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none".
     */
    "tax_type": "sales_tax"
        | "use_tax"
        | "retail_delivery_fee"
        | "vat"
        | "gst"
        | "hst"
        | "pst"
        | "qst"
        | "none"
        | (string & {});
    /**
     * Why the source invoice charged tax at this rate or charged no tax. Value enum:
     * "standard_rated", "not_taxable", "customer_exempt", "tax_disabled", "location_required",
     * "calculation_incomplete", "reverse_charge", "not_collecting", "not_supported",
     * "not_subject_to_tax".
     */
    "taxability_reason": "standard_rated"
        | "not_taxable"
        | "customer_exempt"
        | "tax_disabled"
        | "location_required"
        | "calculation_incomplete"
        | "reverse_charge"
        | "not_collecting"
        | "not_supported"
        | "not_subject_to_tax"
        | (string & {});
    /**
     * The taxable amount credited by this row in the invoice currency. Monetary amount represented
     * as integer minor units plus an ISO 4217 currency code.
     */
    "taxable_money": MoneyValue;
})
    & (({
    /**
     * How the invoice calculated this tax, using a percentage rate or a fixed amount. Value enum:
     * "flat_amount".
     */
    "calculation_type"?: "flat_amount" | (string & {});
    /**
     * The flat rate on the source invoice. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code.
     */
    "flat_money": MoneyValue;
}));
export type CreditNoteTaxBreakdownFlatAmountPreviousAttributes = ({
    /**
     * How the invoice calculated this tax, using a percentage rate or a fixed amount. Value enum:
     * "flat_amount". anyOf[1] (Value): string. How the invoice calculated this tax, using a
     * percentage rate or a fixed amount. Value enum: "flat_amount". anyOf[2] (Value): null.
     */
    "calculation_type"?: (("flat_amount" | (string & {})) | (null));
    /**
     * The corrected line in this credit note's line_items. anyOf[1] (Value): string. The corrected
     * line in this credit note's line_items. Example: "cnli_01KEZF7C006N101PGMWKNHFD1J". anyOf[2]
     * (Value): null.
     */
    "credit_note_line_item_id"?: ((string) | (null));
    /**
     * The flat rate on the source invoice. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "flat_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The source tax_breakdown_id in the invoice snapshot. anyOf[1] (Value): string. The source
     * tax_breakdown_id in the invoice snapshot. Example: "txb_01KEZF7C00SHMN8QWCA8PT1HSB".
     * anyOf[2] (Value): null.
     */
    "invoice_tax_breakdown_id"?: ((string) | (null));
    /**
     * The taxing authority that collected the tax on the invoice. anyOf[1] (Value): {@link
     * TaxJurisdictionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "jurisdiction"?: ((TaxJurisdictionPreviousAttributes) | (null));
    /**
     * The original tax rate in percentage points, with up to four decimal places. Present on
     * percentage rows. anyOf[1] (Value): number. The original tax rate in percentage points, with
     * up to four decimal places. Present on percentage rows. minimum: 0. maximum: 100. multipleOf:
     * 0.0001. anyOf[2] (Value): null.
     */
    "percent"?: ((number) | (null));
    /**
     * Whether the invoice price already included the tax. Value enum: "additive", "inclusive".
     * anyOf[1] (Value): string. Whether the invoice price already included the tax. Value enum:
     * "additive", "inclusive". anyOf[2] (Value): null.
     */
    "price_mode"?: (("additive" | "inclusive" | (string & {})) | (null));
    /**
     * The tax amount credited by this row in the invoice currency. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "tax_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The kind of tax credited by this row. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none". anyOf[1] (Value): string.
     * The kind of tax credited by this row. Value enum: "sales_tax", "use_tax",
     * "retail_delivery_fee", "vat", "gst", "hst", "pst", "qst", "none". anyOf[2] (Value): null.
     */
    "tax_type"?: (("sales_tax"
        | "use_tax"
        | "retail_delivery_fee"
        | "vat"
        | "gst"
        | "hst"
        | "pst"
        | "qst"
        | "none"
        | (string & {}))
        | (null));
    /**
     * Why the source invoice charged tax at this rate or charged no tax. Value enum:
     * "standard_rated", "not_taxable", "customer_exempt", "tax_disabled", "location_required",
     * "calculation_incomplete", "reverse_charge", "not_collecting", "not_supported",
     * "not_subject_to_tax". anyOf[1] (Value): string. Why the source invoice charged tax at this
     * rate or charged no tax. Value enum: "standard_rated", "not_taxable", "customer_exempt",
     * "tax_disabled", "location_required", "calculation_incomplete", "reverse_charge",
     * "not_collecting", "not_supported", "not_subject_to_tax". anyOf[2] (Value): null.
     */
    "taxability_reason"?: (("standard_rated"
        | "not_taxable"
        | "customer_exempt"
        | "tax_disabled"
        | "location_required"
        | "calculation_incomplete"
        | "reverse_charge"
        | "not_collecting"
        | "not_supported"
        | "not_subject_to_tax"
        | (string & {}))
        | (null));
    /**
     * The taxable amount credited by this row in the invoice currency. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "taxable_money"?: ((MoneyValuePreviousAttributes) | (null));
})
    & ({
    /**
     * How the invoice calculated this tax, using a percentage rate or a fixed amount. Value enum:
     * "flat_amount". anyOf[1] (Value): string. How the invoice calculated this tax, using a
     * percentage rate or a fixed amount. Value enum: "flat_amount". anyOf[2] (Value): null.
     */
    "calculation_type"?: (("flat_amount" | (string & {})) | (null));
});
