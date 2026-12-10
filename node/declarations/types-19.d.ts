import type { CustomerVerification } from './types-18.js';
import type { ResponseMeta } from './types-68.js';
import type { InputValue } from '../runtime.js';
import type { ConfirmCustomerVerificationRequestInput } from './types-8.js';
import type {
    CreateCustomerVerificationRequestInput,
    CreateEmailChangeRequestInput,
    CreateCustomerTaxExemptionRequestInput
} from './types-10.js';
import type { DisputesAcceptParams } from './types-27.js';
import type {
    CreateCustomerAccessLinkRequestInput,
    CreateCustomerAddressRequestInput,
    CreateCustomerRequestInput
} from './types-9.js';
import type { LinkCustomerGuestPurchasesRequestInput } from './types-42.js';
import type {
    UpdateCustomerAddressRequestInput,
    UpdateCustomerRequestInput,
    UpdateCustomerTaxExemptionRequestInput
} from './types-82.js';
import type { GetReturnInspectionResponse, GetReturnResponse, GetReturnPolicyResponse, GetReturnReasonResponse } from './types-30.js';
import type { ReturnLineDecision, ReturnLineDecisionInput } from './types-69.js';
import type { Address, AddressPreviousAttributes } from './types-0.js';
import type {
    DeliveryWeeklyInterval,
    DeliveryWeeklyIntervalPreviousAttributes,
    DeliveryWeeklyIntervalRequestInput
} from './types-26.js';
import type { LocationCoordinate } from './types-43.js';
import type {
    DeliveryCoordinateRequestInput,
    DeliveryBuyerLocationResourceCoordinate,
    DeliveryCoordinateRequestPreviousAttributes
} from './types-20.js';
/** A response containing `CustomerVerification` data. */
export type CustomerVerificationResponse = {
    /**
     * Resource, collection, or operation result returned by this request. An email verification
     * requested for linking guest purchases.
     */
    "data": CustomerVerification;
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
export type CustomerVerificationsConfirmParams = (InputValue<ConfirmCustomerVerificationRequestInput>);
export type CustomerVerificationsCreateParams = (InputValue<CreateCustomerVerificationRequestInput>);
export type CustomerVerificationsGetParams = {};
export type CustomerVerificationsListParams = {
    /**
     * Required exact customer ID. An unknown or inaccessible customer returns an empty page.
     * pattern: ^cus_[0-9A-HJKMNP-TV-Z]{26}$. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id": InputValue<string>;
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
export type CustomersCancelEmailChangeRequestParams = DisputesAcceptParams;
export type CustomersCreateAccessLinkParams = (InputValue<CreateCustomerAccessLinkRequestInput>);
export type CustomersCreateAddressParams = (InputValue<CreateCustomerAddressRequestInput>)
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
export type CustomersCreateEmailChangeRequestParams = (InputValue<CreateEmailChangeRequestInput>)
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
export type CustomersCreateParams = (InputValue<CreateCustomerRequestInput>
    | {
    "addresses"?: never;
    "customer_since_at"?: never;
    "default_invoice_payment_term_id"?: never;
    "email"?: never;
    "external_reference_id"?: never;
    "internal_note"?: never;
    "is_merchant_verified"?: never;
    "metadata"?: never;
    "name"?: never;
    "on_account"?: never;
    "on_email_conflict"?: never;
    "phone"?: never;
    "price_list_id"?: never;
    "segment"?: never;
    "tax_exempt"?: never;
    "tax_identity"?: never;
    "test_clock_id"?: never;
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
export type CustomersCreateTaxExemptionParams = (InputValue<CreateCustomerTaxExemptionRequestInput>);
export type CustomersDeleteAddressParams = {
    /**
     * Optional address version last read by the caller. Format: uint64. minimum: 1. maximum:
     * 9007199254740991.
     */
    "expected_version"?: InputValue<number>;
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
export type CustomersDeleteTaxExemptionParams = {
    /**
     * Resource version last read by the caller. Omit to archive the current record. Format:
     * uint64. minimum: 1. maximum: 9007199254740991.
     */
    "expected_version"?: InputValue<number>;
};
export type CustomersGetAddressParams = DisputesAcceptParams;
export type CustomersGetEmailChangeRequestParams = DisputesAcceptParams;
export type CustomersGetEmailPreferencesParams = DisputesAcceptParams;
export type CustomersGetParams = {
    /**
     * Include related objects in the response. Supported expansions: default_payment_method,
     * purchases, receivables. Expanding the default payment method requires customers.read plus
     * payments.payment_methods.read. Limits: at most 10 unique expand paths per request. [] enum:
     * "default_payment_method", "purchases", "receivables". Value enum: "default_payment_method",
     * "purchases", "receivables". anyOf[1] (Value): Array of string. [] enum:
     * "default_payment_method", "purchases", "receivables". anyOf[1][] (Value): string. Value
     * enum: "default_payment_method", "purchases", "receivables". anyOf[2] (Value): string. Value
     * enum: "default_payment_method", "purchases", "receivables".
     */
    "expand"?: InputValue<("default_payment_method" | "purchases" | "receivables")
        | readonly ("default_payment_method" | "purchases" | "receivables")[]>;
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
export type CustomersGetTaxExemptionParams = {};
export type CustomersLinkGuestPurchasesParams = (InputValue<LinkCustomerGuestPurchasesRequestInput>);
export type CustomersListAddressesParams = {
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
export type CustomersListEmailChangeRequestsParams = {
    /**
     * Only return requests in these statuses. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "pending", "confirmed", "canceled", "expired". Value enum:
     * "pending", "confirmed", "canceled", "expired". anyOf[1] (Value): Array of string. minItems:
     * 1. [] enum: "pending", "confirmed", "canceled", "expired". anyOf[1][] (Value): string. Value
     * enum: "pending", "confirmed", "canceled", "expired". anyOf[2] (Value): string. Value enum:
     * "pending", "confirmed", "canceled", "expired".
     */
    "status"?: InputValue<("pending" | "confirmed" | "canceled" | "expired")
        | readonly ("pending" | "confirmed" | "canceled" | "expired")[]>;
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
export type CustomersListParams = {
    /** Exact match on the customer origin. Value enum: "flint", "imported". */
    "origin"?: InputValue<"flint" | "imported">;
    /**
     * Filter by status. Omitted, the list leaves out deleted rows; name deleted to include them.
     * Values are trimmed and deduplicated in first-seen order; empty or unknown entries are
     * rejected. Values within this filter are ORed; separate filters are ANDed. [] enum: "active",
     * "deletion_processing", "deleted". Value enum: "active", "deletion_processing", "deleted".
     * anyOf[1] (Value): Array of string. minItems: 1. [] enum: "active", "deletion_processing",
     * "deleted". anyOf[1][] (Value): string. Value enum: "active", "deletion_processing",
     * "deleted". anyOf[2] (Value): string. Value enum: "active", "deletion_processing", "deleted".
     */
    "status"?: InputValue<("active" | "deletion_processing" | "deleted")
        | readonly ("active" | "deletion_processing" | "deleted")[]>;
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
     * Search across customer_id, name, email, phone number, and external_reference_id. With four
     * or more digits, phone searches ignore spaces, dashes, dots, parentheses, and a leading plus
     * sign. For example, 555-0141 matches +14155550141. Text fields match any part of the value,
     * and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the
     * type prefix, such as cus_01.
     */
    "query"?: InputValue<string>;
    /**
     * Exact-match filter on the caller-owned external reference ID. minLength: 1. maxLength: 255.
     * Example: "warehouse-1842".
     */
    "external_reference_id"?: InputValue<string>;
    /**
     * Exact whole-address match after trimming surrounding whitespace. Case is ignored and accents
     * are kept: `Ana@example.com` matches `ana@example.com`, but `josé@example.com` doesn't match
     * `jose@example.com`.
     */
    "email"?: InputValue<string>;
    /**
     * Only return customers assigned directly to this price list. pattern:
     * ^prl_[0-9A-HJKMNP-TV-Z]{26}$. Example: "prl_01KEZF7C00EH39P59GN3XMGS2Q".
     */
    "price_list_id"?: InputValue<string>;
    /**
     * Byte-sensitive whole-value match on the opaque customer segment. Whitespace, casing,
     * Unicode, and commas are literal. minLength: 1. maxLength: 255.
     */
    "segment"?: InputValue<string>;
    /** Filter by merchant verification, independently of email verification. */
    "is_merchant_verified"?: InputValue<boolean>;
    /**
     * Exact match on a full E.164 phone number, such as `+14155551234`. The leading plus is
     * required. minLength: 1. pattern: ^\+[1-9][0-9]{1,14}$.
     */
    "phone"?: InputValue<string>;
    /**
     * Sandbox only. Exact-match filter on `test_clock_id`. A live credential gets `403 FORBIDDEN`
     * with reason `test_mode_required`. minLength: 1. pattern: ^tclk_[0-9A-HJKMNP-TV-Z]{26}$.
     * Example: "tclk_01KEZF7C00J8YBNPS7XJ5FG5ZZ".
     */
    "test_clock_id"?: InputValue<string>;
    /**
     * Field to sort by. Defaults to created_at. Ties use customer_id in the same direction.
     * Customers with no paid order sort as zero for purchases.net_collected_money and
     * purchases.paid_order_count. For purchases.last_purchase_at, nulls sort first ascending and
     * last descending. Default: "created_at". Value enum: "name", "email", "created_at",
     * "updated_at", "purchases.net_collected_money", "purchases.paid_order_count",
     * "purchases.last_purchase_at".
     */
    "sort_by"?: InputValue<"name"
        | "email"
        | "created_at"
        | "updated_at"
        | "purchases.net_collected_money"
        | "purchases.paid_order_count"
        | "purchases.last_purchase_at">;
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
    /**
     * Inclusive lower bound on purchases.last_purchase_at. Customers with no paid order never
     * match. Format: date-time. Example: "2026-03-17T14:30:00Z".
     */
    "last_purchase_after"?: InputValue<string | globalThis.Date>;
    /**
     * Exclusive upper bound on purchases.last_purchase_at. Customers with no paid order never
     * match. Format: date-time. Example: "2026-03-17T14:30:00Z".
     */
    "last_purchase_before"?: InputValue<string | globalThis.Date>;
    /**
     * Only customers with at least one subscription currently in one of these statuses. Values are
     * trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values
     * within this filter are ORed; separate filters are ANDed. [] enum: "trialing", "active",
     * "paused", "past_due", "canceled", "incomplete", "scheduled". Value enum: "trialing",
     * "active", "paused", "past_due", "canceled", "incomplete", "scheduled". anyOf[1] (Value):
     * Array of string. minItems: 1. [] enum: "trialing", "active", "paused", "past_due",
     * "canceled", "incomplete", "scheduled". anyOf[1][] (Value): string. Value enum: "trialing",
     * "active", "paused", "past_due", "canceled", "incomplete", "scheduled". anyOf[2] (Value):
     * string. Value enum: "trialing", "active", "paused", "past_due", "canceled", "incomplete",
     * "scheduled".
     */
    "subscription_status"?: InputValue<("trialing" | "active" | "paused" | "past_due" | "canceled" | "incomplete" | "scheduled")
        | readonly ("trialing" | "active" | "paused" | "past_due" | "canceled" | "incomplete" | "scheduled")[]>;
    /**
     * Include related objects in the response. Supported expansions: default_payment_method,
     * purchases, receivables. Include the requested related resources using scoped batch reads for
     * this page. Each relationship requires its existing target read scopes. Expansion changes the
     * representation without changing pagination tokens. Limits: at most 10 unique expand paths
     * per request. [] enum: "default_payment_method", "purchases", "receivables". Value enum:
     * "default_payment_method", "purchases", "receivables". anyOf[1] (Value): Array of string. []
     * enum: "default_payment_method", "purchases", "receivables". anyOf[1][] (Value): string.
     * Value enum: "default_payment_method", "purchases", "receivables". anyOf[2] (Value): string.
     * Value enum: "default_payment_method", "purchases", "receivables".
     */
    "expand"?: InputValue<("default_payment_method" | "purchases" | "receivables")
        | readonly ("default_payment_method" | "purchases" | "receivables")[]>;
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
export type CustomersListTaxExemptionsParams = {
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
     * Filter by status. Omitted, the list leaves out archived rows; name archived to include them.
     * Values are trimmed and deduplicated in first-seen order; empty or unknown entries are
     * rejected. Values within this filter are ORed; separate filters are ANDed. [] enum:
     * "scheduled", "active", "expired", "archived". Value enum: "scheduled", "active", "expired",
     * "archived". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "scheduled", "active",
     * "expired", "archived". anyOf[1][] (Value): string. Value enum: "scheduled", "active",
     * "expired", "archived". anyOf[2] (Value): string. Value enum: "scheduled", "active",
     * "expired", "archived".
     */
    "status"?: InputValue<("scheduled" | "active" | "expired" | "archived")
        | readonly ("scheduled" | "active" | "expired" | "archived")[]>;
};
export type CustomersRevokeSessionsParams = {};
export type CustomersUpdateAddressParams = (InputValue<UpdateCustomerAddressRequestInput>)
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
export type CustomersUpdateParams = (InputValue<UpdateCustomerRequestInput>)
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
export type CustomersUpdateTaxExemptionParams = (UpdateCustomerTaxExemptionRequestInput);
/** The request body for: Decide return inspection line item. */
export type DecideReturnInspectionLineItemRequest = {
    /**
     * Why the units were accepted or rejected after review. Value enum: "inspection_result",
     * "return_policy", "manual_review", "other".
     */
    "acceptance_decision_reason": "inspection_result" | "return_policy" | "manual_review" | "other" | (string & {});
    /** Detail about `acceptance_decision_reason`. minLength: 1. */
    "acceptance_decision_reason_message"?: string;
    /**
     * Whether the inspected units were accepted, rejected, or need a merchant's decision. Value
     * enum: "accepted", "rejected".
     */
    "acceptance_status": "accepted" | "rejected" | (string & {});
    /**
     * Optional version of the return inspection. A stale value returns VERSION_CONFLICT with the
     * inspection ID and its current version. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
};
/** The request body for: Decide return inspection line item. */
export type DecideReturnInspectionLineItemRequestInput = {
    /**
     * Why the units were accepted or rejected after review. Value enum: "inspection_result",
     * "return_policy", "manual_review", "other".
     */
    "acceptance_decision_reason": "inspection_result" | "return_policy" | "manual_review" | "other";
    /** Detail about `acceptance_decision_reason`. minLength: 1. */
    "acceptance_decision_reason_message"?: string;
    /**
     * Whether the inspected units were accepted, rejected, or need a merchant's decision. Value
     * enum: "accepted", "rejected".
     */
    "acceptance_status": "accepted" | "rejected";
    /**
     * Optional version of the return inspection. A stale value returns VERSION_CONFLICT with the
     * inspection ID and its current version. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
};
export type DecideReturnInspectionLineItemResponse = GetReturnInspectionResponse;
/** The request body for: Decide return. */
export type DecideReturnRequest = {
    /**
     * Omit to use the mode shared by all pinned policies that set completion_mode, or automatic
     * when no pinned policy sets one. Conflicting pinned policy modes return 400 naming
     * completion_mode only when completion_mode is omitted. An explicit manual or automatic value
     * is used as sent. Value enum: "manual", "automatic".
     */
    "completion_mode"?: "manual" | "automatic" | (string & {});
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * One decision for each line. minItems: 1. [] (Value): {@link ReturnLineDecision}. Start from
     * the pinned policy proposal recomputed for approved_quantity when the line has a policy
     * evaluation and the proposal can be built. Otherwise start with return_required_quantity
     * equal to approved_quantity, allowed_resolution_types containing refund, exchange,
     * replacement, no_monetary_action, and store_credit in that order regardless of whether the
     * original payment is refundable, no automatic_resolution_type, is_inspection_required false,
     * and no receiving_location_id. Each supplied field replaces its starting value;
     * allowed_resolution_types replaces the whole list. Omit automatic_resolution_type to keep its
     * starting value, or send null to resolve manually. Then fill an omitted release_timing with
     * after_inspection when merchandise is required and inspection is required, after_receipt when
     * merchandise is required without inspection, or after_approval when no merchandise is
     * required. Validate the merged decision for quantity bounds, allowed resolution types, and
     * reachable timing and inspection requirements. A pinned policy always requires
     * override_reason when approved_quantity exceeds evaluated eligible_quantity, even when no
     * proposal can be built. With a pinned policy but no proposal, other decision fields use these
     * defaults and override_reason is otherwise optional. Example:
     * {"approved_quantity":1,"receiving_location_id":"loc_01KEZF7C005QW6QDMVP0P473FZ","return_line_item_id":"retli_01KEZF7C001NHF6JPD83VD0MRK"}.
     */
    "line_items": Array<ReturnLineDecision>;
};
/** The request body for: Decide return. */
export type DecideReturnRequestInput = {
    /**
     * Omit to use the mode shared by all pinned policies that set completion_mode, or automatic
     * when no pinned policy sets one. Conflicting pinned policy modes return 400 naming
     * completion_mode only when completion_mode is omitted. An explicit manual or automatic value
     * is used as sent. Value enum: "manual", "automatic".
     */
    "completion_mode"?: "manual" | "automatic";
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * One decision for each line. minItems: 1. [] (Value): {@link ReturnLineDecisionInput}. Start
     * from the pinned policy proposal recomputed for approved_quantity when the line has a policy
     * evaluation and the proposal can be built. Otherwise start with return_required_quantity
     * equal to approved_quantity, allowed_resolution_types containing refund, exchange,
     * replacement, no_monetary_action, and store_credit in that order regardless of whether the
     * original payment is refundable, no automatic_resolution_type, is_inspection_required false,
     * and no receiving_location_id. Each supplied field replaces its starting value;
     * allowed_resolution_types replaces the whole list. Omit automatic_resolution_type to keep its
     * starting value, or send null to resolve manually. Then fill an omitted release_timing with
     * after_inspection when merchandise is required and inspection is required, after_receipt when
     * merchandise is required without inspection, or after_approval when no merchandise is
     * required. Validate the merged decision for quantity bounds, allowed resolution types, and
     * reachable timing and inspection requirements. A pinned policy always requires
     * override_reason when approved_quantity exceeds evaluated eligible_quantity, even when no
     * proposal can be built. With a pinned policy but no proposal, other decision fields use these
     * defaults and override_reason is otherwise optional. Example:
     * {"approved_quantity":1,"receiving_location_id":"loc_01KEZF7C005QW6QDMVP0P473FZ","return_line_item_id":"retli_01KEZF7C001NHF6JPD83VD0MRK"}.
     */
    "line_items": Array<ReturnLineDecisionInput>;
};
export type DecideReturnResponse = GetReturnResponse;
/** The request body for: Decline a payment review. */
export type DeclinePaymentReviewRequest = {
    /**
     * Add the payment's card fingerprint, email and IP address to Flint's default block lists, so
     * later payments with any of them are blocked. Values the payment didn't have are skipped.
     * Defaults to false. Default: false.
     */
    "add_to_block_lists"?: boolean;
};
/** The request body for: Decline a payment review. */
export type DeclinePaymentReviewRequestInput = DeclinePaymentReviewRequest;
/**
 * A promotion accepted at subscription signup for the subscription's first charged cycle. It does
 * not discount the signup order.
 */
export type DeferredPromotion = {
    /** Name the buyer sees for the promotion, fixed when it was accepted at signup. */
    "customer_facing_name": string;
    /**
     * ID of this order's deferred promotion. Starts with dp_. Send it in deferred_promotion_ids to
     * POST /v1/orders/{order_id}/discounts/remove to remove the promotion before payment. Example:
     * "dp_01KEZF7C00AZMP1PY1ER7CQ4SA".
     */
    "deferred_promotion_id": string;
    /** Promotion code accepted at signup. Null when the promotion was applied by ID. */
    "promotion_code": string | null;
    /**
     * ID of the promotion accepted for the subscription. Example:
     * "promo_01KEZF7C00E1JAV4M413D9DE1P".
     */
    "promotion_id": string;
};
export type DeferredPromotionPreviousAttributes = {
    /**
     * Name the buyer sees for the promotion, fixed when it was accepted at signup. anyOf[1]
     * (Value): string. Name the buyer sees for the promotion, fixed when it was accepted at
     * signup. anyOf[2] (Value): null.
     */
    "customer_facing_name"?: ((string) | (null));
    /**
     * ID of this order's deferred promotion. Starts with dp_. Send it in deferred_promotion_ids to
     * POST /v1/orders/{order_id}/discounts/remove to remove the promotion before payment. anyOf[1]
     * (Value): string. ID of this order's deferred promotion. Starts with dp_. Send it in
     * deferred_promotion_ids to POST /v1/orders/{order_id}/discounts/remove to remove the
     * promotion before payment. Example: "dp_01KEZF7C00AZMP1PY1ER7CQ4SA". anyOf[2] (Value): null.
     */
    "deferred_promotion_id"?: ((string) | (null));
    /**
     * Promotion code accepted at signup. Null when the promotion was applied by ID. anyOf[1]
     * (Value): string. Promotion code accepted at signup. Null when the promotion was applied by
     * ID. anyOf[2] (Value): null.
     */
    "promotion_code"?: ((string) | (null));
    /**
     * ID of the promotion accepted for the subscription. anyOf[1] (Value): string. ID of the
     * promotion accepted for the subscription. Example: "promo_01KEZF7C00E1JAV4M413D9DE1P".
     * anyOf[2] (Value): null.
     */
    "promotion_id"?: ((string) | (null));
};
export type DeleteReturnLineItemResponse = GetReturnResponse;
export type DeleteReturnPolicyResponse = GetReturnPolicyResponse;
export type DeleteReturnReasonResponse = GetReturnReasonResponse;
/**
 * An address verification result for a delivery address or buyer location. `suggested_address` may
 * offer a correction.
 */
export type DeliveryAddressAdvisoryResource = {
    /** Which address the advisory is about. Value enum: "destination_address", "buyer_location". */
    "role": "destination_address" | "buyer_location" | (string & {});
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified. A postal address. Every address has country. Addresses Flint checked as complete
     * (customer and saved addresses, merchant, location, invoice, order delivery destination, tax
     * identity, fulfillment recipient and pickup addresses) always have line1 and city, and US
     * ones always have state and postal_code. Delivery quote destinations, buyer locations and
     * postal-code tax locations hold only what was provided, such as postal_code and country.
     */
    "suggested_address"?: Address;
    /** How far address verification got. Value enum: "needs_review", "unverifiable". */
    "verification_state": "needs_review" | "unverifiable" | (string & {});
};
export type DeliveryAddressAdvisoryResourcePreviousAttributes = {
    /**
     * Which address the advisory is about. Value enum: "destination_address", "buyer_location".
     * anyOf[1] (Value): string. Which address the advisory is about. Value enum:
     * "destination_address", "buyer_location". anyOf[2] (Value): null.
     */
    "role"?: (("destination_address" | "buyer_location" | (string & {})) | (null));
    /**
     * Omitted for a checkout session credential that doesn't act for the customer the buyer
     * verified. anyOf[1] (Value): {@link AddressPreviousAttributes}. anyOf[2] (Value): null.
     */
    "suggested_address"?: ((AddressPreviousAttributes) | (null));
    /**
     * How far address verification got. Value enum: "needs_review", "unverifiable". anyOf[1]
     * (Value): string. How far address verification got. Value enum: "needs_review",
     * "unverifiable". anyOf[2] (Value): null.
     */
    "verification_state"?: (("needs_review" | "unverifiable" | (string & {})) | (null));
};
/**
 * A partial address for delivery quotes, previews, and buyer locations. Country is required when
 * any member is present.
 */
export type DeliveryAddressRequest = ({
    /**
     * Use one line without line breaks, control characters, or Unicode bidirectional embedding,
     * override, or isolate characters. minLength: 1. maxLength: 100.
     */
    "city"?: string;
    /**
     * ISO 3166-1 alpha-2 country code. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Example:
     * "US".
     */
    "country"?: string;
    /**
     * Use one line without line breaks, control characters, or Unicode bidirectional embedding,
     * override, or isolate characters. minLength: 1. maxLength: 255.
     */
    "line1"?: string;
    /**
     * Use one line without line breaks, control characters, or Unicode bidirectional embedding,
     * override, or isolate characters. minLength: 1. maxLength: 255.
     */
    "line2"?: string;
    /**
     * Use one line without line breaks, control characters, or Unicode bidirectional embedding,
     * override, or isolate characters. minLength: 1. maxLength: 20.
     */
    "postal_code"?: string;
    /**
     * State, province, or region. Use one line without line breaks, control characters, or Unicode
     * bidirectional embedding, override, or isolate characters. State conditions read it as a
     * subdivision of the address's country: send its code with or without the country prefix, such
     * as NY or US-NY. In the US and Canada, the English name, such as New York, also matches. US
     * addresses also accept the USPS military codes AA, AE, and AP. If the address country is
     * listed by a state condition but state names no subdivision of that country, the condition
     * cannot be decided: the method or rate is left out as cannot_calculate (invalid_buyer_input).
     * minLength: 1. maxLength: 100.
     */
    "state"?: string;
});
/**
 * A partial address for delivery quotes, previews, and buyer locations. Country is required when
 * any member is present.
 */
export type DeliveryAddressRequestInput = DeliveryAddressRequest;
/**
 * The estimated arrival date range for a delivery option, as calendar dates in the option's
 * timezone.
 */
export type DeliveryArrivalEstimate = {
    /**
     * Calendar date in the option timezone. Do not parse it as a UTC timestamp. Format: date.
     * Example: "2026-08-02".
     */
    "earliest_date": string;
    /**
     * Calendar date in the option timezone. Do not parse it as a UTC timestamp. Format: date.
     * Example: "2026-08-02".
     */
    "latest_date": string;
    /** Uses an IANA time zone name. */
    "timezone": string;
};
export type DeliveryArrivalEstimatePreviousAttributes = {
    /**
     * Calendar date in the option timezone. Do not parse it as a UTC timestamp. anyOf[1] (Value):
     * string. Calendar date in the option timezone. Do not parse it as a UTC timestamp. Format:
     * date. Example: "2026-08-02". anyOf[2] (Value): null.
     */
    "earliest_date"?: ((string) | (null));
    /**
     * Calendar date in the option timezone. Do not parse it as a UTC timestamp. anyOf[1] (Value):
     * string. Calendar date in the option timezone. Do not parse it as a UTC timestamp. Format:
     * date. Example: "2026-08-02". anyOf[2] (Value): null.
     */
    "latest_date"?: ((string) | (null));
    /**
     * Uses an IANA time zone name. anyOf[1] (Value): string. Uses an IANA time zone name. anyOf[2]
     * (Value): null.
     */
    "timezone"?: ((string) | (null));
};
/**
 * When a delivery method can be scheduled: weekly intervals, blackout intervals, lead time, and
 * how far ahead a buyer can book.
 */
export type DeliveryAvailability = {
    /**
     * Local date-time spans in which no window is offered. [] (Value): {@link
     * DeliveryBlackoutInterval}. A local start and end time during which a delivery schedule
     * offers no windows.
     */
    "blackout_intervals"?: Array<DeliveryBlackoutInterval>;
    /**
     * Which of the two instants a local time means when a clock change makes it happen twice.
     * Defaults to `earlier`. Default: "earlier". Value enum: "earlier", "later".
     */
    "dst_disambiguation"?: "earlier" | "later" | (string & {});
    /** How many days ahead windows are offered, from 1 to 365. */
    "maximum_scheduling_horizon_days": number;
    /**
     * Notice the merchant needs before a window starts, in seconds. A buyer can choose a window
     * until this long before it starts. Quotes offer only windows that can still be chosen, so a
     * window already under way is not offered. Format: int64.
     */
    "preparation_lead_time_seconds": number;
    /**
     * Minute of the day, from 0 to 1439 in the schedule's timezone, after which today's windows
     * are no longer offered. Omit it to apply no cutoff.
     */
    "same_day_cutoff_minute"?: number;
    /** Uses an IANA time zone name. minLength: 1. */
    "timezone": string;
    /**
     * One to 100 weekly spans in which windows are offered. They cannot overlap. [] (Value):
     * {@link DeliveryWeeklyInterval}. A recurring weekly span, from a start weekday and minute to
     * an end weekday and minute, used in a delivery method's availability schedule.
     */
    "weekly_intervals": Array<DeliveryWeeklyInterval>;
};
export type DeliveryAvailabilityPreviousAttributes = {
    /**
     * Local date-time spans in which no window is offered. anyOf[1] (Value): Array of {@link
     * DeliveryBlackoutIntervalPreviousAttributes}. Local date-time spans in which no window is
     * offered. anyOf[1][] (Value): {@link DeliveryBlackoutIntervalPreviousAttributes}. anyOf[2]
     * (Value): null.
     */
    "blackout_intervals"?: ((Array<DeliveryBlackoutIntervalPreviousAttributes>) | (null));
    /**
     * Which of the two instants a local time means when a clock change makes it happen twice.
     * Defaults to `earlier`. Value enum: "earlier", "later". anyOf[1] (Value): string. Which of
     * the two instants a local time means when a clock change makes it happen twice. Defaults to
     * `earlier`. Default: "earlier". Value enum: "earlier", "later". anyOf[2] (Value): null.
     */
    "dst_disambiguation"?: (("earlier" | "later" | (string & {})) | (null));
    /**
     * How many days ahead windows are offered, from 1 to 365. anyOf[1] (Value): integer. How many
     * days ahead windows are offered, from 1 to 365. anyOf[2] (Value): null.
     */
    "maximum_scheduling_horizon_days"?: ((number) | (null));
    /**
     * Notice the merchant needs before a window starts, in seconds. A buyer can choose a window
     * until this long before it starts. Quotes offer only windows that can still be chosen, so a
     * window already under way is not offered. anyOf[1] (Value): integer. Notice the merchant
     * needs before a window starts, in seconds. A buyer can choose a window until this long before
     * it starts. Quotes offer only windows that can still be chosen, so a window already under way
     * is not offered. Format: int64. anyOf[2] (Value): null.
     */
    "preparation_lead_time_seconds"?: ((number) | (null));
    /**
     * Minute of the day, from 0 to 1439 in the schedule's timezone, after which today's windows
     * are no longer offered. Omit it to apply no cutoff. anyOf[1] (Value): integer. Minute of the
     * day, from 0 to 1439 in the schedule's timezone, after which today's windows are no longer
     * offered. Omit it to apply no cutoff. anyOf[2] (Value): null.
     */
    "same_day_cutoff_minute"?: ((number) | (null));
    /**
     * Uses an IANA time zone name. anyOf[1] (Value): string. Uses an IANA time zone name.
     * minLength: 1. anyOf[2] (Value): null.
     */
    "timezone"?: ((string) | (null));
    /**
     * One to 100 weekly spans in which windows are offered. They cannot overlap. anyOf[1] (Value):
     * Array of {@link DeliveryWeeklyIntervalPreviousAttributes}. One to 100 weekly spans in which
     * windows are offered. They cannot overlap. anyOf[1][] (Value): {@link
     * DeliveryWeeklyIntervalPreviousAttributes}. anyOf[2] (Value): null.
     */
    "weekly_intervals"?: ((Array<DeliveryWeeklyIntervalPreviousAttributes>) | (null));
};
/**
 * When a delivery method can be scheduled: weekly intervals, blackout intervals, lead time, and
 * how far ahead a buyer can book.
 */
export type DeliveryAvailabilityRequestInput = {
    /**
     * Local date-time spans in which no window is offered. [] (Value): {@link
     * DeliveryBlackoutIntervalRequestInput}. A local start and end time during which a delivery
     * schedule offers no windows.
     */
    "blackout_intervals"?: Array<DeliveryBlackoutIntervalRequestInput>;
    /**
     * Which of the two instants a local time means when a clock change makes it happen twice.
     * Defaults to `earlier`. Default: "earlier". Value enum: "earlier", "later".
     */
    "dst_disambiguation"?: "earlier" | "later";
    /** How many days ahead windows are offered, from 1 to 365. */
    "maximum_scheduling_horizon_days": number;
    /**
     * Notice the merchant needs before a window starts, in seconds. A buyer can choose a window
     * until this long before it starts. Quotes offer only windows that can still be chosen, so a
     * window already under way is not offered. Format: int64.
     */
    "preparation_lead_time_seconds": number;
    /**
     * Minute of the day, from 0 to 1439 in the schedule's timezone, after which today's windows
     * are no longer offered. Omit it to apply no cutoff.
     */
    "same_day_cutoff_minute"?: number;
    /** Uses an IANA time zone name. minLength: 1. */
    "timezone": string;
    /**
     * One to 100 weekly spans in which windows are offered. They cannot overlap. [] (Value):
     * {@link DeliveryWeeklyIntervalRequestInput}. A recurring weekly span, from a start weekday
     * and minute to an end weekday and minute, used in a delivery method's availability schedule.
     */
    "weekly_intervals": Array<DeliveryWeeklyIntervalRequestInput>;
};
/** A local start and end time during which a delivery schedule offers no windows. */
export type DeliveryBlackoutInterval = {
    /**
     * Local date and time the blackout ends, as `YYYY-MM-DDTHH:MM:SS` in the schedule's timezone.
     * minLength: 1.
     */
    "end_local": string;
    /**
     * Local date and time the blackout starts, as `YYYY-MM-DDTHH:MM:SS` in the schedule's
     * timezone. minLength: 1.
     */
    "start_local": string;
};
export type DeliveryBlackoutIntervalPreviousAttributes = {
    /**
     * Local date and time the blackout ends, as `YYYY-MM-DDTHH:MM:SS` in the schedule's timezone.
     * anyOf[1] (Value): string. Local date and time the blackout ends, as `YYYY-MM-DDTHH:MM:SS` in
     * the schedule's timezone. minLength: 1. anyOf[2] (Value): null.
     */
    "end_local"?: ((string) | (null));
    /**
     * Local date and time the blackout starts, as `YYYY-MM-DDTHH:MM:SS` in the schedule's
     * timezone. anyOf[1] (Value): string. Local date and time the blackout starts, as
     * `YYYY-MM-DDTHH:MM:SS` in the schedule's timezone. minLength: 1. anyOf[2] (Value): null.
     */
    "start_local"?: ((string) | (null));
};
/** A local start and end time during which a delivery schedule offers no windows. */
export type DeliveryBlackoutIntervalRequestInput = DeliveryBlackoutInterval;
/** A minimum and maximum number of business days, used in transit time estimates. */
export type DeliveryBusinessDayRange = {
    /** Most business days, from `minimum` to 365. */
    "maximum": number;
    /** Fewest business days, from 0. */
    "minimum": number;
};
export type DeliveryBusinessDayRangePreviousAttributes = {
    /**
     * Most business days, from `minimum` to 365. anyOf[1] (Value): integer. Most business days,
     * from `minimum` to 365. anyOf[2] (Value): null.
     */
    "maximum"?: ((number) | (null));
    /**
     * Fewest business days, from 0. anyOf[1] (Value): integer. Fewest business days, from 0.
     * anyOf[2] (Value): null.
     */
    "minimum"?: ((number) | (null));
};
/** A minimum and maximum number of business days, used in transit time estimates. */
export type DeliveryBusinessDayRangeRequestInput = DeliveryBusinessDayRange;
/** The `address` variant of `DeliveryBuyerLocationInput`. */
export type DeliveryBuyerLocationInputAddress = ({
    /**
     * The buyer location as an address. Set only when `type` is `address`. A partial address for
     * delivery quotes, previews, and buyer locations. Country is required when any member is
     * present.
     */
    "address": DeliveryAddressRequest;
    /**
     * The buyer location as a coordinate. Set only when `type` is `coordinate`. A latitude and
     * longitude.
     */
    "coordinate"?: LocationCoordinate;
    /** Whether the buyer location is an address or a coordinate. Value enum: "address". */
    "type": "address" | (string & {});
})
    & (({
    /** Whether the buyer location is an address or a coordinate. Value enum: "address". */
    "type": unknown;
    /**
     * The buyer location as an address. Set only when `type` is `address`. A partial address for
     * delivery quotes, previews, and buyer locations. Country is required when any member is
     * present.
     */
    "address": DeliveryAddressRequest;
}));
/** The `address` variant of `DeliveryBuyerLocationInput`. */
export type DeliveryBuyerLocationInputAddressInput = ({
    /**
     * The buyer location as an address. Set only when `type` is `address`. A partial address for
     * delivery quotes, previews, and buyer locations. Country is required when any member is
     * present.
     */
    "address": DeliveryAddressRequestInput;
    /**
     * The buyer location as a coordinate. Set only when `type` is `coordinate`. A latitude and
     * longitude.
     */
    "coordinate"?: DeliveryCoordinateRequestInput;
    /** Whether the buyer location is an address or a coordinate. Value enum: "address". */
    "type": "address";
})
    & (({
    /** Whether the buyer location is an address or a coordinate. Value enum: "address". */
    "type": ("address") & ("address");
    /**
     * The buyer location as an address. Set only when `type` is `address`. A partial address for
     * delivery quotes, previews, and buyer locations. Country is required when any member is
     * present.
     */
    "address": DeliveryAddressRequestInput;
})
    & ({
    "coordinate"?: never;
}));
/** The `coordinate` variant of `DeliveryBuyerLocationInput`. */
export type DeliveryBuyerLocationInputCoordinate = ({
    /**
     * The buyer location as an address. Set only when `type` is `address`. A partial address for
     * delivery quotes, previews, and buyer locations. Country is required when any member is
     * present.
     */
    "address"?: DeliveryAddressRequest;
    /**
     * The buyer location as a coordinate. Set only when `type` is `coordinate`. A latitude and
     * longitude.
     */
    "coordinate": LocationCoordinate;
    /** Whether the buyer location is an address or a coordinate. Value enum: "coordinate". */
    "type": "coordinate" | (string & {});
})
    & (({
    /** Whether the buyer location is an address or a coordinate. Value enum: "coordinate". */
    "type": unknown;
    /**
     * The buyer location as a coordinate. Set only when `type` is `coordinate`. A latitude and
     * longitude.
     */
    "coordinate": LocationCoordinate;
}));
/** The `coordinate` variant of `DeliveryBuyerLocationInput`. */
export type DeliveryBuyerLocationInputCoordinateInput = ({
    /**
     * The buyer location as an address. Set only when `type` is `address`. A partial address for
     * delivery quotes, previews, and buyer locations. Country is required when any member is
     * present.
     */
    "address"?: DeliveryAddressRequestInput;
    /**
     * The buyer location as a coordinate. Set only when `type` is `coordinate`. A latitude and
     * longitude.
     */
    "coordinate": DeliveryCoordinateRequestInput;
    /** Whether the buyer location is an address or a coordinate. Value enum: "coordinate". */
    "type": "coordinate";
})
    & (({
    /** Whether the buyer location is an address or a coordinate. Value enum: "coordinate". */
    "type": ("coordinate") & ("coordinate");
    /**
     * The buyer location as a coordinate. Set only when `type` is `coordinate`. A latitude and
     * longitude.
     */
    "coordinate": DeliveryCoordinateRequestInput;
})
    & ({
    "address"?: never;
}));
/**
 * The buyer's location for pickup or local delivery, supplied as an address or a coordinate,
 * chosen by `type`.
 */
export type DeliveryBuyerLocationRequest = ({
    /**
     * The buyer location as an address. Set only when `type` is `address`. A partial address for
     * delivery quotes, previews, and buyer locations. Country is required when any member is
     * present.
     */
    "address"?: DeliveryAddressRequest;
    /**
     * The buyer location as a coordinate. Set only when `type` is `coordinate`. A latitude and
     * longitude.
     */
    "coordinate"?: LocationCoordinate;
    /**
     * Whether the buyer location is an address or a coordinate. Value enum: "address",
     * "coordinate".
     */
    "type": "address" | "coordinate" | (string & {});
})
    & ((Exclude<DeliveryBuyerLocationInputAddress & object, readonly unknown[]>)
    | (Exclude<DeliveryBuyerLocationInputCoordinate & object, readonly unknown[]>)
    | (Record<string, unknown>));
/**
 * The buyer's location for pickup or local delivery, supplied as an address or a coordinate,
 * chosen by `type`.
 */
export type DeliveryBuyerLocationRequestInput = ({
    /**
     * The buyer location as an address. Set only when `type` is `address`. A partial address for
     * delivery quotes, previews, and buyer locations. Country is required when any member is
     * present.
     */
    "address"?: DeliveryAddressRequestInput;
    /**
     * The buyer location as a coordinate. Set only when `type` is `coordinate`. A latitude and
     * longitude.
     */
    "coordinate"?: DeliveryCoordinateRequestInput;
    /**
     * Whether the buyer location is an address or a coordinate. Value enum: "address",
     * "coordinate".
     */
    "type": "address" | "coordinate";
})
    & ((Exclude<DeliveryBuyerLocationInputAddressInput & object, readonly unknown[]>)
    | (Exclude<DeliveryBuyerLocationInputCoordinateInput & object, readonly unknown[]>));
/** The normalized buyer address or coordinate used for this quote. */
export type DeliveryBuyerLocationResource = ({
    /**
     * The buyer location as an address. Set only when `type` is `address`. A postal address. Every
     * address has country. Addresses Flint checked as complete (customer and saved addresses,
     * merchant, location, invoice, order delivery destination, tax identity, fulfillment recipient
     * and pickup addresses) always have line1 and city, and US ones always have state and
     * postal_code. Delivery quote destinations, buyer locations and postal-code tax locations hold
     * only what was provided, such as postal_code and country.
     */
    "address"?: Address;
    /**
     * The buyer location as a coordinate. Set only when `type` is `coordinate`. A latitude and
     * longitude.
     */
    "coordinate"?: LocationCoordinate;
    /**
     * Whether the buyer location is an address or a coordinate. Value enum: "address",
     * "coordinate".
     */
    "type": "address" | "coordinate" | (string & {});
})
    & ((Exclude<DeliveryBuyerLocationResourceAddress & object, readonly unknown[]>)
    | (Exclude<DeliveryBuyerLocationResourceCoordinate & object, readonly unknown[]>)
    | (Record<string, unknown>));
/** The normalized buyer address or coordinate used for this quote. */
export type DeliveryBuyerLocationResourceAddress = ({
    /**
     * The buyer location as an address. Set only when `type` is `address`. A postal address. Every
     * address has country. Addresses Flint checked as complete (customer and saved addresses,
     * merchant, location, invoice, order delivery destination, tax identity, fulfillment recipient
     * and pickup addresses) always have line1 and city, and US ones always have state and
     * postal_code. Delivery quote destinations, buyer locations and postal-code tax locations hold
     * only what was provided, such as postal_code and country.
     */
    "address": Address;
    /**
     * The buyer location as a coordinate. Set only when `type` is `coordinate`. A latitude and
     * longitude.
     */
    "coordinate"?: LocationCoordinate;
    /** Whether the buyer location is an address or a coordinate. Value enum: "address". */
    "type": "address" | (string & {});
})
    & (({
    /** Whether the buyer location is an address or a coordinate. Value enum: "address". */
    "type": unknown;
    /**
     * The buyer location as an address. Set only when `type` is `address`. A postal address. Every
     * address has country. Addresses Flint checked as complete (customer and saved addresses,
     * merchant, location, invoice, order delivery destination, tax identity, fulfillment recipient
     * and pickup addresses) always have line1 and city, and US ones always have state and
     * postal_code. Delivery quote destinations, buyer locations and postal-code tax locations hold
     * only what was provided, such as postal_code and country.
     */
    "address": Address;
}));
export type DeliveryBuyerLocationResourceAddressPreviousAttributes = ({
    /**
     * The buyer location as an address. Set only when `type` is `address`. anyOf[1] (Value):
     * {@link AddressPreviousAttributes}. anyOf[2] (Value): null.
     */
    "address"?: ((AddressPreviousAttributes) | (null));
    /**
     * The buyer location as a coordinate. Set only when `type` is `coordinate`. anyOf[1] (Value):
     * {@link DeliveryCoordinateRequestPreviousAttributes}. anyOf[2] (Value): null.
     */
    "coordinate"?: ((DeliveryCoordinateRequestPreviousAttributes) | (null));
    /**
     * Whether the buyer location is an address or a coordinate. Value enum: "address". anyOf[1]
     * (Value): string. Whether the buyer location is an address or a coordinate. Value enum:
     * "address". anyOf[2] (Value): null.
     */
    "type"?: (("address" | (string & {})) | (null));
})
    & ({
    /**
     * Whether the buyer location is an address or a coordinate. Value enum: "address". anyOf[1]
     * (Value): any. Whether the buyer location is an address or a coordinate. Value enum:
     * "address". anyOf[2] (Value): null.
     */
    "type"?: ((unknown) | (null) | (unknown));
});
