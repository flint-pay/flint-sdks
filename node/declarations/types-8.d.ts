import type { InputValue, ClientOptions as RuntimeClientOptions, CredentialProvider } from '../runtime.js';
import type {
    CreateCheckoutSessionRequestInput,
    CreateAPIKeyRequestFull,
    CreateAPIKeyRequestReadOnly,
    CreateAPIKeyRequestRestricted
} from './types-9.js';
import type { PlaceCheckoutSessionOnAccountRequestInput } from './types-60.js';
import type { UpdateCheckoutSessionRequestInput } from './types-81.js';
import type { CheckoutDefaultDeliveryMethods, CheckoutDefaultDeliveryMethodsRequestInput } from './types-6.js';
import type {
    CheckoutRecoveryEmailSettings,
    CheckoutSavedPaymentDetailsSettings,
    CheckoutRecoveryEmailSettingsRequestInput,
    CheckoutSavedPaymentDetailsSettingsRequestInput
} from './types-7.js';
import type { MoneyValue, MoneyValuePreviousAttributes, MoneyValueInput } from './types-48.js';
import type {
    SubscriptionEndAfterCycles,
    SubscriptionGiftRecipient,
    SubscriptionIntervalOption,
    SubscriptionEndAfterCyclesPreviousAttributes,
    SubscriptionGiftRecipientPreviousAttributes,
    SubscriptionIntervalOptionPreviousAttributes,
    SubscriptionGiftRecipientRequest,
    SubscriptionGiftRecipientRequestInput
} from './types-76.js';
import type { SubscriptionPlanChangeLineItemRequest, SubscriptionPlanChangeLineItemRequestInput } from './types-77.js';
import type { AuthMode } from './types-1.js';
import type { Credentials } from './types-16.js';
import type { ResponseMeta } from './types-68.js';
import type { Invoice } from './types-37.js';
import type { InvoicePaymentAttempt } from './types-38.js';
import type { GetReturnResponse, GetReturnResolutionResponse } from './types-30.js';
import type { PaymentSourceCredential, PaymentSourceCredentialInput } from './types-59.js';
import type { PaymentIntentWithAction } from './types-56.js';
import type { AddressRequest, AddressRequestInput } from './types-0.js';
import type { SellerTaxAttestationRequest, SellerTaxAttestationRequestInput } from './types-73.js';
import type { InventoryProvenanceRequest, InventoryProvenanceRequestInput } from './types-35.js';
export type CheckoutSessionsCreateParams = (CreateCheckoutSessionRequestInput)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type CheckoutSessionsGetCustomerVerificationParams = {};
export type CheckoutSessionsGetParams = {
    /**
     * Include related objects in the response. Supported expansions: customer, invoice, order,
     * payment_intents, payment_link. Expansion requires checkouts.checkout_sessions.read plus the
     * read scope for each expanded resource. Limits: at most 10 unique expand paths per request.
     * To-many expansions are capped at 20 related objects per path. Checkout session credentials
     * cannot use expand on this route. [] enum: "customer", "invoice", "order", "payment_intents",
     * "payment_link". Value enum: "customer", "invoice", "order", "payment_intents",
     * "payment_link". anyOf[1] (Value): Array of string. [] enum: "customer", "invoice", "order",
     * "payment_intents", "payment_link". anyOf[1][] (Value): string. Value enum: "customer",
     * "invoice", "order", "payment_intents", "payment_link". anyOf[2] (Value): string. Value enum:
     * "customer", "invoice", "order", "payment_intents", "payment_link".
     */
    "expand"?: InputValue<("customer" | "invoice" | "order" | "payment_intents" | "payment_link")
        | readonly ("customer" | "invoice" | "order" | "payment_intents" | "payment_link")[]>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type CheckoutSessionsListCustomerVerificationsParams = {
    /**
     * Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: 1. maximum:
     * 100. Default: 20.
     */
    "page_size"?: InputValue<number>;
    /**
     * Opaque, signed next_page_token from the previous response, bound to the list and caller.
     * Omit on the first request. You may change `page_size` between pages. Reuse it with the same
     * endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered,
     * invalid, expired, or mismatched token returns a validation error.
     */
    "page_token"?: InputValue<string>;
};
export type CheckoutSessionsListParams = {
    /**
     * Maximum number of results to return, from 1 to 100. Defaults to 20. minimum: 1. maximum:
     * 100. Default: 20.
     */
    "page_size"?: InputValue<number>;
    /**
     * Opaque, signed next_page_token from the previous response, bound to the list and caller.
     * Omit on the first request. You may change `page_size` between pages. Reuse it with the same
     * endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered,
     * invalid, expired, or mismatched token returns a validation error.
     */
    "page_token"?: InputValue<string>;
    /**
     * Filter by the status each session has when read. A session past expires_at lists as expired
     * even before its stored status is updated, unless payment work keeps it open, in which case
     * it lists as open. A page can hold fewer sessions than page_size. Values are trimmed and
     * deduplicated in first-seen order; empty or unknown entries are rejected. Values within this
     * filter are ORed; separate filters are ANDed. [] enum: "open", "paid", "partially_paid",
     * "expired", "closed", "invalidated", "placed". Value enum: "open", "paid", "partially_paid",
     * "expired", "closed", "invalidated", "placed". anyOf[1] (Value): Array of string. minItems:
     * 1. [] enum: "open", "paid", "partially_paid", "expired", "closed", "invalidated", "placed".
     * anyOf[1][] (Value): string. Value enum: "open", "paid", "partially_paid", "expired",
     * "closed", "invalidated", "placed". anyOf[2] (Value): string. Value enum: "open", "paid",
     * "partially_paid", "expired", "closed", "invalidated", "placed".
     */
    "status"?: InputValue<("open" | "paid" | "partially_paid" | "expired" | "closed" | "invalidated" | "placed")
        | readonly ("open" | "paid" | "partially_paid" | "expired" | "closed" | "invalidated" | "placed")[]>;
    /**
     * Filter by Flint order ID. pattern: ^ord_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "ord_01KEZF7C0054GQKJ142A8X367A".
     */
    "order_id"?: InputValue<string>;
    /**
     * Filter by Flint shop ID. pattern: ^shop_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     */
    "shop_id"?: InputValue<string>;
    /**
     * Filter by Flint payment link ID. pattern: ^pl_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     */
    "payment_link_id"?: InputValue<string>;
    /**
     * Filter by Flint customer ID. pattern: ^cus_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: InputValue<string>;
    /**
     * Exact match on the Flint subscription plan ID. minLength: 1. pattern:
     * ^plan_[0-9A-HJKMNP-TV-Z]{26}$. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id"?: InputValue<string>;
    /**
     * Exact match on the Flint invoice ID. minLength: 1. pattern: ^inv_[0-9A-HJKMNP-TV-Z]{26}$.
     * Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     */
    "invoice_id"?: InputValue<string>;
    /**
     * Filter by checkout surface. Sessions created before surfaces existed are hosted. Values are
     * trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values
     * within this filter are ORed; separate filters are ANDed. [] enum: "hosted", "headless".
     * Value enum: "hosted", "headless". anyOf[1] (Value): Array of string. minItems: 1. [] enum:
     * "hosted", "headless". anyOf[1][] (Value): string. Value enum: "hosted", "headless". anyOf[2]
     * (Value): string. Value enum: "hosted", "headless".
     */
    "surface"?: InputValue<("hosted" | "headless") | readonly ("hosted" | "headless")[]>;
    /**
     * Filter by checkout session type. Values are trimmed and deduplicated in first-seen order;
     * empty or unknown entries are rejected. Values within this filter are ORed; separate filters
     * are ANDed. [] enum: "order", "quick_pay", "subscription_plan", "invoice", "payment_link",
     * "shop". Value enum: "order", "quick_pay", "subscription_plan", "invoice", "payment_link",
     * "shop". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "order", "quick_pay",
     * "subscription_plan", "invoice", "payment_link", "shop". anyOf[1][] (Value): string. Value
     * enum: "order", "quick_pay", "subscription_plan", "invoice", "payment_link", "shop". anyOf[2]
     * (Value): string. Value enum: "order", "quick_pay", "subscription_plan", "invoice",
     * "payment_link", "shop".
     */
    "type"?: InputValue<("order" | "quick_pay" | "subscription_plan" | "invoice" | "payment_link" | "shop")
        | readonly ("order" | "quick_pay" | "subscription_plan" | "invoice" | "payment_link" | "shop")[]>;
    /**
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /**
     * Search across checkout session ID, external reference ID, metadata, and payment notes. Text
     * fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards.
     * IDs match from the start and need the type prefix, such as cs_01.
     */
    "query"?: InputValue<string>;
    /**
     * Field to sort by. Defaults to created_at; ties are broken by checkout_session_id. Default:
     * "created_at". Value enum: "created_at", "updated_at".
     */
    "sort_by"?: InputValue<"created_at" | "updated_at">;
    /** Sort direction. Defaults to desc. Default: "desc". Value enum: "asc", "desc". */
    "sort_direction"?: InputValue<"asc" | "desc">;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /** Inclusive lower bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on updated_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "updated_before"?: InputValue<string | globalThis.Date>;
    /** Inclusive lower bound on expires_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "expires_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on expires_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "expires_before"?: InputValue<string | globalThis.Date>;
    /**
     * Include related objects in the response. Supported expansions: customer, invoice, order,
     * payment_link. Include the requested related resources using scoped batch reads for this
     * page. Each relationship requires its existing target read scopes. Expansion changes the
     * representation without changing pagination tokens. Limits: at most 10 unique expand paths
     * per request. [] enum: "customer", "invoice", "order", "payment_link". Value enum:
     * "customer", "invoice", "order", "payment_link". anyOf[1] (Value): Array of string. [] enum:
     * "customer", "invoice", "order", "payment_link". anyOf[1][] (Value): string. Value enum:
     * "customer", "invoice", "order", "payment_link". anyOf[2] (Value): string. Value enum:
     * "customer", "invoice", "order", "payment_link".
     */
    "expand"?: InputValue<("customer" | "invoice" | "order" | "payment_link")
        | readonly ("customer" | "invoice" | "order" | "payment_link")[]>;
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type CheckoutSessionsPlaceOnAccountParams = (InputValue<PlaceCheckoutSessionOnAccountRequestInput>
    | {
    "expected_outstanding_money"?: never;
    "expected_version"?: never;
    "po_number"?: never;
})
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
export type CheckoutSessionsUpdateParams = (InputValue<UpdateCheckoutSessionRequestInput>)
    & {
    /**
     * Merchant this request acts for. Required with an app-level partner app token; optional with
     * a merchant-bound one, which it must match. Other credentials may send it only with their own
     * merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Merchant-Id"?: InputValue<string>;
    /**
     * Mode of the request context, live or test. Optional; it must match the credential's mode.
     * Value enum: "test", "live".
     */
    "Flint-Mode"?: InputValue<"test" | "live">;
    /**
     * Sandbox of the request context in test mode. Optional; with a partner app token it must name
     * the sandbox the merchant granted the app, and a live token can't send it. Send it in test
     * mode so a grant moved to another sandbox can't silently change where you write. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "Flint-Sandbox-Id"?: InputValue<string>;
};
/**
 * Merchant defaults for checkout: delivery methods, expiration, payment options, required contact
 * fields, promotion codes, recovery email, and saved payment details.
 */
export type CheckoutSettings = {
    /**
     * Replaced as a whole: send every field you want to keep. Default delivery methods for
     * checkout sessions, payment links, shops, and subscription plans and offers without their own
     * list. Each new checkout pins its assigned methods. Merchant scope only. Replaced as a whole:
     * send every field you want to keep. Omit the object on PATCH to leave it unchanged.
     */
    "default_delivery_methods": CheckoutDefaultDeliveryMethods;
    /**
     * Default lifetime in seconds for generic checkout sessions. Defaults to 86400. Invoice
     * checkout sessions instead use the fixed deadline of the active invoice public-link
     * generation. Format: int64. minimum: 60. maximum: 86400.
     */
    "default_expires_in_seconds"?: number;
    /**
     * Payment options checkout offers by default. Effective settings fill in card, apple_pay, and
     * google_pay when unset; an explicit empty list stays empty. Adding ach_debit in merchant
     * settings requests ACH Direct Debit for your payment account; Flint refuses it before the
     * account is set up, for a payment account outside the US, and in location or device settings.
     * Each option shows only when it is available for the payment account and order. [] enum:
     * "card", "apple_pay", "google_pay", "affirm", "ach_debit". [] (Value): string. minLength: 1.
     * Value enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit".
     */
    "enabled_payment_options"?: Array<"card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | (string & {})>;
    /**
     * Merchant default for whether a checkout session's buyer can apply promotion codes, hosted or
     * headless; when unset, hosted checkout offers code entry only while an active code promotion
     * exists in this environment. Read can_apply_promotion_code on the session. Object-level
     * promotion_config.codes_enabled can override it for a session or payment link.
     */
    "promotion_codes_enabled"?: boolean;
    /**
     * Patch object: fields you send are applied, fields you omit are unchanged. Checkout reminder
     * email: one email to a buyer who entered an email address in hosted checkout and left without
     * paying. Merchant scope only. Effective settings default it to off with a 3600 second delay.
     * Checkout reminder email settings. On update, an omitted field keeps its value.
     */
    "recovery_email"?: CheckoutRecoveryEmailSettings;
    /**
     * Whether hosted checkout requires the buyer's billing address before payment. Defaults to
     * false; a payment option can still require billing details. A checkout session or payment
     * link can override it with `buyer_fields`.
     */
    "require_billing_address"?: boolean;
    /**
     * Whether hosted checkout requires the buyer's email address before payment. Defaults to true
     * for checkout sessions, payment links, and shops. Set `buyer_fields.require_email` on a
     * session, link, or shop to override this setting. Subscription plan and event checkout always
     * require email.
     */
    "require_email"?: boolean;
    /**
     * Whether hosted checkout requires the buyer's phone number before payment. Defaults to false.
     * A checkout session or payment link can override it with `buyer_fields`.
     */
    "require_phone"?: boolean;
    /**
     * Patch object: fields you send are applied, fields you omit are unchanged. Whether hosted
     * checkout offers buyers the option to save the card they type for faster checkout at this
     * merchant. Merchant scope only. Effective settings default it to on. Saved payment details
     * settings for hosted checkout. On update, an omitted field keeps its value.
     */
    "saved_payment_details"?: CheckoutSavedPaymentDetailsSettings;
};
/** Changes to merchant checkout defaults. Fields you omit keep their saved value. */
export type CheckoutSettingsRequest = {
    /**
     * Replaced as a whole: send every field you want to keep. Default delivery methods for
     * checkout sessions, payment links, shops, and subscription plans and offers without their own
     * list. Each new checkout pins its assigned methods. Merchant scope only. Replaced as a whole:
     * send every field you want to keep. Omit the object on PATCH to leave it unchanged.
     */
    "default_delivery_methods"?: CheckoutDefaultDeliveryMethods;
    /**
     * Default lifetime in seconds for generic checkout sessions. Defaults to 86400. Invoice
     * checkout sessions instead use the fixed deadline of the active invoice public-link
     * generation. Format: int64. minimum: 60. maximum: 86400.
     */
    "default_expires_in_seconds"?: number;
    /**
     * Payment options checkout offers by default. Effective settings fill in card, apple_pay, and
     * google_pay when unset; an explicit empty list stays empty. Adding ach_debit in merchant
     * settings requests ACH Direct Debit for your payment account; Flint refuses it before the
     * account is set up, for a payment account outside the US, and in location or device settings.
     * Each option shows only when it is available for the payment account and order. [] enum:
     * "card", "apple_pay", "google_pay", "affirm", "ach_debit". [] (Value): string. minLength: 1.
     * Value enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit".
     */
    "enabled_payment_options"?: Array<"card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit" | (string & {})>;
    /**
     * Merchant default for whether a checkout session's buyer can apply promotion codes, hosted or
     * headless; when unset, hosted checkout offers code entry only while an active code promotion
     * exists in this environment. Read can_apply_promotion_code on the session. Object-level
     * promotion_config.codes_enabled can override it for a session or payment link.
     */
    "promotion_codes_enabled"?: boolean;
    /**
     * Patch object: fields you send are applied, fields you omit are unchanged. Checkout reminder
     * email: one email to a buyer who entered an email address in hosted checkout and left without
     * paying. Merchant scope only. Effective settings default it to off with a 3600 second delay.
     * Checkout reminder email settings. On update, an omitted field keeps its value.
     */
    "recovery_email"?: CheckoutRecoveryEmailSettings;
    /**
     * Whether hosted checkout requires the buyer's billing address before payment. Defaults to
     * false; a payment option can still require billing details. A checkout session or payment
     * link can override it with `buyer_fields`.
     */
    "require_billing_address"?: boolean;
    /**
     * Whether hosted checkout requires the buyer's email address before payment. Defaults to true
     * for checkout sessions, payment links, and shops. Set `buyer_fields.require_email` on a
     * session, link, or shop to override this setting. Subscription plan and event checkout always
     * require email.
     */
    "require_email"?: boolean;
    /**
     * Whether hosted checkout requires the buyer's phone number before payment. Defaults to false.
     * A checkout session or payment link can override it with `buyer_fields`.
     */
    "require_phone"?: boolean;
    /**
     * Patch object: fields you send are applied, fields you omit are unchanged. Whether hosted
     * checkout offers buyers the option to save the card they type for faster checkout at this
     * merchant. Merchant scope only. Effective settings default it to on. Saved payment details
     * settings for hosted checkout. On update, an omitted field keeps its value.
     */
    "saved_payment_details"?: CheckoutSavedPaymentDetailsSettings;
};
/** Changes to merchant checkout defaults. Fields you omit keep their saved value. */
export type CheckoutSettingsRequestInput = {
    /**
     * Replaced as a whole: send every field you want to keep. Default delivery methods for
     * checkout sessions, payment links, shops, and subscription plans and offers without their own
     * list. Each new checkout pins its assigned methods. Merchant scope only. Replaced as a whole:
     * send every field you want to keep. Omit the object on PATCH to leave it unchanged.
     */
    "default_delivery_methods"?: CheckoutDefaultDeliveryMethodsRequestInput;
    /**
     * Default lifetime in seconds for generic checkout sessions. Defaults to 86400. Invoice
     * checkout sessions instead use the fixed deadline of the active invoice public-link
     * generation. Format: int64. minimum: 60. maximum: 86400.
     */
    "default_expires_in_seconds"?: number;
    /**
     * Payment options checkout offers by default. Effective settings fill in card, apple_pay, and
     * google_pay when unset; an explicit empty list stays empty. Adding ach_debit in merchant
     * settings requests ACH Direct Debit for your payment account; Flint refuses it before the
     * account is set up, for a payment account outside the US, and in location or device settings.
     * Each option shows only when it is available for the payment account and order. [] enum:
     * "card", "apple_pay", "google_pay", "affirm", "ach_debit". [] (Value): string. minLength: 1.
     * Value enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit".
     */
    "enabled_payment_options"?: Array<"card" | "apple_pay" | "google_pay" | "affirm" | "ach_debit">;
    /**
     * Merchant default for whether a checkout session's buyer can apply promotion codes, hosted or
     * headless; when unset, hosted checkout offers code entry only while an active code promotion
     * exists in this environment. Read can_apply_promotion_code on the session. Object-level
     * promotion_config.codes_enabled can override it for a session or payment link.
     */
    "promotion_codes_enabled"?: boolean;
    /**
     * Patch object: fields you send are applied, fields you omit are unchanged. Checkout reminder
     * email: one email to a buyer who entered an email address in hosted checkout and left without
     * paying. Merchant scope only. Effective settings default it to off with a 3600 second delay.
     * Checkout reminder email settings. On update, an omitted field keeps its value.
     */
    "recovery_email"?: CheckoutRecoveryEmailSettingsRequestInput;
    /**
     * Whether hosted checkout requires the buyer's billing address before payment. Defaults to
     * false; a payment option can still require billing details. A checkout session or payment
     * link can override it with `buyer_fields`.
     */
    "require_billing_address"?: boolean;
    /**
     * Whether hosted checkout requires the buyer's email address before payment. Defaults to true
     * for checkout sessions, payment links, and shops. Set `buyer_fields.require_email` on a
     * session, link, or shop to override this setting. Subscription plan and event checkout always
     * require email.
     */
    "require_email"?: boolean;
    /**
     * Whether hosted checkout requires the buyer's phone number before payment. Defaults to false.
     * A checkout session or payment link can override it with `buyer_fields`.
     */
    "require_phone"?: boolean;
    /**
     * Patch object: fields you send are applied, fields you omit are unchanged. Whether hosted
     * checkout offers buyers the option to save the card they type for faster checkout at this
     * merchant. Merchant scope only. Effective settings default it to on. Saved payment details
     * settings for hosted checkout. On update, an omitted field keeps its value.
     */
    "saved_payment_details"?: CheckoutSavedPaymentDetailsSettingsRequestInput;
};
/** One consecutive price window in a checkout subscription's paid billing periods. */
export type CheckoutSubscriptionPricePhase = {
    /**
     * Number of paid billing periods at this price. Null when the price continues until
     * cancellation. Format: int32. minimum: 1.
     */
    "billing_period_count": number | null;
    /**
     * Recurring merchandise charge per billing period after discounts, before tax and shipping.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "recurring_total_money": MoneyValue;
    /**
     * Fixed start of this phase, when known. Null when the buyer has not paid and the billing
     * start depends on when they pay. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "starts_at": string | null;
};
export type CheckoutSubscriptionPricePhasePreviousAttributes = {
    /**
     * Number of paid billing periods at this price. Null when the price continues until
     * cancellation. anyOf[1] (Value): integer. Number of paid billing periods at this price. Null
     * when the price continues until cancellation. Format: int32. minimum: 1. anyOf[2] (Value):
     * null.
     */
    "billing_period_count"?: ((number) | (null));
    /**
     * Recurring merchandise charge per billing period after discounts, before tax and shipping.
     * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "recurring_total_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Fixed start of this phase, when known. Null when the buyer has not paid and the billing
     * start depends on when they pay. anyOf[1] (Value): string. Fixed start of this phase, when
     * known. Null when the buyer has not paid and the billing start depends on when they pay.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "starts_at"?: ((string) | (null));
};
/**
 * Recurring shipping charged on a checkout's subscription: the delivery method name, whether the
 * price is fixed or quoted, and the amount.
 */
export type CheckoutSubscriptionRecurringShipping = {
    /** Name of the delivery method the buyer chose, as the buyer sees it. */
    "delivery_method_name": string;
    /**
     * Whether the delivery method charges a flat price or a price worked out for each delivery.
     * Value enum: "fixed", "quoted".
     */
    "price_type": "fixed" | "quoted" | (string & {});
    /**
     * Shipping charge for one delivery with this delivery method. For a `quoted` method it is the
     * amount worked out now, and later deliveries can charge a different amount. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "shipping_money"?: MoneyValue;
};
export type CheckoutSubscriptionRecurringShippingPreviousAttributes = {
    /**
     * Name of the delivery method the buyer chose, as the buyer sees it. anyOf[1] (Value): string.
     * Name of the delivery method the buyer chose, as the buyer sees it. anyOf[2] (Value): null.
     */
    "delivery_method_name"?: ((string) | (null));
    /**
     * Whether the delivery method charges a flat price or a price worked out for each delivery.
     * Value enum: "fixed", "quoted". anyOf[1] (Value): string. Whether the delivery method charges
     * a flat price or a price worked out for each delivery. Value enum: "fixed", "quoted".
     * anyOf[2] (Value): null.
     */
    "price_type"?: (("fixed" | "quoted" | (string & {})) | (null));
    /**
     * Shipping charge for one delivery with this delivery method. For a `quoted` method it is the
     * amount worked out now, and later deliveries can charge a different amount. anyOf[1] (Value):
     * {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "shipping_money"?: ((MoneyValuePreviousAttributes) | (null));
};
/**
 * Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order was
 * created, so later plan changes do not alter them.
 */
export type CheckoutSubscriptionTerms = {
    /**
     * Unit of the billing period this checkout currently charges on. It starts as the interval
     * chosen when the checkout session was created, or the plan's default when none was chosen,
     * and changes when the buyer picks another option. Read with `billing_interval_count`. Value
     * enum: "daily", "weekly", "monthly", "yearly".
     */
    "billing_interval": "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /** Number of billing intervals between recurring charges. Format: int32. */
    "billing_interval_count": number;
    /**
     * Billing intervals the buyer can choose from, frozen from the plan when the session was
     * created. minItems: 1. [] (Value): {@link SubscriptionIntervalOption}. A billing interval,
     * such as every 2 months, that a plan, offer, or subscription lets buyers choose. Prices of
     * lines that ship are per delivery, and each option charges for all deliveries in its period.
     * Without a delivery cadence there is one delivery per period, so every option bills the same
     * line prices once per period. With a delivery cadence, a longer period bills more deliveries
     * of the lines that ship; other lines bill once per period. For a different price per interval
     * with no delivery cadence, create separate plans.
     */
    "billing_interval_options": Array<SubscriptionIntervalOption>;
    /**
     * The term agreed with the buyer, in months, when configured. Flint records it on the
     * subscription and does not stop the buyer from canceling earlier. Format: int32.
     */
    "contract_term_months"?: number;
    /**
     * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
     * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
     * maximum: 24.
     */
    "deliveries_per_period": number;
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
     * Whether any line in the subscription plan's frozen checkout terms requires delivery.
     * Available before delivery selection. One-time order lines do not affect this value.
     */
    "delivery_required": boolean;
    /**
     * The fee agreed for canceling before the recorded term ends, when configured. Flint records
     * it on the subscription but never charges it. Monetary amount represented as integer minor
     * units plus an ISO 4217 currency code.
     */
    "early_termination_fee_money"?: MoneyValue;
    /**
     * The automatic end condition frozen with the order. Omitted for subscriptions with no
     * automatic end. A subscription automatic end measured by the total number of charged billing
     * cycles.
     */
    "end_after"?: SubscriptionEndAfterCycles;
    /**
     * Who receives the gift. The subscription this checkout starts gets it, and the buyer stays
     * the purchaser. Null when the buyer hasn't named one. anyOf[1] (Value): {@link
     * SubscriptionGiftRecipient}. Who receives a gift subscription. The customer stays the
     * purchaser, who pays, gets receipts and reminders, and manages the subscription.
     * delivery.recipient stays the ship-to address. anyOf[2] (Value): null.
     */
    "gift_recipient": ((SubscriptionGiftRecipient) | (null));
    /**
     * Whether the buyer can name a gift recipient, frozen from the plan's gifts_enabled when the
     * session was created.
     */
    "gifts_enabled": boolean;
    /**
     * Identified frozen plan lines with buyer quantity permissions and bounds. [] (Value): object.
     * [].allow_quantity_adjustment (Required): boolean. Whether the buyer may adjust this line
     * quantity. [].max_quantity (Required): integer. Maximum buyer quantity, defaulting to 9999.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     * maximum: 9999. [].min_quantity (Required): integer. Minimum buyer quantity, defaulting to 1.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     * maximum: 9999. [].name (Required): string. The captured line name. [].quantity (Required):
     * integer. The line quantity is the seat count. Nothing multiplies it. Whole-number quantity;
     * fractional quantities are not supported. Format: int32. minimum: 1. maximum: 9999.
     * [].subscription_plan_line_item_id (Optional): string. The plan line whose terms were
     * captured. Absent when an older snapshot did not record its plan line ID. pattern:
     * ^spli_[0-9A-HJKMNP-TV-Z]{26}$. Example: "spli_01KEZF7C00H9FGC2KBRF82H87N".
     * [].unit_price_money (Required): {@link MoneyValue}. The captured unit price. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "line_items": Array<{
        /** Whether the buyer may adjust this line quantity. */
        "allow_quantity_adjustment": boolean;
        /**
         * Maximum buyer quantity, defaulting to 9999. Whole-number quantity; fractional quantities
         * are not supported. Format: int32. minimum: 1. maximum: 9999.
         */
        "max_quantity": number;
        /**
         * Minimum buyer quantity, defaulting to 1. Whole-number quantity; fractional quantities
         * are not supported. Format: int32. minimum: 1. maximum: 9999.
         */
        "min_quantity": number;
        /** The captured line name. */
        "name": string;
        /**
         * The line quantity is the seat count. Nothing multiplies it. Whole-number quantity;
         * fractional quantities are not supported. Format: int32. minimum: 1. maximum: 9999.
         */
        "quantity": number;
        /**
         * The plan line whose terms were captured. Absent when an older snapshot did not record
         * its plan line ID. pattern: ^spli_[0-9A-HJKMNP-TV-Z]{26}$. Example:
         * "spli_01KEZF7C00H9FGC2KBRF82H87N".
         */
        "subscription_plan_line_item_id"?: string;
        /**
         * The captured unit price. Monetary amount represented as integer minor units plus an ISO
         * 4217 currency code.
         */
        "unit_price_money": MoneyValue;
    }>;
    /** Plan name shown to the buyer. */
    "plan_name": string;
    /**
     * Ordered recurring merchandise prices from the first paid billing period, after any trial,
     * with frozen signup promotions applied. Each finite phase is followed by the next phase; the
     * final phase has a null billing_period_count. The subscription’s end_after condition can end
     * any phase. Tax and shipping are additional. Always contains at least one phase. [] (Value):
     * {@link CheckoutSubscriptionPricePhase}. One consecutive price window in a checkout
     * subscription's paid billing periods.
     */
    "recurring_price_phases": Array<CheckoutSubscriptionPricePhase>;
    /**
     * Shipping that renews with each charge, for the delivery method the buyer chose. Omitted when
     * no delivery method applies to the plan's lines. Recurring shipping charged on a checkout's
     * subscription: the delivery method name, whether the price is fixed or quoted, and the
     * amount.
     */
    "recurring_shipping"?: CheckoutSubscriptionRecurringShipping;
    /**
     * Charge for one billing period before tax and shipping, including prepaid deliveries and
     * modifiers. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code.
     */
    "recurring_total_money": MoneyValue;
    /**
     * One-time fee charged with the first payment, when the plan has one. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "setup_fee_money"?: MoneyValue;
    /**
     * Flint subscription plan ID the terms come from. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id": string;
    /** Days before the first recurring charge, when the plan has a trial. Format: int32. */
    "trial_period_days"?: number;
};
export type CheckoutSubscriptionTermsPreviousAttributes = {
    /**
     * Unit of the billing period this checkout currently charges on. It starts as the interval
     * chosen when the checkout session was created, or the plan's default when none was chosen,
     * and changes when the buyer picks another option. Read with `billing_interval_count`. Value
     * enum: "daily", "weekly", "monthly", "yearly". anyOf[1] (Value): string. Unit of the billing
     * period this checkout currently charges on. It starts as the interval chosen when the
     * checkout session was created, or the plan's default when none was chosen, and changes when
     * the buyer picks another option. Read with `billing_interval_count`. Value enum: "daily",
     * "weekly", "monthly", "yearly". anyOf[2] (Value): null.
     */
    "billing_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | (string & {})) | (null));
    /**
     * Number of billing intervals between recurring charges. anyOf[1] (Value): integer. Number of
     * billing intervals between recurring charges. Format: int32. anyOf[2] (Value): null.
     */
    "billing_interval_count"?: ((number) | (null));
    /**
     * Billing intervals the buyer can choose from, frozen from the plan when the session was
     * created. anyOf[1] (Value): Array of {@link SubscriptionIntervalOptionPreviousAttributes}.
     * Billing intervals the buyer can choose from, frozen from the plan when the session was
     * created. minItems: 1. anyOf[1][] (Value): {@link
     * SubscriptionIntervalOptionPreviousAttributes}. anyOf[2] (Value): null.
     */
    "billing_interval_options"?: ((Array<SubscriptionIntervalOptionPreviousAttributes>) | (null));
    /**
     * The term agreed with the buyer, in months, when configured. Flint records it on the
     * subscription and does not stop the buyer from canceling earlier. anyOf[1] (Value): integer.
     * The term agreed with the buyer, in months, when configured. Flint records it on the
     * subscription and does not stop the buyer from canceling earlier. Format: int32. anyOf[2]
     * (Value): null.
     */
    "contract_term_months"?: ((number) | (null));
    /**
     * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
     * cadence is set. Prices of lines that ship are per delivery. anyOf[1] (Value): integer.
     * Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery
     * cadence is set. Prices of lines that ship are per delivery. Format: int32. minimum: 1.
     * maximum: 24. anyOf[2] (Value): null.
     */
    "deliveries_per_period"?: ((number) | (null));
    /**
     * Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one
     * delivery is made per billing period. Value enum: "daily", "weekly", "monthly", "yearly",
     * null. anyOf[1] (Value): string. Delivery cadence frozen from the plan. Null when no separate
     * delivery cadence is set; one delivery is made per billing period. Value enum: "daily",
     * "weekly", "monthly", "yearly", null. anyOf[2] (Value): null.
     */
    "delivery_interval"?: (("daily" | "weekly" | "monthly" | "yearly" | null | (string & {})) | (null));
    /**
     * Number of delivery intervals between deliveries. Null when no separate delivery cadence is
     * set. anyOf[1] (Value): integer. Number of delivery intervals between deliveries. Null when
     * no separate delivery cadence is set. Format: int32. minimum: 1. anyOf[2] (Value): null.
     */
    "delivery_interval_count"?: ((number) | (null));
    /**
     * Whether any line in the subscription plan's frozen checkout terms requires delivery.
     * Available before delivery selection. One-time order lines do not affect this value. anyOf[1]
     * (Value): boolean. Whether any line in the subscription plan's frozen checkout terms requires
     * delivery. Available before delivery selection. One-time order lines do not affect this
     * value. anyOf[2] (Value): null.
     */
    "delivery_required"?: ((boolean) | (null));
    /**
     * The fee agreed for canceling before the recorded term ends, when configured. Flint records
     * it on the subscription but never charges it. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "early_termination_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The automatic end condition frozen with the order. Omitted for subscriptions with no
     * automatic end. anyOf[1] (Value): {@link SubscriptionEndAfterCyclesPreviousAttributes}.
     * anyOf[2] (Value): null.
     */
    "end_after"?: ((SubscriptionEndAfterCyclesPreviousAttributes) | (null));
    /**
     * Who receives the gift. The subscription this checkout starts gets it, and the buyer stays
     * the purchaser. Null when the buyer hasn't named one. anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientPreviousAttributes}. anyOf[2] (Value): null.
     */
    "gift_recipient"?: ((SubscriptionGiftRecipientPreviousAttributes) | (null));
    /**
     * Whether the buyer can name a gift recipient, frozen from the plan's gifts_enabled when the
     * session was created. anyOf[1] (Value): boolean. Whether the buyer can name a gift recipient,
     * frozen from the plan's gifts_enabled when the session was created. anyOf[2] (Value): null.
     */
    "gifts_enabled"?: ((boolean) | (null));
    /**
     * Identified frozen plan lines with buyer quantity permissions and bounds. anyOf[1] (Value):
     * Array of object. Identified frozen plan lines with buyer quantity permissions and bounds.
     * anyOf[1][] (Value): object. anyOf[1][].allow_quantity_adjustment (Optional): boolean or
     * null. Whether the buyer may adjust this line quantity.
     * anyOf[1][].allow_quantity_adjustment.anyOf[1] (Value): boolean. Whether the buyer may adjust
     * this line quantity. anyOf[1][].allow_quantity_adjustment.anyOf[2] (Value): null.
     * anyOf[1][].max_quantity (Optional): integer or null. Maximum buyer quantity, defaulting to
     * 9999. Whole-number quantity; fractional quantities are not supported.
     * anyOf[1][].max_quantity.anyOf[1] (Value): integer. Maximum buyer quantity, defaulting to
     * 9999. Whole-number quantity; fractional quantities are not supported. Format: int32.
     * minimum: 1. maximum: 9999. anyOf[1][].max_quantity.anyOf[2] (Value): null.
     * anyOf[1][].min_quantity (Optional): integer or null. Minimum buyer quantity, defaulting to
     * 1. Whole-number quantity; fractional quantities are not supported.
     * anyOf[1][].min_quantity.anyOf[1] (Value): integer. Minimum buyer quantity, defaulting to 1.
     * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum: 1.
     * maximum: 9999. anyOf[1][].min_quantity.anyOf[2] (Value): null. anyOf[1][].name (Optional):
     * string or null. The captured line name. anyOf[1][].name.anyOf[1] (Value): string. The
     * captured line name. anyOf[1][].name.anyOf[2] (Value): null. anyOf[1][].quantity (Optional):
     * integer or null. The line quantity is the seat count. Nothing multiplies it. Whole-number
     * quantity; fractional quantities are not supported. anyOf[1][].quantity.anyOf[1] (Value):
     * integer. The line quantity is the seat count. Nothing multiplies it. Whole-number quantity;
     * fractional quantities are not supported. Format: int32. minimum: 1. maximum: 9999.
     * anyOf[1][].quantity.anyOf[2] (Value): null. anyOf[1][].subscription_plan_line_item_id
     * (Optional): string or null. The plan line whose terms were captured. Absent when an older
     * snapshot did not record its plan line ID. anyOf[1][].subscription_plan_line_item_id.anyOf[1]
     * (Value): string. The plan line whose terms were captured. Absent when an older snapshot did
     * not record its plan line ID. pattern: ^spli_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "spli_01KEZF7C00H9FGC2KBRF82H87N". anyOf[1][].subscription_plan_line_item_id.anyOf[2]
     * (Value): null. anyOf[1][].unit_price_money (Optional): {@link MoneyValuePreviousAttributes}
     * or null. The captured unit price. anyOf[1][].unit_price_money.anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[1][].unit_price_money.anyOf[2] (Value): null. anyOf[2]
     * (Value): null.
     */
    "line_items"?: ((Array<{
        /**
         * Whether the buyer may adjust this line quantity. anyOf[1] (Value): boolean. Whether the
         * buyer may adjust this line quantity. anyOf[2] (Value): null.
         */
        "allow_quantity_adjustment"?: ((boolean) | (null));
        /**
         * Maximum buyer quantity, defaulting to 9999. Whole-number quantity; fractional quantities
         * are not supported. anyOf[1] (Value): integer. Maximum buyer quantity, defaulting to
         * 9999. Whole-number quantity; fractional quantities are not supported. Format: int32.
         * minimum: 1. maximum: 9999. anyOf[2] (Value): null.
         */
        "max_quantity"?: ((number) | (null));
        /**
         * Minimum buyer quantity, defaulting to 1. Whole-number quantity; fractional quantities
         * are not supported. anyOf[1] (Value): integer. Minimum buyer quantity, defaulting to 1.
         * Whole-number quantity; fractional quantities are not supported. Format: int32. minimum:
         * 1. maximum: 9999. anyOf[2] (Value): null.
         */
        "min_quantity"?: ((number) | (null));
        /**
         * The captured line name. anyOf[1] (Value): string. The captured line name. anyOf[2]
         * (Value): null.
         */
        "name"?: ((string) | (null));
        /**
         * The line quantity is the seat count. Nothing multiplies it. Whole-number quantity;
         * fractional quantities are not supported. anyOf[1] (Value): integer. The line quantity is
         * the seat count. Nothing multiplies it. Whole-number quantity; fractional quantities are
         * not supported. Format: int32. minimum: 1. maximum: 9999. anyOf[2] (Value): null.
         */
        "quantity"?: ((number) | (null));
        /**
         * The plan line whose terms were captured. Absent when an older snapshot did not record
         * its plan line ID. anyOf[1] (Value): string. The plan line whose terms were captured.
         * Absent when an older snapshot did not record its plan line ID. pattern:
         * ^spli_[0-9A-HJKMNP-TV-Z]{26}$. Example: "spli_01KEZF7C00H9FGC2KBRF82H87N". anyOf[2]
         * (Value): null.
         */
        "subscription_plan_line_item_id"?: ((string) | (null));
        /**
         * The captured unit price. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}.
         * anyOf[2] (Value): null.
         */
        "unit_price_money"?: ((MoneyValuePreviousAttributes) | (null));
    }>)
        | (null));
    /**
     * Plan name shown to the buyer. anyOf[1] (Value): string. Plan name shown to the buyer.
     * anyOf[2] (Value): null.
     */
    "plan_name"?: ((string) | (null));
    /**
     * Ordered recurring merchandise prices from the first paid billing period, after any trial,
     * with frozen signup promotions applied. Each finite phase is followed by the next phase; the
     * final phase has a null billing_period_count. The subscription’s end_after condition can end
     * any phase. Tax and shipping are additional. Always contains at least one phase. anyOf[1]
     * (Value): Array of {@link CheckoutSubscriptionPricePhasePreviousAttributes}. Ordered
     * recurring merchandise prices from the first paid billing period, after any trial, with
     * frozen signup promotions applied. Each finite phase is followed by the next phase; the final
     * phase has a null billing_period_count. The subscription’s end_after condition can end any
     * phase. Tax and shipping are additional. Always contains at least one phase. anyOf[1][]
     * (Value): {@link CheckoutSubscriptionPricePhasePreviousAttributes}. anyOf[2] (Value): null.
     */
    "recurring_price_phases"?: ((Array<CheckoutSubscriptionPricePhasePreviousAttributes>) | (null));
    /**
     * Shipping that renews with each charge, for the delivery method the buyer chose. Omitted when
     * no delivery method applies to the plan's lines. anyOf[1] (Value): {@link
     * CheckoutSubscriptionRecurringShippingPreviousAttributes}. anyOf[2] (Value): null.
     */
    "recurring_shipping"?: ((CheckoutSubscriptionRecurringShippingPreviousAttributes) | (null));
    /**
     * Charge for one billing period before tax and shipping, including prepaid deliveries and
     * modifiers. anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "recurring_total_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * One-time fee charged with the first payment, when the plan has one. anyOf[1] (Value): {@link
     * MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "setup_fee_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * Flint subscription plan ID the terms come from. anyOf[1] (Value): string. Flint subscription
     * plan ID the terms come from. Example: "plan_01KEZF7C004CY5ZR33XST2AASV". anyOf[2] (Value):
     * null.
     */
    "subscription_plan_id"?: ((string) | (null));
    /**
     * Days before the first recurring charge, when the plan has a trial. anyOf[1] (Value):
     * integer. Days before the first recurring charge, when the plan has a trial. Format: int32.
     * anyOf[2] (Value): null.
     */
    "trial_period_days"?: ((number) | (null));
};
/**
 * Subscription choices for a checkout session: billing interval, interval count, line quantities,
 * and gift recipient.
 */
export type CheckoutSubscriptionTermsRequest = ({
    /**
     * Unit of the billing period the buyer chose from
     * `subscription_terms.billing_interval_options`. Send it with `billing_interval_count`; omit
     * both to keep the interval the session already has. Value enum: "daily", "weekly", "monthly",
     * "yearly".
     */
    "billing_interval"?: "daily" | "weekly" | "monthly" | "yearly" | (string & {});
    /**
     * Number of `billing_interval` units between charges. Send it with `billing_interval`.
     * minimum: 1. maximum: 365.
     */
    "billing_interval_count"?: number;
    /**
     * Who receives the gift, when subscription_terms.gifts_enabled is true. Replaces the whole
     * recipient; send null to clear it. The buyer stays the purchaser. anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientRequest}. Who receives a gift subscription. Sending it replaces the
     * whole recipient. anyOf[2] (Value): null.
     */
    "gift_recipient"?: ((SubscriptionGiftRecipientRequest) | (null));
    /**
     * Partial quantities for distinct frozen plan lines. Omitted lines keep their quantities.
     * Checkout credentials may set only the adjustable line, within min_quantity and max_quantity
     * (defaults 1 and 9,999). Merchant credentials may set any line to 1 through 9,999. maxItems:
     * 50. [] (Value): {@link SubscriptionPlanChangeLineItemRequest}. Quantity override for a line
     * in the target subscription plan.
     */
    "line_items"?: Array<SubscriptionPlanChangeLineItemRequest>;
});
/**
 * Subscription choices for a checkout session: billing interval, interval count, line quantities,
 * and gift recipient.
 */
export type CheckoutSubscriptionTermsRequestInput = ({
    /**
     * Unit of the billing period the buyer chose from
     * `subscription_terms.billing_interval_options`. Send it with `billing_interval_count`; omit
     * both to keep the interval the session already has. Value enum: "daily", "weekly", "monthly",
     * "yearly".
     */
    "billing_interval"?: "daily" | "weekly" | "monthly" | "yearly";
    /**
     * Number of `billing_interval` units between charges. Send it with `billing_interval`.
     * minimum: 1. maximum: 365.
     */
    "billing_interval_count"?: number;
    /**
     * Who receives the gift, when subscription_terms.gifts_enabled is true. Replaces the whole
     * recipient; send null to clear it. The buyer stays the purchaser. anyOf[1] (Value): {@link
     * SubscriptionGiftRecipientRequestInput}. Who receives a gift subscription. Sending it
     * replaces the whole recipient. anyOf[2] (Value): null.
     */
    "gift_recipient"?: ((SubscriptionGiftRecipientRequestInput) | (null));
    /**
     * Partial quantities for distinct frozen plan lines. Omitted lines keep their quantities.
     * Checkout credentials may set only the adjustable line, within min_quantity and max_quantity
     * (defaults 1 and 9,999). Merchant credentials may set any line to 1 through 9,999. maxItems:
     * 50. [] (Value): {@link SubscriptionPlanChangeLineItemRequestInput}. Quantity override for a
     * line in the target subscription plan.
     */
    "line_items"?: Array<SubscriptionPlanChangeLineItemRequestInput>;
});
/**
 * The calculation the order Flint creates uses while tax is enabled. Replaced as a whole: send
 * every field you want to keep. Omit it to use `tax.default_calculation` from your settings; a
 * `provided` default applies only to orders you create, so it means automatic here.
 */
export type CheckoutTaxCalculation = {
    /**
     * Where external tax comes from. Only `callback` is accepted, because Flint creates the order
     * and nobody can send its components: Flint asks the tax calculation callback selected in
     * `tax.calculation_callback_id`. Required with mode `external`; not allowed with `automatic`.
     * Value enum: "callback".
     */
    "components_source"?: "callback" | (string & {});
    /**
     * `automatic` calculates tax through your tax connection. `external` takes the tax your tax
     * calculation callback returns, and requires `components_source: callback`. Value enum:
     * "automatic", "external".
     */
    "mode": "automatic" | "external" | (string & {});
};
export type CheckoutTaxCalculationPreviousAttributes = {
    /**
     * Where external tax comes from. Only `callback` is accepted, because Flint creates the order
     * and nobody can send its components: Flint asks the tax calculation callback selected in
     * `tax.calculation_callback_id`. Required with mode `external`; not allowed with `automatic`.
     * Value enum: "callback". anyOf[1] (Value): string. Where external tax comes from. Only
     * `callback` is accepted, because Flint creates the order and nobody can send its components:
     * Flint asks the tax calculation callback selected in `tax.calculation_callback_id`. Required
     * with mode `external`; not allowed with `automatic`. Value enum: "callback". anyOf[2]
     * (Value): null.
     */
    "components_source"?: (("callback" | (string & {})) | (null));
    /**
     * `automatic` calculates tax through your tax connection. `external` takes the tax your tax
     * calculation callback returns, and requires `components_source: callback`. Value enum:
     * "automatic", "external". anyOf[1] (Value): string. `automatic` calculates tax through your
     * tax connection. `external` takes the tax your tax calculation callback returns, and requires
     * `components_source: callback`. Value enum: "automatic", "external". anyOf[2] (Value): null.
     */
    "mode"?: (("automatic" | "external" | (string & {})) | (null));
};
/**
 * The calculation the order Flint creates uses while tax is enabled. Replaced as a whole: send
 * every field you want to keep. Omit it to use `tax.default_calculation` from your settings; a
 * `provided` default applies only to orders you create, so it means automatic here.
 */
export type CheckoutTaxCalculationRequestInput = {
    /**
     * Where external tax comes from. Only `callback` is accepted, because Flint creates the order
     * and nobody can send its components: Flint asks the tax calculation callback selected in
     * `tax.calculation_callback_id`. Required with mode `external`; not allowed with `automatic`.
     * Value enum: "callback".
     */
    "components_source"?: "callback";
    /**
     * `automatic` calculates tax through your tax connection. `external` takes the tax your tax
     * calculation callback returns, and requires `components_source: callback`. Value enum:
     * "automatic", "external".
     */
    "mode": "automatic" | "external";
};
/** Whether tax is collected for a checkout session or payment link. */
export type CheckoutTaxConfig = {
    /**
     * How the order Flint creates calculates tax while tax is enabled. Omitted when it follows
     * `tax.default_calculation` from your settings, where a `provided` default means automatic. On
     * a payment link update, send null to follow your settings again. The calculation the order
     * Flint creates uses while tax is enabled. Replaced as a whole: send every field you want to
     * keep. Omit it to use `tax.default_calculation` from your settings; a `provided` default
     * applies only to orders you create, so it means automatic here.
     */
    "calculation"?: CheckoutTaxCalculation;
    /**
     * Whether Flint calculates tax on the order it creates for this checkout. Omit to use
     * tax.default_enabled from your settings.
     */
    "enabled"?: boolean;
};
/** Whether tax is collected for a checkout session or payment link. */
export type CheckoutTaxConfigRequestInput = {
    /**
     * How the order Flint creates calculates tax while tax is enabled. Omitted when it follows
     * `tax.default_calculation` from your settings, where a `provided` default means automatic. On
     * a payment link update, send null to follow your settings again. The calculation the order
     * Flint creates uses while tax is enabled. Replaced as a whole: send every field you want to
     * keep. Omit it to use `tax.default_calculation` from your settings; a `provided` default
     * applies only to orders you create, so it means automatic here.
     */
    "calculation"?: CheckoutTaxCalculationRequestInput;
    /**
     * Whether Flint calculates tax on the order it creates for this checkout. Omit to use
     * tax.default_enabled from your settings.
     */
    "enabled"?: boolean;
};
/**
 * Colors, corner radius, font family, and title that style a checkout, taken from the session or
 * link theme or the merchant's branding settings.
 */
export type CheckoutTheme = {
    /** Accent color, from the session or link theme, or from branding settings. maxLength: 50. */
    "accent_color"?: string;
    /**
     * Page background color from branding settings, as a six-digit hex value such as `#ffffff`.
     * pattern: ^#[0-9a-fA-F]{6}$.
     */
    "background_color"?: string;
    /**
     * Corner radius in pixels from branding settings, from 0 to 32. 0 is a square corner. Format:
     * int32. minimum: 0. maximum: 32.
     */
    "corner_radius"?: number;
    /**
     * Font family from branding settings. New values may be added. Value enum: "instrument_sans",
     * "system_sans", "system_serif", "monospace".
     */
    "font_family"?: "instrument_sans" | "system_sans" | "system_serif" | "monospace" | (string & {});
    /** Primary color, from the session or link theme, or from branding settings. maxLength: 50. */
    "primary_color"?: string;
    /** Text color from branding settings, as a six-digit hex value. pattern: ^#[0-9a-fA-F]{6}$. */
    "text_color"?: string;
    /** Title shown in place of the merchant's business name. maxLength: 255. */
    "title"?: string;
};
export type CheckoutThemePreviousAttributes = {
    /**
     * Accent color, from the session or link theme, or from branding settings. anyOf[1] (Value):
     * string. Accent color, from the session or link theme, or from branding settings. maxLength:
     * 50. anyOf[2] (Value): null.
     */
    "accent_color"?: ((string) | (null));
    /**
     * Page background color from branding settings, as a six-digit hex value such as `#ffffff`.
     * anyOf[1] (Value): string. Page background color from branding settings, as a six-digit hex
     * value such as `#ffffff`. pattern: ^#[0-9a-fA-F]{6}$. anyOf[2] (Value): null.
     */
    "background_color"?: ((string) | (null));
    /**
     * Corner radius in pixels from branding settings, from 0 to 32. 0 is a square corner. anyOf[1]
     * (Value): integer. Corner radius in pixels from branding settings, from 0 to 32. 0 is a
     * square corner. Format: int32. minimum: 0. maximum: 32. anyOf[2] (Value): null.
     */
    "corner_radius"?: ((number) | (null));
    /**
     * Font family from branding settings. New values may be added. Value enum: "instrument_sans",
     * "system_sans", "system_serif", "monospace". anyOf[1] (Value): string. Font family from
     * branding settings. New values may be added. Value enum: "instrument_sans", "system_sans",
     * "system_serif", "monospace". anyOf[2] (Value): null.
     */
    "font_family"?: (("instrument_sans" | "system_sans" | "system_serif" | "monospace" | (string & {})) | (null));
    /**
     * Primary color, from the session or link theme, or from branding settings. anyOf[1] (Value):
     * string. Primary color, from the session or link theme, or from branding settings. maxLength:
     * 50. anyOf[2] (Value): null.
     */
    "primary_color"?: ((string) | (null));
    /**
     * Text color from branding settings, as a six-digit hex value. anyOf[1] (Value): string. Text
     * color from branding settings, as a six-digit hex value. pattern: ^#[0-9a-fA-F]{6}$. anyOf[2]
     * (Value): null.
     */
    "text_color"?: ((string) | (null));
    /**
     * Title shown in place of the merchant's business name. anyOf[1] (Value): string. Title shown
     * in place of the merchant's business name. maxLength: 255. anyOf[2] (Value): null.
     */
    "title"?: ((string) | (null));
};
/**
 * Tip settings for a checkout: whether tips are enabled, the percent or fixed amount options, the
 * default tip, and custom tips.
 */
export type CheckoutTipConfig = {
    /** Whether buyers can enter a custom tip amount. */
    "custom_tip_enabled"?: boolean;
    /**
     * The preselected fixed tip, with a positive amount in the same currency as
     * smart_tip_money_options. Its amount and currency must match one of the effective
     * smart_tip_money_options: the ones sent here, or else the ones inherited from tipping
     * settings. An inherited preselection that isn't one of the effective options is dropped.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "default_smart_tip_money"?: MoneyValue;
    /**
     * The preselected tip percent, from 1 through 100 with at most four decimal places. Must match
     * one of the effective tip_percent_options: the ones sent here, or else the ones inherited
     * from tipping settings. An inherited preselection that isn't one of the effective options is
     * dropped, and checkout preselects no tip. minimum: 1. maximum: 100. multipleOf: 0.0001.
     */
    "default_tip_percent"?: number;
    /**
     * Whether checkout offers a tip. Omit it to follow the merchant's tipping settings.
     * Subscription signups don't inherit that setting or its preselected tip: they offer a tip
     * only when this is true, and the tip is collected once, with the signup payment. A signup
     * with nothing due today, such as a free trial, offers none. Renewals don't include it.
     */
    "enabled"?: boolean;
    /**
     * Three fixed tips to offer, each with a positive amount. On a checkout session they must use
     * the session's currency. On a payment link they must share one currency, and a checkout
     * opened from the link offers only those in its currency. [] (Value): {@link MoneyValue}.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "smart_tip_money_options"?: Array<MoneyValue>;
    /** Whether checkout offers fixed tip amounts instead of tip percentages. */
    "smart_tips_enabled"?: boolean;
    /**
     * Three tip percents to offer, each from 1 through 100 with at most four decimal places. []
     * (Value): number. minimum: 1. maximum: 100. multipleOf: 0.0001.
     */
    "tip_percent_options"?: Array<number>;
};
export type CheckoutTipConfigPreviousAttributes = {
    /**
     * Whether buyers can enter a custom tip amount. anyOf[1] (Value): boolean. Whether buyers can
     * enter a custom tip amount. anyOf[2] (Value): null.
     */
    "custom_tip_enabled"?: ((boolean) | (null));
    /**
     * The preselected fixed tip, with a positive amount in the same currency as
     * smart_tip_money_options. Its amount and currency must match one of the effective
     * smart_tip_money_options: the ones sent here, or else the ones inherited from tipping
     * settings. An inherited preselection that isn't one of the effective options is dropped.
     * anyOf[1] (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "default_smart_tip_money"?: ((MoneyValuePreviousAttributes) | (null));
    /**
     * The preselected tip percent, from 1 through 100 with at most four decimal places. Must match
     * one of the effective tip_percent_options: the ones sent here, or else the ones inherited
     * from tipping settings. An inherited preselection that isn't one of the effective options is
     * dropped, and checkout preselects no tip. anyOf[1] (Value): number. The preselected tip
     * percent, from 1 through 100 with at most four decimal places. Must match one of the
     * effective tip_percent_options: the ones sent here, or else the ones inherited from tipping
     * settings. An inherited preselection that isn't one of the effective options is dropped, and
     * checkout preselects no tip. minimum: 1. maximum: 100. multipleOf: 0.0001. anyOf[2] (Value):
     * null.
     */
    "default_tip_percent"?: ((number) | (null));
    /**
     * Whether checkout offers a tip. Omit it to follow the merchant's tipping settings.
     * Subscription signups don't inherit that setting or its preselected tip: they offer a tip
     * only when this is true, and the tip is collected once, with the signup payment. A signup
     * with nothing due today, such as a free trial, offers none. Renewals don't include it.
     * anyOf[1] (Value): boolean. Whether checkout offers a tip. Omit it to follow the merchant's
     * tipping settings. Subscription signups don't inherit that setting or its preselected tip:
     * they offer a tip only when this is true, and the tip is collected once, with the signup
     * payment. A signup with nothing due today, such as a free trial, offers none. Renewals don't
     * include it. anyOf[2] (Value): null.
     */
    "enabled"?: ((boolean) | (null));
    /**
     * Three fixed tips to offer, each with a positive amount. On a checkout session they must use
     * the session's currency. On a payment link they must share one currency, and a checkout
     * opened from the link offers only those in its currency. anyOf[1] (Value): Array of {@link
     * MoneyValuePreviousAttributes}. Three fixed tips to offer, each with a positive amount. On a
     * checkout session they must use the session's currency. On a payment link they must share one
     * currency, and a checkout opened from the link offers only those in its currency. anyOf[1][]
     * (Value): {@link MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     */
    "smart_tip_money_options"?: ((Array<MoneyValuePreviousAttributes>) | (null));
    /**
     * Whether checkout offers fixed tip amounts instead of tip percentages. anyOf[1] (Value):
     * boolean. Whether checkout offers fixed tip amounts instead of tip percentages. anyOf[2]
     * (Value): null.
     */
    "smart_tips_enabled"?: ((boolean) | (null));
    /**
     * Three tip percents to offer, each from 1 through 100 with at most four decimal places.
     * anyOf[1] (Value): Array of number. Three tip percents to offer, each from 1 through 100 with
     * at most four decimal places. anyOf[1][] (Value): number. minimum: 1. maximum: 100.
     * multipleOf: 0.0001. anyOf[2] (Value): null.
     */
    "tip_percent_options"?: ((Array<number>) | (null));
};
/**
 * Tip settings for a checkout: whether tips are enabled, the percent or fixed amount options, the
 * default tip, and custom tips.
 */
export type CheckoutTipConfigRequestInput = {
    /** Whether buyers can enter a custom tip amount. */
    "custom_tip_enabled"?: boolean;
    /**
     * The preselected fixed tip, with a positive amount in the same currency as
     * smart_tip_money_options. Its amount and currency must match one of the effective
     * smart_tip_money_options: the ones sent here, or else the ones inherited from tipping
     * settings. An inherited preselection that isn't one of the effective options is dropped.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "default_smart_tip_money"?: MoneyValueInput;
    /**
     * The preselected tip percent, from 1 through 100 with at most four decimal places. Must match
     * one of the effective tip_percent_options: the ones sent here, or else the ones inherited
     * from tipping settings. An inherited preselection that isn't one of the effective options is
     * dropped, and checkout preselects no tip. minimum: 1. maximum: 100. multipleOf: 0.0001.
     */
    "default_tip_percent"?: number;
    /**
     * Whether checkout offers a tip. Omit it to follow the merchant's tipping settings.
     * Subscription signups don't inherit that setting or its preselected tip: they offer a tip
     * only when this is true, and the tip is collected once, with the signup payment. A signup
     * with nothing due today, such as a free trial, offers none. Renewals don't include it.
     */
    "enabled"?: boolean;
    /**
     * Three fixed tips to offer, each with a positive amount. On a checkout session they must use
     * the session's currency. On a payment link they must share one currency, and a checkout
     * opened from the link offers only those in its currency. [] (Value): {@link MoneyValueInput}.
     * Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     */
    "smart_tip_money_options"?: Array<MoneyValueInput>;
    /** Whether checkout offers fixed tip amounts instead of tip percentages. */
    "smart_tips_enabled"?: boolean;
    /**
     * Three tip percents to offer, each from 1 through 100 with at most four decimal places. []
     * (Value): number. minimum: 1. maximum: 100. multipleOf: 0.0001.
     */
    "tip_percent_options"?: Array<number>;
};
/** Client configuration. See RUNTIME.md#clientoptions. */
export type ClientOptions = Omit<RuntimeClientOptions, 'baseUrl' | 'token' | 'authMode' | 'credentials'>
    & {
    baseUrl?: string | undefined;
    "apiKey"?: string | CredentialProvider;
    "checkoutToken"?: string | CredentialProvider;
    "customerToken"?: string | CredentialProvider;
    "invoiceToken"?: string | CredentialProvider;
    "onboardingToken"?: string | CredentialProvider;
    "token"?: string | CredentialProvider;
    authMode?: AuthMode;
    credentials?: Partial<Credentials>;
};
/** The request body for: Close checkout session. */
export type CloseCheckoutSessionRequest = {
    /**
     * Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with
     * the current version. Retrieve the resource and rebuild the request before retrying. Format:
     * uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Your note explaining why you are closing the checkout session. It is not shown to the buyer.
     * minLength: 1.
     */
    "reason_message"?: string;
};
/** The request body for: Close checkout session. */
export type CloseCheckoutSessionRequestInput = CloseCheckoutSessionRequest;
/** An optional version fence for permanently closing the gift card. */
export type CloseGiftCardRequest = {
    /**
     * The gift card version last read. The command changes this card only when its current version
     * matches. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
};
/** An optional version fence for permanently closing the gift card. */
export type CloseGiftCardRequestInput = CloseGiftCardRequest;
/** The request body for: Close order. */
export type CloseOrderRequest = {
    /**
     * Send keep to close while keeping collected money. Required when collected money remains
     * refundable to its original tenders, after pending refunds. Closing does not refund money,
     * and the order remains refundable. Accepted when nothing was collected. Value enum: "keep".
     */
    "collected_money_behavior"?: "keep" | (string & {});
    /**
     * Optional order version from the last order read. The mutation fails if the order changed.
     * Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Your note explaining why you are closing the order. It is not shown to the buyer. minLength:
     * 1. maxLength: 500.
     */
    "reason_message"?: string;
};
/** The request body for: Close order. */
export type CloseOrderRequestInput = {
    /**
     * Send keep to close while keeping collected money. Required when collected money remains
     * refundable to its original tenders, after pending refunds. Closing does not refund money,
     * and the order remains refundable. Accepted when nothing was collected. Value enum: "keep".
     */
    "collected_money_behavior"?: "keep";
    /**
     * Optional order version from the last order read. The mutation fails if the order changed.
     * Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Your note explaining why you are closing the order. It is not shown to the buyer. minLength:
     * 1. maxLength: 500.
     */
    "reason_message"?: string;
};
/** The request body for: Collect invoice. */
export type CollectInvoiceRequest = {
    /**
     * Optional. The schedule entry to collect. Only the earliest entry that is due and still has
     * an outstanding balance can be collected; omit it to collect that entry. Not allowed on an
     * invoice without a schedule. minLength: 1. Example: "invse_01KEZF7C006JCPQBD8VZ0RNT6R".
     */
    "invoice_schedule_entry_id"?: string;
    /**
     * Optional. The customer's saved payment method to charge. Omit it to charge the invoice's
     * `collection.payment_method_id`. The method must be active, belong to the invoice's customer,
     * allow charges without the buyer present, and be a payment option the invoice allows. If the
     * invoice has no method either, the request is refused. Only invoices collected automatically
     * can be collected this way. minLength: 1. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     */
    "payment_method_id"?: string;
};
/** The request body for: Collect invoice. */
export type CollectInvoiceRequestInput = CollectInvoiceRequest;
/** A response containing `CollectInvoiceResult` data. */
export type CollectInvoiceResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The invoice is the
     * primary resource and expected_version target; invoice_payment_attempt records the collection
     * outcome.
     */
    "data": CollectInvoiceResult;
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
 * The invoice is the primary resource and expected_version target; invoice_payment_attempt records
 * the collection outcome.
 */
export type CollectInvoiceResult = {
    /**
     * The invoice as it stands after this collection request. Send its `version` as
     * `expected_version` on later invoice writes. A bill issued to a customer.
     */
    "invoice": Invoice;
    /**
     * The invoice payment attempt this collect request started or reused. A repeat of the same
     * request returns the existing attempt. Read its `status` to follow the charge. An attempt to
     * collect payment for an invoice.
     */
    "invoice_payment_attempt": InvoicePaymentAttempt;
};
/**
 * Commits held quantity, usually once the buyer pays. Commit before expires_at: after the
 * deadline, commit returns 409 ACTION_NOT_ALLOWED with reason terminal_status.
 */
export type CommitInventoryReservationRequest = {
    /**
     * Optional resource version the caller last read. Enforced when sent. Format: uint64. minimum:
     * 1.
     */
    "expected_version"?: number;
    /**
     * Reservation lines this action changes, each with a cumulative target. 1 to 100 lines.
     * minItems: 1. maxItems: 100. [] (Value): object. [].inventory_reservation_line_id (Required):
     * string. Reservation line this action changes. minLength: 1. Example:
     * "invrln_01KEZF7C002JCDA729XDSNWGY5". [].target_committed_quantity (Required): integer.
     * Cumulative whole-number quantity that should have reached this target. Format: int64.
     * minimum: 0.
     */
    "lines": Array<{
        /**
         * Reservation line this action changes. minLength: 1. Example:
         * "invrln_01KEZF7C002JCDA729XDSNWGY5".
         */
        "inventory_reservation_line_id": string;
        /**
         * Cumulative whole-number quantity that should have reached this target. Format: int64.
         * minimum: 0.
         */
        "target_committed_quantity": number;
    }>;
};
/**
 * Commits held quantity, usually once the buyer pays. Commit before expires_at: after the
 * deadline, commit returns 409 ACTION_NOT_ALLOWED with reason terminal_status.
 */
export type CommitInventoryReservationRequestInput = CommitInventoryReservationRequest;
/** Completes the fulfillment and records its completion time. */
export type CompleteFulfillmentRequest = {
    /** Set to true to hand over units the buyer no longer paid for. Defaults to false. */
    "allow_refunded_units"?: boolean;
    /**
     * Whether to send or suppress the buyer notification for this action. Value enum: "send",
     * "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress" | (string & {});
    /** Resource version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * When the action occurred, as an RFC 3339 timestamp. On complete, also records completion
     * evidence. Use a time on or after the order's creation. Format: date-time. minLength: 1.
     * Example: "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string;
    /**
     * Your internal note explaining this transition. Not included in buyer emails. minLength: 1.
     * maxLength: 500.
     */
    "reason_message"?: string;
};
/** Completes the fulfillment and records its completion time. */
export type CompleteFulfillmentRequestInput = {
    /** Set to true to hand over units the buyer no longer paid for. Defaults to false. */
    "allow_refunded_units"?: boolean;
    /**
     * Whether to send or suppress the buyer notification for this action. Value enum: "send",
     * "suppress".
     */
    "buyer_notification_behavior"?: "send" | "suppress";
    /** Resource version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * When the action occurred, as an RFC 3339 timestamp. On complete, also records completion
     * evidence. Use a time on or after the order's creation. Format: date-time. minLength: 1.
     * Example: "2026-08-02T16:00:00Z".
     */
    "occurred_at"?: string | globalThis.Date;
    /**
     * Your internal note explaining this transition. Not included in buyer emails. minLength: 1.
     * maxLength: 500.
     */
    "reason_message"?: string;
};
/** The request body for: Complete return. */
export type CompleteReturnRequest = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Why you are completing the Return by hand. Value enum: "manual_completion",
     * "exception_waived", "other".
     */
    "reason"?: "manual_completion" | "exception_waived" | "other" | (string & {});
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
/** The request body for: Complete return. */
export type CompleteReturnRequestInput = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Why you are completing the Return by hand. Value enum: "manual_completion",
     * "exception_waived", "other".
     */
    "reason"?: "manual_completion" | "exception_waived" | "other";
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
export type CompleteReturnResponse = GetReturnResponse;
/** The request body for: Revoke an API key. */
export type ConfigurationVersionRequestInput = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
};
/** The code the buyer typed. */
export type ConfirmCheckoutSessionCustomerVerificationRequest = {
    /**
     * The six-digit code from the email or the text. minLength: 6. maxLength: 6. pattern:
     * ^[0-9]{6}$.
     */
    "code": string;
    /**
     * Remember this buyer after a right code. Defaults to false. Accepted without issuing a token
     * until the required notice email is configured.
     */
    "remember_buyer"?: boolean;
    /**
     * Token this device already holds, if any. A right code for the same email resets its
     * unconfirmed steps; a different email ends it. With remember_buyer, Flint returns a
     * replacement token. minLength: 47. maxLength: 47. pattern: ^rbt_[A-Za-z0-9_-]{43}$.
     */
    "remembered_buyer_token"?: string;
};
/** The code the buyer typed. */
export type ConfirmCheckoutSessionCustomerVerificationRequestInput = ConfirmCheckoutSessionCustomerVerificationRequest;
/** The request body for: Confirm a customer email verification. */
export type ConfirmCustomerVerificationRequest = {
    /** The six-digit code Flint sent to the customer's email. minLength: 1. pattern: ^[0-9]{6}$. */
    "code": string;
};
/** The request body for: Confirm a customer email verification. */
export type ConfirmCustomerVerificationRequestInput = ConfirmCustomerVerificationRequest;
/** The request body for: Confirm an email change. */
export type ConfirmEmailChangeRequest = {
    /**
     * The six-digit code emailed to the current address. Required when
     * `current_email_confirmation_required` is `true`. minLength: 1. pattern: ^[0-9]{6}$.
     */
    "current_email_code"?: string;
    /**
     * Also move cards saved with Flint from the previous email to the new email. Defaults to
     * false. Accepted only from customer sessions that can access GET /v1/me/flint-wallet/cards: a
     * live email-code sign-in at a Flint-hosted account. Other sessions may not send this field,
     * even as false. Default: false.
     */
    "move_flint_wallet"?: boolean;
    /** The six-digit code emailed to the new address. minLength: 1. pattern: ^[0-9]{6}$. */
    "new_email_code": string;
};
/** The request body for: Confirm an email change. */
export type ConfirmEmailChangeRequestInput = ConfirmEmailChangeRequest;
/** The request body for: Confirm payment intent. */
export type ConfirmPaymentIntentRequest = ({
    /**
     * How to complete the authentication step. Flint's API returns a Stripe client secret only for
     * client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's
     * authentication page receives what it needs to run the challenge, including the client secret
     * for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint
     * doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with
     * cancellation_reason payment_returned. The Stripe secret can also confirm the payment with
     * another card, so use it only with handleNextAction. Reader credentials do not support url;
     * omit client_action_type or send stripe for reader payments. Defaults to url for a new
     * confirmation; omission on a continuation keeps the existing type. Default: "url". Value
     * enum: "url", "stripe".
     */
    "client_action_type"?: "url" | "stripe" | (string & {});
    /**
     * Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with
     * the current version. Retrieve the resource and rebuild the request before retrying. Format:
     * uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Where Flint sends the buyer after a redirect or authentication step, adding only
     * payment_intent_id for a payment, or payment_method_id for a setup. The completion message
     * uses type flint.payment_action.completed and exactly that one subject key. Without it, the
     * step ends on a Flint page that tells the parent or opener the step completed. Accepts an
     * absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript,
     * data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query
     * strings are deliberately excluded so credentials and provider state cannot cross Flint's
     * payment relay. Put merchant identifiers in the URL path, such as
     * https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a
     * checkout credential on order pay, omit payment_return_url; checkout sessions use their own
     * configured return URL. minLength: 1. maxLength: 2048.
     */
    "payment_return_url"?: string;
    /**
     * Credential to confirm this payment. Omit it to continue with the attached source: confirm
     * requires_confirmation, or refresh requires_action without starting another payment. Required
     * when no source is attached. The credential you provide to pay an order: a payment source
     * token, a saved payment method ID, or a Stripe confirmation token.
     */
    "payment_source"?: PaymentSourceCredential;
    /**
     * Saves the card this confirmation collects for the standalone payment intent's customer or
     * the owning order's customer, with usage off_session, so you can charge it later without the
     * buyer: subscriptions, automatic invoices, or the customer's default. Send true only when the
     * buyer agreed to that on your page. Requires customer_id on the standalone payment intent or
     * owning order (otherwise configuration_required names that resource), a card, Apple Pay, or
     * Google Pay credential in payment_source.stripe.confirmation_token (created with
     * setup_future_usage off_session) or payment_source.stripe.payment_method, and
     * payments.payment_methods.write. Flint saves the card once the payment is approved, sends
     * payment_method.activated, and sets payment_source.card.payment_method_id. If the bank asks
     * the buyer to authenticate, current_payment_action carries it; that one authentication also
     * covers the saved card. A continuation keeps the original save choice. Checkout credentials
     * cannot send this field, even as false. To save a card with order pay, send
     * save_payment_method on POST /v1/orders/{order_id}/pay, which supports merchant off_session
     * saves and checkout on_session saves; the credential determines which rules apply. Default:
     * false.
     */
    "save_payment_method"?: boolean;
    /** The wording the buyer agreed to when saving this card. Send only when save_payment_method is true, using an API key or partner token with payments.payment_methods.write, or a Dashboard session. Flint trims surrounding whitespace and stores the remaining text exactly. The trimmed wording must contain 1 to 1,000 characters and cannot contain a null character. Checkout supplies its own wording and cannot send this field. minLength: 1. pattern: ^[\t-\r    -
    
       ]*[^\x00\t-\r    -
    
       ]([^\x00]{0,998}[^\x00\t-\r    -
    
       ])?[\t-\r    -
    
       ]*$. */
    "save_payment_method_consent_text"?: string;
});
/** The request body for: Confirm payment intent. */
export type ConfirmPaymentIntentRequestInput = ({
    /**
     * The buyer's IP address, for risk screening, when your server pays on the buyer's behalf.
     * Write-only. minLength: 1. maxLength: 64.
     */
    "buyer_ip_address"?: string;
    /**
     * How to complete the authentication step. Flint's API returns a Stripe client secret only for
     * client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's
     * authentication page receives what it needs to run the challenge, including the client secret
     * for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint
     * doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with
     * cancellation_reason payment_returned. The Stripe secret can also confirm the payment with
     * another card, so use it only with handleNextAction. Reader credentials do not support url;
     * omit client_action_type or send stripe for reader payments. Defaults to url for a new
     * confirmation; omission on a continuation keeps the existing type. Default: "url". Value
     * enum: "url", "stripe".
     */
    "client_action_type"?: "url" | "stripe";
    /**
     * Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with
     * the current version. Retrieve the resource and rebuild the request before retrying. Format:
     * uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Where Flint sends the buyer after a redirect or authentication step, adding only
     * payment_intent_id for a payment, or payment_method_id for a setup. The completion message
     * uses type flint.payment_action.completed and exactly that one subject key. Without it, the
     * step ends on a Flint page that tells the parent or opener the step completed. Accepts an
     * absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript,
     * data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query
     * strings are deliberately excluded so credentials and provider state cannot cross Flint's
     * payment relay. Put merchant identifiers in the URL path, such as
     * https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a
     * checkout credential on order pay, omit payment_return_url; checkout sessions use their own
     * configured return URL. minLength: 1. maxLength: 2048.
     */
    "payment_return_url"?: string;
    /**
     * Credential to confirm this payment. Omit it to continue with the attached source: confirm
     * requires_confirmation, or refresh requires_action without starting another payment. Required
     * when no source is attached. The credential you provide to pay an order: a payment source
     * token, a saved payment method ID, or a Stripe confirmation token.
     */
    "payment_source"?: PaymentSourceCredentialInput;
    /**
     * Saves the card this confirmation collects for the standalone payment intent's customer or
     * the owning order's customer, with usage off_session, so you can charge it later without the
     * buyer: subscriptions, automatic invoices, or the customer's default. Send true only when the
     * buyer agreed to that on your page. Requires customer_id on the standalone payment intent or
     * owning order (otherwise configuration_required names that resource), a card, Apple Pay, or
     * Google Pay credential in payment_source.stripe.confirmation_token (created with
     * setup_future_usage off_session) or payment_source.stripe.payment_method, and
     * payments.payment_methods.write. Flint saves the card once the payment is approved, sends
     * payment_method.activated, and sets payment_source.card.payment_method_id. If the bank asks
     * the buyer to authenticate, current_payment_action carries it; that one authentication also
     * covers the saved card. A continuation keeps the original save choice. Checkout credentials
     * cannot send this field, even as false. To save a card with order pay, send
     * save_payment_method on POST /v1/orders/{order_id}/pay, which supports merchant off_session
     * saves and checkout on_session saves; the credential determines which rules apply. Default:
     * false.
     */
    "save_payment_method"?: boolean;
    /** The wording the buyer agreed to when saving this card. Send only when save_payment_method is true, using an API key or partner token with payments.payment_methods.write, or a Dashboard session. Flint trims surrounding whitespace and stores the remaining text exactly. The trimmed wording must contain 1 to 1,000 characters and cannot contain a null character. Checkout supplies its own wording and cannot send this field. minLength: 1. pattern: ^[\t-\r    -
    
       ]*[^\x00\t-\r    -
    
       ]([^\x00]{0,998}[^\x00\t-\r    -
    
       ])?[\t-\r    -
    
       ]*$. */
    "save_payment_method_consent_text"?: string;
});
/** A response containing `PaymentIntentWithAction` data. */
export type ConfirmPaymentIntentResponse = {
    /**
     * Resource, collection, or operation result returned by this request. One payment from a
     * buyer, standalone or as a leg of an order. amount_money is the amount requested. Once the
     * payment is authorized, authorized_money equals amount_money (on a payment intent canceled
     * with cancellation_reason payment_returned, the authorization Flint released) and splits into
     * captured_money (collected), capturable_money (still on hold), and released_money (returned
     * without being charged), so authorized_money equals the sum of those three whenever the
     * capture is at most the authorization. An overcapture (see request_overcapture) has
     * capturable_money and released_money zero and captured_money above authorized_money.
     * Reconcile revenue from captured_money.
     */
    "data": PaymentIntentWithAction;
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
/** The request body for: Confirm return resolution. */
export type ConfirmReturnResolutionRequestInput = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
};
export type ConfirmReturnResolutionResponse = GetReturnResolutionResponse;
/** The request body for: Connect automatic tax. */
export type ConnectTaxConnectionRequest = {
    /**
     * Resource version last read by the caller. Omit to apply the change to the current resource.
     * Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Test mode only. Business address to use as the sandbox tax origin, overriding verified live
     * details or the merchant profile on initial setup. Omit to use those defaults. Retries and
     * reconnects retain the attested address; after the tax account exists, an explicit address
     * must match it. Live mode rejects this field with INVALID_REQUEST. A complete postal address.
     * State and postal_code are required for US addresses and optional for other countries. Send
     * null or omit line2, state, and postal_code when the address has none.
     */
    "legal_address"?: AddressRequest;
    /**
     * Presence records the seller's agreement to the named disclosure version. The seller's
     * agreement to the current automatic sales tax disclosure, recorded when connect succeeds.
     */
    "seller_attestation": SellerTaxAttestationRequest;
};
/** The request body for: Connect automatic tax. */
export type ConnectTaxConnectionRequestInput = {
    /**
     * Resource version last read by the caller. Omit to apply the change to the current resource.
     * Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Test mode only. Business address to use as the sandbox tax origin, overriding verified live
     * details or the merchant profile on initial setup. Omit to use those defaults. Retries and
     * reconnects retain the attested address; after the tax account exists, an explicit address
     * must match it. Live mode rejects this field with INVALID_REQUEST. A complete postal address.
     * State and postal_code are required for US addresses and optional for other countries. Send
     * null or omit line2, state, and postal_code when the address has none.
     */
    "legal_address"?: AddressRequestInput;
    /**
     * Presence records the seller's agreement to the named disclosure version. The seller's
     * agreement to the current automatic sales tax disclosure, recorded when connect succeeds.
     */
    "seller_attestation": SellerTaxAttestationRequestInput;
};
/**
 * Consumes committed quantity when you hand the goods off, removing it from on-hand stock. Accepts
 * provenance describing the handoff.
 */
export type ConsumeInventoryReservationRequest = {
    /**
     * Optional resource version the caller last read. Enforced when sent. Format: uint64. minimum:
     * 1.
     */
    "expected_version"?: number;
    /**
     * Reservation lines this action changes, each with a cumulative target. 1 to 100 lines.
     * minItems: 1. maxItems: 100. [] (Value): object. [].inventory_reservation_line_id (Required):
     * string. Reservation line this action changes. minLength: 1. Example:
     * "invrln_01KEZF7C002JCDA729XDSNWGY5". [].target_consumed_quantity (Required): integer.
     * Cumulative whole-number quantity that should have reached this target. Format: int64.
     * minimum: 0.
     */
    "lines": Array<{
        /**
         * Reservation line this action changes. minLength: 1. Example:
         * "invrln_01KEZF7C002JCDA729XDSNWGY5".
         */
        "inventory_reservation_line_id": string;
        /**
         * Cumulative whole-number quantity that should have reached this target. Format: int64.
         * minimum: 0.
         */
        "target_consumed_quantity": number;
    }>;
    /**
     * When and where the physical handoff happened. When omitted, occurred_at is the command
     * receipt time and source_system is null. Where and when an inventory event happened: the
     * source system, external actor, and time.
     */
    "provenance"?: InventoryProvenanceRequest;
};
/**
 * Consumes committed quantity when you hand the goods off, removing it from on-hand stock. Accepts
 * provenance describing the handoff.
 */
export type ConsumeInventoryReservationRequestInput = {
    /**
     * Optional resource version the caller last read. Enforced when sent. Format: uint64. minimum:
     * 1.
     */
    "expected_version"?: number;
    /**
     * Reservation lines this action changes, each with a cumulative target. 1 to 100 lines.
     * minItems: 1. maxItems: 100. [] (Value): object. [].inventory_reservation_line_id (Required):
     * string. Reservation line this action changes. minLength: 1. Example:
     * "invrln_01KEZF7C002JCDA729XDSNWGY5". [].target_consumed_quantity (Required): integer.
     * Cumulative whole-number quantity that should have reached this target. Format: int64.
     * minimum: 0.
     */
    "lines": Array<{
        /**
         * Reservation line this action changes. minLength: 1. Example:
         * "invrln_01KEZF7C002JCDA729XDSNWGY5".
         */
        "inventory_reservation_line_id": string;
        /**
         * Cumulative whole-number quantity that should have reached this target. Format: int64.
         * minimum: 0.
         */
        "target_consumed_quantity": number;
    }>;
    /**
     * When and where the physical handoff happened. When omitted, occurred_at is the command
     * receipt time and source_system is null. Where and when an inventory event happened: the
     * source system, external actor, and time.
     */
    "provenance"?: InventoryProvenanceRequestInput;
};
/**
 * A context the CLI is authorized to use: a sandbox or live account, with its ID, merchant ID, and
 * name.
 */
export type ContextSummary = ({
    /**
     * Deprecated: use mode. sandbox corresponds to test, and live corresponds to live. Value enum:
     * "sandbox", "live".
     */
    "environment": "sandbox" | "live" | (string & {});
    /** ID of the context. Name it as `context_id` when you refresh a token. */
    "id": string;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id": string;
    /** Whether this context uses test or live data. Value enum: "test", "live". */
    "mode": "test" | "live" | (string & {});
    /** Name of the context. */
    "name": string;
    /** ID of the sandbox this resource belongs to. Example: "test_01KEZF7C00JC77HTMTB2XHNPE0". */
    "sandbox_id"?: string;
});
/** The request body for: Create an API key. */
export type CreateAPIKeyRequest = ({
    /**
     * Key access. Full and read_only resolve from the current scope catalog for the key's mode;
     * restricted holds only its listed scopes. Granting full or read_only requires a freshly
     * verified authorized user session, or a full-access API key in the key's mode or a live
     * full-access key granting a test key. Value enum: "full", "read_only", "restricted".
     */
    "access": "full" | "read_only" | "restricted" | (string & {});
    /** RFC3339 timestamp. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z". */
    "expires_at"?: string;
    /**
     * A label that helps you tell keys apart, 1 to 100 characters. Surrounding whitespace is
     * trimmed before length validation. A supplied value cannot be blank; use null where clearing
     * is supported. minLength: 1. maxLength: 100.
     */
    "name": string;
    /**
     * Links this key to a connected app's install. Revoking the install or its grant for this
     * key's environment revokes the key. The install must be active and authorized for that
     * environment. Set only at creation; it never changes. Omit for an unlinked key. Keys created
     * by a linked key inherit its link. Each install can have up to 25 linked keys that have not
     * been revoked per environment. minLength: 1. pattern: ^pinst_[0-9A-HJKMNP-TV-Z]{26}$.
     * Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ".
     */
    "partner_app_install_id"?: string;
    /**
     * Public ID of the sandbox the new test key is bound to. A live credential or a user session
     * sends it to create a test key in that sandbox, and omits it for a live key. A sandbox-bound
     * credential, such as a test key, may name only its own sandbox and gets a test key there
     * either way; any other sandbox returns 404. A Dashboard or onboarding session may name any of
     * the merchant's active sandboxes, and an onboarding session must send it: its first key goes
     * to default_sandbox_id. Storage generation IDs are never accepted. minLength: 1. pattern:
     * ^test_[0-9A-HJKMNP-TV-Z]{26}$. Example: "test_01KEZF7C00JC77HTMTB2XHNPE0".
     */
    "sandbox_id"?: string;
    /**
     * The scopes to grant. Required only with access restricted; forbidden with full or read_only.
     * For a test key, use only scopes whose key_modes includes test in x-flint-scopes. The
     * developer.sandboxes.read and developer.sandboxes.write scopes are valid on test keys;
     * developer.partner_apps.read and developer.partner_apps.write are live-only. minItems: 1.
     * uniqueItems: true. [] enum: "accounts.api_keys.read", "accounts.api_keys.write",
     * "accounts.devices.read", "accounts.devices.write", "accounts.workload_identities.read",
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
    "scopes"?: Array<"accounts.api_keys.read"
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
})
    & ((Exclude<CreateAPIKeyRequestFull & object, readonly unknown[]>)
    | (Exclude<CreateAPIKeyRequestReadOnly & object, readonly unknown[]>)
    | (Exclude<CreateAPIKeyRequestRestricted & object, readonly unknown[]>)
    | (Record<string, unknown>));
