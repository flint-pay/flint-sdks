import type { InputValue, RequestOptions as RuntimeRequestOptions, CredentialProvider } from '../runtime.js';
import type { UpdateRefundRequestInput } from './types-84.js';
import type { GetReturnResolutionResponse, GetReturnResponse } from './types-30.js';
import type { ResponseMeta, ResolvedPaymentLinkCheckout, ResolvedShopCheckout } from './types-68.js';
import type {
    ConfigurationVersionRequestInput,
    CheckoutSubscriptionTermsRequest,
    CheckoutSubscriptionTermsRequestInput
} from './types-8.js';
import type {
    PublicDownload,
    PublicDownloadPreviousAttributes,
    PublicCatalogModifierRequest,
    PublicCatalogModifierRequestInput
} from './types-64.js';
import type { MerchantWebhookEnvelope } from './types-48.js';
import type { InventoryProvenanceRequest, InventoryProvenanceRequestInput } from './types-35.js';
import type { CreateReportRequestInput } from './types-14.js';
import type { AuthMode } from './types-1.js';
import type { Credentials } from './types-16.js';
import type { CreateDemoSessionRequestInput } from './types-10.js';
import type { SendOrderReceiptRequest } from './types-73.js';
import type { PaymentLinkResolvePrefillRequestInput } from './types-58.js';
export type RefundsUpdateParams = (InputValue<UpdateRefundRequestInput>)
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
 * Releases a merchant hold and restores the previous fulfillment status. An active payment hold
 * must lift first. Schedules and progress timestamps are preserved and no buyer notification is
 * sent.
 */
export type ReleaseFulfillmentHoldRequest = {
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
/**
 * Releases a merchant hold and restores the previous fulfillment status. An active payment hold
 * must lift first. Schedules and progress timestamps are preserved and no buyer notification is
 * sent.
 */
export type ReleaseFulfillmentHoldRequestInput = {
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
/**
 * Releases held or committed quantity back to available stock, for example when the buyer leaves
 * or you cancel after payment.
 */
export type ReleaseInventoryReservationRequest = {
    /**
     * Optional resource version the caller last read. Enforced when sent. Format: uint64. minimum:
     * 1.
     */
    "expected_version"?: number;
    /**
     * Reservation lines this action changes, each with a cumulative target. 1 to 100 lines.
     * minItems: 1. maxItems: 100. [] (Value): object and Alternative shapes (see declared
     * variants). [].inventory_reservation_line_id (Required): string. Reservation line this action
     * changes. minLength: 1. Example: "invrln_01KEZF7C002JCDA729XDSNWGY5".
     * [].target_released_from_committed_quantity (Optional): integer. Cumulative whole-number
     * quantity that should have reached this target. Format: int64. minimum: 0.
     * [].target_released_from_held_quantity (Optional): integer. Cumulative whole-number quantity
     * that should have reached this target. Format: int64. minimum: 0. [].anyOf[1] (Value): any.
     * [].anyOf[2] (Value): any.
     */
    "lines": Array<({
        /**
         * Reservation line this action changes. minLength: 1. Example:
         * "invrln_01KEZF7C002JCDA729XDSNWGY5".
         */
        "inventory_reservation_line_id": string;
        /**
         * Cumulative whole-number quantity that should have reached this target. Format: int64.
         * minimum: 0.
         */
        "target_released_from_committed_quantity"?: number;
        /**
         * Cumulative whole-number quantity that should have reached this target. Format: int64.
         * minimum: 0.
         */
        "target_released_from_held_quantity"?: number;
    })
        & (({
        /**
         * Cumulative whole-number quantity that should have reached this target. Format: int64.
         * minimum: 0.
         */
        "target_released_from_held_quantity": number;
    })
        | ({
        /**
         * Cumulative whole-number quantity that should have reached this target. Format: int64.
         * minimum: 0.
         */
        "target_released_from_committed_quantity": number;
    })
        | (Record<string, unknown>))>;
};
/**
 * Releases held or committed quantity back to available stock, for example when the buyer leaves
 * or you cancel after payment.
 */
export type ReleaseInventoryReservationRequestInput = {
    /**
     * Optional resource version the caller last read. Enforced when sent. Format: uint64. minimum:
     * 1.
     */
    "expected_version"?: number;
    /**
     * Reservation lines this action changes, each with a cumulative target. 1 to 100 lines.
     * minItems: 1. maxItems: 100. [] (Value): object and Alternative shapes (see declared
     * variants). [].inventory_reservation_line_id (Required): string. Reservation line this action
     * changes. minLength: 1. Example: "invrln_01KEZF7C002JCDA729XDSNWGY5".
     * [].target_released_from_committed_quantity (Optional): integer. Cumulative whole-number
     * quantity that should have reached this target. Format: int64. minimum: 0.
     * [].target_released_from_held_quantity (Optional): integer. Cumulative whole-number quantity
     * that should have reached this target. Format: int64. minimum: 0. [].anyOf[1] (Value): any.
     * [].anyOf[2] (Value): any.
     */
    "lines": Array<({
        /**
         * Reservation line this action changes. minLength: 1. Example:
         * "invrln_01KEZF7C002JCDA729XDSNWGY5".
         */
        "inventory_reservation_line_id": string;
        /**
         * Cumulative whole-number quantity that should have reached this target. Format: int64.
         * minimum: 0.
         */
        "target_released_from_committed_quantity"?: number;
        /**
         * Cumulative whole-number quantity that should have reached this target. Format: int64.
         * minimum: 0.
         */
        "target_released_from_held_quantity"?: number;
    })
        & (({
        /**
         * Cumulative whole-number quantity that should have reached this target. Format: int64.
         * minimum: 0.
         */
        "target_released_from_held_quantity": number;
    })
        | ({
        /**
         * Cumulative whole-number quantity that should have reached this target. Format: int64.
         * minimum: 0.
         */
        "target_released_from_committed_quantity": number;
    }))>;
};
/** The request body for: Release a license key activation. */
export type ReleaseLicenseKeyActivationRequest = {
    /**
     * The activation's full license key. Without a merchant credential, send it with product_ids.
     * minLength: 1.
     */
    "key"?: string;
    /**
     * The products this app accepts. Without a merchant credential, send this array with key to
     * prove you hold the license. minItems: 1. maxItems: 20. uniqueItems: true. [] (Value):
     * string. minLength: 1. pattern: ^prod_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "prod_01KEZF7C00BVSHCNWVH528HB66".
     */
    "product_ids"?: Array<string>;
};
/** The request body for: Release a license key activation. */
export type ReleaseLicenseKeyActivationRequestInput = ReleaseLicenseKeyActivationRequest;
/** The request body for: Release return resolution. */
export type ReleaseReturnResolutionRequest = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Why the resolution is being released. Value enum: "merchant_approved", "exception_resolved",
     * "other".
     */
    "reason": "merchant_approved" | "exception_resolved" | "other" | (string & {});
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
/** The request body for: Release return resolution. */
export type ReleaseReturnResolutionRequestInput = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Why the resolution is being released. Value enum: "merchant_approved", "exception_resolved",
     * "other".
     */
    "reason": "merchant_approved" | "exception_resolved" | "other";
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
export type ReleaseReturnResolutionResponse = GetReturnResolutionResponse;
/**
 * An email remembered after a checkout code. This identity never opens saved cards; the buyer must
 * confirm another code. Ended identities are not found. Tokens work only at the business and in
 * the live or sandbox environment that received them.
 */
export type RememberedBuyer = {
    /**
     * Lookup only: how recognition would send a code at this checkout, without considering caps.
     * Null when the checkout cannot request a code or has nothing saved to open. Value enum:
     * "email", "sms", null.
     */
    "code_channel": "email" | "sms" | null | (string & {}) | null;
    /**
     * When the buyer was first remembered on this device. Format: date-time. Example:
     * "2026-08-02T16:00:00Z".
     */
    "created_at": string;
    /** Always masked to the first character and domain, such as m•••@gmail.com. */
    "email": string;
    /**
     * 90 days after the last confirmed code. Lookups and code requests do not renew it. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "expires_at": string;
    /**
     * When a code was last confirmed on the device or requested from it. Format: date-time.
     * Example: "2026-08-02T16:00:00Z".
     */
    "last_used_at": string;
    /**
     * ID of the remembered identity. Token replacement keeps this ID. Example:
     * "rbuy_01KEZF7C006G3NNTKE2C2ZTVM0".
     */
    "remembered_buyer_id": string;
    /**
     * Contains revoke while the identity works; empty in a revoke response. [] enum: "revoke". []
     * (Value): string. Value enum: "revoke".
     */
    "supported_actions": Array<"revoke" | (string & {})>;
};
/** A response containing `RememberedBuyer` data. */
export type RememberedBuyerResponse = {
    /**
     * Resource, collection, or operation result returned by this request. An email remembered
     * after a checkout code. This identity never opens saved cards; the buyer must confirm another
     * code. Ended identities are not found. Tokens work only at the business and in the live or
     * sandbox environment that received them.
     */
    "data": RememberedBuyer;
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
 * An identity token held by this checkout's backend. A token identifies the buyer and never
 * authorizes saved cards.
 */
export type RememberedBuyerTokenRequest = {
    /**
     * Token returned by a successful confirmation with remember_buyer. Send it only in the body.
     * minLength: 47. maxLength: 47. pattern: ^rbt_[A-Za-z0-9_-]{43}$.
     */
    "remembered_buyer_token": string;
};
/**
 * An identity token held by this checkout's backend. A token identifies the buyer and never
 * authorizes saved cards.
 */
export type RememberedBuyerTokenRequestInput = RememberedBuyerTokenRequest;
export type RememberedBuyersLookupParams = (InputValue<RememberedBuyerTokenRequestInput>);
export type RememberedBuyersRevokeParams = RememberedBuyersLookupParams;
/**
 * Removes pending order discounts or promotions deferred to subscription billing. Send at least
 * one ID across order_discount_ids and deferred_promotion_ids.
 */
export type RemoveDiscountsRequest = ({
    /**
     * IDs from the order's deferred_promotions to remove before payment. May be omitted or empty
     * when order_discount_ids contains an ID. [] (Value): string. minLength: 1. Example:
     * "dp_01KEZF7C00KR2DPPXEHRHG12N7".
     */
    "deferred_promotion_ids"?: Array<string>;
    /**
     * Optional order version from the last order read. The mutation fails if the order changed.
     * Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * IDs from the order's discounts to remove. May be omitted or empty when
     * deferred_promotion_ids contains an ID. [] (Value): string. minLength: 1. Example:
     * "ad_01KEZF7C00T30DH97GR0A9BF31".
     */
    "order_discount_ids"?: Array<string>;
})
    & (({
    /** IDs of the order discounts to remove. minItems: 1. */
    "order_discount_ids": unknown;
})
    | ({
    /**
     * IDs from the order's deferred_promotions to remove before payment. May be omitted or empty
     * when order_discount_ids contains an ID. minItems: 1.
     */
    "deferred_promotion_ids": unknown;
})
    | (Record<string, unknown>));
/**
 * Removes pending order discounts or promotions deferred to subscription billing. Send at least
 * one ID across order_discount_ids and deferred_promotion_ids.
 */
export type RemoveDiscountsRequestInput = ({
    /**
     * IDs from the order's deferred_promotions to remove before payment. May be omitted or empty
     * when order_discount_ids contains an ID. [] (Value): string. minLength: 1. Example:
     * "dp_01KEZF7C00KR2DPPXEHRHG12N7".
     */
    "deferred_promotion_ids"?: Array<string>;
    /**
     * Optional order version from the last order read. The mutation fails if the order changed.
     * Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * IDs from the order's discounts to remove. May be omitted or empty when
     * deferred_promotion_ids contains an ID. [] (Value): string. minLength: 1. Example:
     * "ad_01KEZF7C00T30DH97GR0A9BF31".
     */
    "order_discount_ids"?: Array<string>;
})
    & (({
    /** IDs of the order discounts to remove. minItems: 1. */
    "order_discount_ids": unknown;
})
    | ({
    /**
     * IDs from the order's deferred_promotions to remove before payment. May be omitted or empty
     * when order_discount_ids contains an ID. minItems: 1.
     */
    "deferred_promotion_ids": unknown;
}));
/** The request body for: Remove keys from a license key pool. */
export type RemoveLicenseKeyPoolKeysRequest = (({
    /** Full key values from the recall list, in request order. minItems: 1. maxItems: 1000. [] (Value): string. A full key. After trimming surrounding whitespace, it must have 8 to 255 printable ASCII characters. minLength: 1. pattern: ^[	      -
    
       ]*[!-~][ -~]{6,253}[!-~][	      -
    
       ]*$. */
    "keys": Array<string>;
})
    | ({
    /**
     * Pool key IDs from the masked key list, in request order. minItems: 1. maxItems: 1000. []
     * (Value): string. minLength: 1. pattern: ^lkpk_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkpk_01KEZF7C004XWT0EAW2ZQGG93S".
     */
    "license_key_pool_key_ids": Array<string>;
})
    | (Record<string, unknown>));
/** The request body for: Remove keys from a license key pool. */
export type RemoveLicenseKeyPoolKeysRequestInput = (({
    /** Full key values from the recall list, in request order. minItems: 1. maxItems: 1000. [] (Value): string. A full key. After trimming surrounding whitespace, it must have 8 to 255 printable ASCII characters. minLength: 1. pattern: ^[	      -
    
       ]*[!-~][ -~]{6,253}[!-~][	      -
    
       ]*$. */
    "keys": Array<string>;
})
    | ({
    /**
     * Pool key IDs from the masked key list, in request order. minItems: 1. maxItems: 1000. []
     * (Value): string. minLength: 1. pattern: ^lkpk_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example:
     * "lkpk_01KEZF7C004XWT0EAW2ZQGG93S".
     */
    "license_key_pool_key_ids": Array<string>;
}));
/** The request body for: Remove subscription promotions. */
export type RemoveSubscriptionPromotionsRequest = {
    /**
     * Remove only if this matches the subscription's current version. Format: uint64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Active or scheduled promotions to remove. Renewal orders created after removal omit them;
     * paid orders and the unpaid past_due order keep their discounts. Consumed cycles are kept for
     * reattachment. minItems: 1. maxItems: 5. uniqueItems: true. [] (Value): string. minLength: 1.
     * pattern: ^promo_[0-9A-HJKMNP-TV-Z]{26}$. Example: "promo_01KEZF7C00QQ8EZ74BDYSZ315V".
     */
    "promotion_ids": Array<string>;
};
/** The request body for: Remove subscription promotions. */
export type RemoveSubscriptionPromotionsRequestInput = RemoveSubscriptionPromotionsRequest;
/** The request body for: Renew subscription now. */
export type RenewSubscriptionRequestInput = ConfigurationVersionRequestInput;
/** The request body for: Reopen return. */
export type ReopenReturnRequest = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Why the Return is being reopened. Value enum: "linked_effect_changed",
     * "correction_required", "additional_merchandise_received", "merchant_request", "other".
     */
    "reason": "linked_effect_changed"
        | "correction_required"
        | "additional_merchandise_received"
        | "merchant_request"
        | "other"
        | (string & {});
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
/** The request body for: Reopen return. */
export type ReopenReturnRequestInput = {
    /**
     * Version last read from the resource returned in `data` (the primary resource for a result
     * object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on
     * the operation and fields being changed. Format: int64. minimum: 1.
     */
    "expected_version"?: number;
    /**
     * Why the Return is being reopened. Value enum: "linked_effect_changed",
     * "correction_required", "additional_merchandise_received", "merchant_request", "other".
     */
    "reason": "linked_effect_changed"
        | "correction_required"
        | "additional_merchandise_received"
        | "merchant_request"
        | "other";
    /** Optional detail about `reason`, kept with the record. minLength: 1. */
    "reason_message"?: string;
};
export type ReopenReturnResponse = GetReturnResponse;
/** A report generated from the merchant's activity. */
export type Report = ({
    /**
     * Present only for receivables_aging_v1. The calendar date in timezone whose receivables are
     * reported. Format: date. Example: "2026-08-02".
     */
    "as_of_date"?: string;
    /** When the report was requested. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Currency the report covers. A report never combines currencies. Uses ISO 4217 currency
     * codes. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "currency": string;
    /**
     * Link to download the generated report. Present only when status is succeeded. A temporary
     * link for downloading a generated report.
     */
    "download"?: PublicDownload;
    /**
     * Why the report failed. Present only when status is failed: limit_exceeded when the report
     * hit a size or time limit, data_unavailable when data it needs wasn't available yet,
     * unsupported_activity when the report type can't represent activity in the interval, and
     * generation_failed for other errors. Treat an unknown value like generation_failed. Value
     * enum: "generation_failed", "data_unavailable", "limit_exceeded", "unsupported_activity".
     */
    "failure_reason"?: "generation_failed" | "data_unavailable" | "limit_exceeded" | "unsupported_activity" | (string & {});
    /**
     * Exclusive interval end instant. Each report type matches its own occurrence time. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "interval_end_at": string;
    /**
     * Inclusive interval start instant. Each report type matches its own occurrence time. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "interval_start_at": string;
    /**
     * Stable identifier of the report. pattern: ^rep_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "rep_01KEZF7C00M947R0GYFMT8VXKJ".
     */
    "report_id": string;
    /**
     * The report's type and column version. See the Reports guide for its columns. Value enum:
     * "receivables_aging_v1", "invoices_itemized_v1", "gift_card_liability_v1",
     * "orders_itemized_v1", "orders_itemized_v2", "payments_itemized_v1",
     * "balance_transactions_itemized_v1", "payouts_itemized_v1", "tax_itemized_v1",
     * "tax_summarized_v1", "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2".
     */
    "report_type": "receivables_aging_v1"
        | "invoices_itemized_v1"
        | "gift_card_liability_v1"
        | "orders_itemized_v1"
        | "orders_itemized_v2"
        | "payments_itemized_v1"
        | "balance_transactions_itemized_v1"
        | "payouts_itemized_v1"
        | "tax_itemized_v1"
        | "tax_summarized_v1"
        | "merchant_billing_itemized_v1"
        | "tax_transactions_itemized_v1"
        | "tax_transactions_itemized_v2"
        | "tax_transactions_summarized_v2"
        | (string & {});
    /**
     * pending while Flint generates the report, then succeeded with a download or failed with a
     * failure_reason. Flint sends report.succeeded or report.failed when it finishes. Value enum:
     * "pending", "succeeded", "failed".
     */
    "status": "pending" | "succeeded" | "failed" | (string & {});
    /**
     * IANA timezone used for timestamps and date bucketing. A payout occurs at the start of its
     * arrival_date in this timezone.
     */
    "timezone": string;
})
    & ((Exclude<ReportPending & object, readonly unknown[]>)
    | (Exclude<ReportSucceeded & object, readonly unknown[]>)
    | (Exclude<ReportFailed & object, readonly unknown[]>)
    | (Record<string, unknown>));
export type ReportDownloadsGetParams = {};
export type ReportDownloadsGetResponse = {
    location?: string;
};
/** A report generated from the merchant's activity. */
export type ReportFailed = ({
    /**
     * Present only for receivables_aging_v1. The calendar date in timezone whose receivables are
     * reported. Format: date. Example: "2026-08-02".
     */
    "as_of_date"?: string;
    /** When the report was requested. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Currency the report covers. A report never combines currencies. Uses ISO 4217 currency
     * codes. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "currency": string;
    /**
     * Link to download the generated report. Present only when status is succeeded. A temporary
     * link for downloading a generated report.
     */
    "download"?: PublicDownload;
    /**
     * Why the report failed. Present only when status is failed: limit_exceeded when the report
     * hit a size or time limit, data_unavailable when data it needs wasn't available yet,
     * unsupported_activity when the report type can't represent activity in the interval, and
     * generation_failed for other errors. Treat an unknown value like generation_failed. Value
     * enum: "generation_failed", "data_unavailable", "limit_exceeded", "unsupported_activity".
     */
    "failure_reason": "generation_failed" | "data_unavailable" | "limit_exceeded" | "unsupported_activity" | (string & {});
    /**
     * Exclusive interval end instant. Each report type matches its own occurrence time. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "interval_end_at": string;
    /**
     * Inclusive interval start instant. Each report type matches its own occurrence time. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "interval_start_at": string;
    /**
     * Stable identifier of the report. pattern: ^rep_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "rep_01KEZF7C00M947R0GYFMT8VXKJ".
     */
    "report_id": string;
    /**
     * The report's type and column version. See the Reports guide for its columns. Value enum:
     * "receivables_aging_v1", "invoices_itemized_v1", "gift_card_liability_v1",
     * "orders_itemized_v1", "orders_itemized_v2", "payments_itemized_v1",
     * "balance_transactions_itemized_v1", "payouts_itemized_v1", "tax_itemized_v1",
     * "tax_summarized_v1", "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2".
     */
    "report_type": "receivables_aging_v1"
        | "invoices_itemized_v1"
        | "gift_card_liability_v1"
        | "orders_itemized_v1"
        | "orders_itemized_v2"
        | "payments_itemized_v1"
        | "balance_transactions_itemized_v1"
        | "payouts_itemized_v1"
        | "tax_itemized_v1"
        | "tax_summarized_v1"
        | "merchant_billing_itemized_v1"
        | "tax_transactions_itemized_v1"
        | "tax_transactions_itemized_v2"
        | "tax_transactions_summarized_v2"
        | (string & {});
    /**
     * pending while Flint generates the report, then succeeded with a download or failed with a
     * failure_reason. Flint sends report.succeeded or report.failed when it finishes. Value enum:
     * "failed".
     */
    "status": "failed" | (string & {});
    /**
     * IANA timezone used for timestamps and date bucketing. A payout occurs at the start of its
     * arrival_date in this timezone.
     */
    "timezone": string;
})
    & (({
    /** Value enum: "failed". */
    "status"?: "failed" | (string & {});
    /**
     * Why the report failed. Present only when status is failed: limit_exceeded when the report
     * hit a size or time limit, data_unavailable when data it needs wasn't available yet,
     * unsupported_activity when the report type can't represent activity in the interval, and
     * generation_failed for other errors. Treat an unknown value like generation_failed. Value
     * enum: "generation_failed", "data_unavailable", "limit_exceeded", "unsupported_activity".
     */
    "failure_reason": "generation_failed" | "data_unavailable" | "limit_exceeded" | "unsupported_activity" | (string & {});
}));
export type ReportFailedEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": ({
            "as_of_date"?: string;
            "created_at": string;
            "currency": string;
            "download"?: PublicDownload;
            "failure_reason"?: "generation_failed" | "data_unavailable" | "limit_exceeded" | "unsupported_activity" | (string & {});
            "interval_end_at": string;
            "interval_start_at": string;
            "report_id": string;
            "report_type": "receivables_aging_v1"
                | "invoices_itemized_v1"
                | "gift_card_liability_v1"
                | "orders_itemized_v1"
                | "orders_itemized_v2"
                | "payments_itemized_v1"
                | "balance_transactions_itemized_v1"
                | "payouts_itemized_v1"
                | "tax_itemized_v1"
                | "tax_summarized_v1"
                | "merchant_billing_itemized_v1"
                | "tax_transactions_itemized_v1"
                | "tax_transactions_itemized_v2"
                | "tax_transactions_summarized_v2"
                | (string & {});
            "status": "pending" | "succeeded" | "failed" | (string & {});
            "timezone": string;
        })
            & ((Exclude<ReportPending & object, readonly unknown[]>)
            | (Exclude<ReportSucceeded & object, readonly unknown[]>)
            | (Exclude<ReportFailed & object, readonly unknown[]>)
            | (Record<string, unknown>));
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & (({
            "as_of_date"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "currency"?: ((string) | (null));
            "download"?: ((PublicDownloadPreviousAttributes) | (null));
            "failure_reason"?: (("generation_failed" | "data_unavailable" | "limit_exceeded" | "unsupported_activity" | (string & {}))
                | (null));
            "interval_end_at"?: ((string) | (null));
            "interval_start_at"?: ((string) | (null));
            "report_id"?: ((string) | (null));
            "report_type"?: (("receivables_aging_v1"
                | "invoices_itemized_v1"
                | "gift_card_liability_v1"
                | "orders_itemized_v1"
                | "orders_itemized_v2"
                | "payments_itemized_v1"
                | "balance_transactions_itemized_v1"
                | "payouts_itemized_v1"
                | "tax_itemized_v1"
                | "tax_summarized_v1"
                | "merchant_billing_itemized_v1"
                | "tax_transactions_itemized_v1"
                | "tax_transactions_itemized_v2"
                | "tax_transactions_summarized_v2"
                | (string & {}))
                | (null));
            "status"?: (("pending" | "succeeded" | "failed" | (string & {})) | (null));
            "timezone"?: ((string) | (null));
        })
            & (((Exclude<ReportPendingPreviousAttributes & object, readonly unknown[]>)
            | (Exclude<ReportSucceededPreviousAttributes & object, readonly unknown[]>)
            | (Exclude<ReportFailedPreviousAttributes & object, readonly unknown[]>)
            | (Record<string, unknown>))));
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "report.failed";
})
    & {
    "event_type": "report.failed";
});
export type ReportFailedPreviousAttributes = ({
    /**
     * Present only for receivables_aging_v1. The calendar date in timezone whose receivables are
     * reported. anyOf[1] (Value): string. Present only for receivables_aging_v1. The calendar date
     * in timezone whose receivables are reported. Format: date. Example: "2026-08-02". anyOf[2]
     * (Value): null.
     */
    "as_of_date"?: ((string) | (null));
    /**
     * When the report was requested. anyOf[1] (Value): string. When the report was requested.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "created_at"?: ((string) | (null));
    /**
     * Currency the report covers. A report never combines currencies. Uses ISO 4217 currency
     * codes. anyOf[1] (Value): string. Currency the report covers. A report never combines
     * currencies. Uses ISO 4217 currency codes. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * Example: "USD". anyOf[2] (Value): null.
     */
    "currency"?: ((string) | (null));
    /**
     * Link to download the generated report. Present only when status is succeeded. anyOf[1]
     * (Value): {@link PublicDownloadPreviousAttributes}. anyOf[2] (Value): null.
     */
    "download"?: ((PublicDownloadPreviousAttributes) | (null));
    /**
     * Why the report failed. Present only when status is failed: limit_exceeded when the report
     * hit a size or time limit, data_unavailable when data it needs wasn't available yet,
     * unsupported_activity when the report type can't represent activity in the interval, and
     * generation_failed for other errors. Treat an unknown value like generation_failed. Value
     * enum: "generation_failed", "data_unavailable", "limit_exceeded", "unsupported_activity".
     * anyOf[1] (Value): string. Why the report failed. Present only when status is failed:
     * limit_exceeded when the report hit a size or time limit, data_unavailable when data it needs
     * wasn't available yet, unsupported_activity when the report type can't represent activity in
     * the interval, and generation_failed for other errors. Treat an unknown value like
     * generation_failed. Value enum: "generation_failed", "data_unavailable", "limit_exceeded",
     * "unsupported_activity". anyOf[2] (Value): null.
     */
    "failure_reason"?: (("generation_failed" | "data_unavailable" | "limit_exceeded" | "unsupported_activity" | (string & {}))
        | (null));
    /**
     * Exclusive interval end instant. Each report type matches its own occurrence time. anyOf[1]
     * (Value): string. Exclusive interval end instant. Each report type matches its own occurrence
     * time. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "interval_end_at"?: ((string) | (null));
    /**
     * Inclusive interval start instant. Each report type matches its own occurrence time. anyOf[1]
     * (Value): string. Inclusive interval start instant. Each report type matches its own
     * occurrence time. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "interval_start_at"?: ((string) | (null));
    /**
     * Stable identifier of the report. anyOf[1] (Value): string. Stable identifier of the report.
     * pattern: ^rep_[0-9A-HJKMNP-TV-Z]{26}$. Example: "rep_01KEZF7C00M947R0GYFMT8VXKJ". anyOf[2]
     * (Value): null.
     */
    "report_id"?: ((string) | (null));
    /**
     * The report's type and column version. See the Reports guide for its columns. Value enum:
     * "receivables_aging_v1", "invoices_itemized_v1", "gift_card_liability_v1",
     * "orders_itemized_v1", "orders_itemized_v2", "payments_itemized_v1",
     * "balance_transactions_itemized_v1", "payouts_itemized_v1", "tax_itemized_v1",
     * "tax_summarized_v1", "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2". anyOf[1] (Value): string.
     * The report's type and column version. See the Reports guide for its columns. Value enum:
     * "receivables_aging_v1", "invoices_itemized_v1", "gift_card_liability_v1",
     * "orders_itemized_v1", "orders_itemized_v2", "payments_itemized_v1",
     * "balance_transactions_itemized_v1", "payouts_itemized_v1", "tax_itemized_v1",
     * "tax_summarized_v1", "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2". anyOf[2] (Value): null.
     */
    "report_type"?: (("receivables_aging_v1"
        | "invoices_itemized_v1"
        | "gift_card_liability_v1"
        | "orders_itemized_v1"
        | "orders_itemized_v2"
        | "payments_itemized_v1"
        | "balance_transactions_itemized_v1"
        | "payouts_itemized_v1"
        | "tax_itemized_v1"
        | "tax_summarized_v1"
        | "merchant_billing_itemized_v1"
        | "tax_transactions_itemized_v1"
        | "tax_transactions_itemized_v2"
        | "tax_transactions_summarized_v2"
        | (string & {}))
        | (null));
    /**
     * pending while Flint generates the report, then succeeded with a download or failed with a
     * failure_reason. Flint sends report.succeeded or report.failed when it finishes. Value enum:
     * "failed". anyOf[1] (Value): string. pending while Flint generates the report, then succeeded
     * with a download or failed with a failure_reason. Flint sends report.succeeded or
     * report.failed when it finishes. Value enum: "failed". anyOf[2] (Value): null.
     */
    "status"?: (("failed" | (string & {})) | (null));
    /**
     * IANA timezone used for timestamps and date bucketing. A payout occurs at the start of its
     * arrival_date in this timezone. anyOf[1] (Value): string. IANA timezone used for timestamps
     * and date bucketing. A payout occurs at the start of its arrival_date in this timezone.
     * anyOf[2] (Value): null.
     */
    "timezone"?: ((string) | (null));
})
    & ({
    /**
     * Value enum: "failed". anyOf[1] (Value): string. Value enum: "failed". anyOf[2] (Value):
     * null.
     */
    "status"?: (("failed" | (string & {})) | (null));
});
/** Records in-transit stock as lost. */
export type ReportInventoryTransferLossRequest = {
    /** Transfer version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * Transfer lines this action changes, each with a cumulative target. 1 to 100 lines. minItems:
     * 1. maxItems: 100. [] (Value): object. [].inventory_transfer_line_id (Required): string.
     * Transfer line this action changes. minLength: 1. Example:
     * "invtrln_01KEZF7C00CK297J6QVV5J0PFV". [].target_lost_quantity (Required): integer.
     * Cumulative quantity that should be recorded as lost in transit. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "lines": Array<{
        /**
         * Transfer line this action changes. minLength: 1. Example:
         * "invtrln_01KEZF7C00CK297J6QVV5J0PFV".
         */
        "inventory_transfer_line_id": string;
        /**
         * Cumulative quantity that should be recorded as lost in transit. Whole-number quantity;
         * fractional quantities are not supported. Format: int64. minimum: 0.
         */
        "target_lost_quantity": number;
    }>;
    /**
     * When and where the stock moved. Optional; when omitted, the movements record the time Flint
     * received the command as occurred_at and a null source_system. Where and when an inventory
     * event happened: the source system, external actor, and time.
     */
    "provenance"?: InventoryProvenanceRequest;
};
/** Records in-transit stock as lost. */
export type ReportInventoryTransferLossRequestInput = {
    /** Transfer version the caller last read. Format: uint64. minimum: 1. */
    "expected_version"?: number;
    /**
     * Transfer lines this action changes, each with a cumulative target. 1 to 100 lines. minItems:
     * 1. maxItems: 100. [] (Value): object. [].inventory_transfer_line_id (Required): string.
     * Transfer line this action changes. minLength: 1. Example:
     * "invtrln_01KEZF7C00CK297J6QVV5J0PFV". [].target_lost_quantity (Required): integer.
     * Cumulative quantity that should be recorded as lost in transit. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "lines": Array<{
        /**
         * Transfer line this action changes. minLength: 1. Example:
         * "invtrln_01KEZF7C00CK297J6QVV5J0PFV".
         */
        "inventory_transfer_line_id": string;
        /**
         * Cumulative quantity that should be recorded as lost in transit. Whole-number quantity;
         * fractional quantities are not supported. Format: int64. minimum: 0.
         */
        "target_lost_quantity": number;
    }>;
    /**
     * When and where the stock moved. Optional; when omitted, the movements record the time Flint
     * received the command as occurred_at and a null source_system. Where and when an inventory
     * event happened: the source system, external actor, and time.
     */
    "provenance"?: InventoryProvenanceRequestInput;
};
/** A page of `Report` objects. */
export type ReportListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * Report}. A report generated from the merchant's activity.
     */
    "data": Array<Report>;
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
/** A report generated from the merchant's activity. */
export type ReportPending = ({
    /**
     * Present only for receivables_aging_v1. The calendar date in timezone whose receivables are
     * reported. Format: date. Example: "2026-08-02".
     */
    "as_of_date"?: string;
    /** When the report was requested. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Currency the report covers. A report never combines currencies. Uses ISO 4217 currency
     * codes. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "currency": string;
    /**
     * Link to download the generated report. Present only when status is succeeded. A temporary
     * link for downloading a generated report.
     */
    "download"?: PublicDownload;
    /**
     * Why the report failed. Present only when status is failed: limit_exceeded when the report
     * hit a size or time limit, data_unavailable when data it needs wasn't available yet,
     * unsupported_activity when the report type can't represent activity in the interval, and
     * generation_failed for other errors. Treat an unknown value like generation_failed. Value
     * enum: "generation_failed", "data_unavailable", "limit_exceeded", "unsupported_activity".
     */
    "failure_reason"?: "generation_failed" | "data_unavailable" | "limit_exceeded" | "unsupported_activity" | (string & {});
    /**
     * Exclusive interval end instant. Each report type matches its own occurrence time. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "interval_end_at": string;
    /**
     * Inclusive interval start instant. Each report type matches its own occurrence time. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "interval_start_at": string;
    /**
     * Stable identifier of the report. pattern: ^rep_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "rep_01KEZF7C00M947R0GYFMT8VXKJ".
     */
    "report_id": string;
    /**
     * The report's type and column version. See the Reports guide for its columns. Value enum:
     * "receivables_aging_v1", "invoices_itemized_v1", "gift_card_liability_v1",
     * "orders_itemized_v1", "orders_itemized_v2", "payments_itemized_v1",
     * "balance_transactions_itemized_v1", "payouts_itemized_v1", "tax_itemized_v1",
     * "tax_summarized_v1", "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2".
     */
    "report_type": "receivables_aging_v1"
        | "invoices_itemized_v1"
        | "gift_card_liability_v1"
        | "orders_itemized_v1"
        | "orders_itemized_v2"
        | "payments_itemized_v1"
        | "balance_transactions_itemized_v1"
        | "payouts_itemized_v1"
        | "tax_itemized_v1"
        | "tax_summarized_v1"
        | "merchant_billing_itemized_v1"
        | "tax_transactions_itemized_v1"
        | "tax_transactions_itemized_v2"
        | "tax_transactions_summarized_v2"
        | (string & {});
    /**
     * pending while Flint generates the report, then succeeded with a download or failed with a
     * failure_reason. Flint sends report.succeeded or report.failed when it finishes. Value enum:
     * "pending".
     */
    "status": "pending" | (string & {});
    /**
     * IANA timezone used for timestamps and date bucketing. A payout occurs at the start of its
     * arrival_date in this timezone.
     */
    "timezone": string;
})
    & (({
    /** Value enum: "pending". */
    "status"?: "pending" | (string & {});
}));
export type ReportPendingPreviousAttributes = ({
    /**
     * Present only for receivables_aging_v1. The calendar date in timezone whose receivables are
     * reported. anyOf[1] (Value): string. Present only for receivables_aging_v1. The calendar date
     * in timezone whose receivables are reported. Format: date. Example: "2026-08-02". anyOf[2]
     * (Value): null.
     */
    "as_of_date"?: ((string) | (null));
    /**
     * When the report was requested. anyOf[1] (Value): string. When the report was requested.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "created_at"?: ((string) | (null));
    /**
     * Currency the report covers. A report never combines currencies. Uses ISO 4217 currency
     * codes. anyOf[1] (Value): string. Currency the report covers. A report never combines
     * currencies. Uses ISO 4217 currency codes. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * Example: "USD". anyOf[2] (Value): null.
     */
    "currency"?: ((string) | (null));
    /**
     * Link to download the generated report. Present only when status is succeeded. anyOf[1]
     * (Value): {@link PublicDownloadPreviousAttributes}. anyOf[2] (Value): null.
     */
    "download"?: ((PublicDownloadPreviousAttributes) | (null));
    /**
     * Why the report failed. Present only when status is failed: limit_exceeded when the report
     * hit a size or time limit, data_unavailable when data it needs wasn't available yet,
     * unsupported_activity when the report type can't represent activity in the interval, and
     * generation_failed for other errors. Treat an unknown value like generation_failed. Value
     * enum: "generation_failed", "data_unavailable", "limit_exceeded", "unsupported_activity".
     * anyOf[1] (Value): string. Why the report failed. Present only when status is failed:
     * limit_exceeded when the report hit a size or time limit, data_unavailable when data it needs
     * wasn't available yet, unsupported_activity when the report type can't represent activity in
     * the interval, and generation_failed for other errors. Treat an unknown value like
     * generation_failed. Value enum: "generation_failed", "data_unavailable", "limit_exceeded",
     * "unsupported_activity". anyOf[2] (Value): null.
     */
    "failure_reason"?: (("generation_failed" | "data_unavailable" | "limit_exceeded" | "unsupported_activity" | (string & {}))
        | (null));
    /**
     * Exclusive interval end instant. Each report type matches its own occurrence time. anyOf[1]
     * (Value): string. Exclusive interval end instant. Each report type matches its own occurrence
     * time. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "interval_end_at"?: ((string) | (null));
    /**
     * Inclusive interval start instant. Each report type matches its own occurrence time. anyOf[1]
     * (Value): string. Inclusive interval start instant. Each report type matches its own
     * occurrence time. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "interval_start_at"?: ((string) | (null));
    /**
     * Stable identifier of the report. anyOf[1] (Value): string. Stable identifier of the report.
     * pattern: ^rep_[0-9A-HJKMNP-TV-Z]{26}$. Example: "rep_01KEZF7C00M947R0GYFMT8VXKJ". anyOf[2]
     * (Value): null.
     */
    "report_id"?: ((string) | (null));
    /**
     * The report's type and column version. See the Reports guide for its columns. Value enum:
     * "receivables_aging_v1", "invoices_itemized_v1", "gift_card_liability_v1",
     * "orders_itemized_v1", "orders_itemized_v2", "payments_itemized_v1",
     * "balance_transactions_itemized_v1", "payouts_itemized_v1", "tax_itemized_v1",
     * "tax_summarized_v1", "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2". anyOf[1] (Value): string.
     * The report's type and column version. See the Reports guide for its columns. Value enum:
     * "receivables_aging_v1", "invoices_itemized_v1", "gift_card_liability_v1",
     * "orders_itemized_v1", "orders_itemized_v2", "payments_itemized_v1",
     * "balance_transactions_itemized_v1", "payouts_itemized_v1", "tax_itemized_v1",
     * "tax_summarized_v1", "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2". anyOf[2] (Value): null.
     */
    "report_type"?: (("receivables_aging_v1"
        | "invoices_itemized_v1"
        | "gift_card_liability_v1"
        | "orders_itemized_v1"
        | "orders_itemized_v2"
        | "payments_itemized_v1"
        | "balance_transactions_itemized_v1"
        | "payouts_itemized_v1"
        | "tax_itemized_v1"
        | "tax_summarized_v1"
        | "merchant_billing_itemized_v1"
        | "tax_transactions_itemized_v1"
        | "tax_transactions_itemized_v2"
        | "tax_transactions_summarized_v2"
        | (string & {}))
        | (null));
    /**
     * pending while Flint generates the report, then succeeded with a download or failed with a
     * failure_reason. Flint sends report.succeeded or report.failed when it finishes. Value enum:
     * "pending". anyOf[1] (Value): string. pending while Flint generates the report, then
     * succeeded with a download or failed with a failure_reason. Flint sends report.succeeded or
     * report.failed when it finishes. Value enum: "pending". anyOf[2] (Value): null.
     */
    "status"?: (("pending" | (string & {})) | (null));
    /**
     * IANA timezone used for timestamps and date bucketing. A payout occurs at the start of its
     * arrival_date in this timezone. anyOf[1] (Value): string. IANA timezone used for timestamps
     * and date bucketing. A payout occurs at the start of its arrival_date in this timezone.
     * anyOf[2] (Value): null.
     */
    "timezone"?: ((string) | (null));
})
    & ({
    /**
     * Value enum: "pending". anyOf[1] (Value): string. Value enum: "pending". anyOf[2] (Value):
     * null.
     */
    "status"?: (("pending" | (string & {})) | (null));
});
/** A response containing `Report` data. */
export type ReportResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A report generated from
     * the merchant's activity.
     */
    "data": Report;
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
/** A report generated from the merchant's activity. */
export type ReportSucceeded = ({
    /**
     * Present only for receivables_aging_v1. The calendar date in timezone whose receivables are
     * reported. Format: date. Example: "2026-08-02".
     */
    "as_of_date"?: string;
    /** When the report was requested. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Currency the report covers. A report never combines currencies. Uses ISO 4217 currency
     * codes. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "currency": string;
    /**
     * Link to download the generated report. Present only when status is succeeded. A temporary
     * link for downloading a generated report.
     */
    "download": PublicDownload;
    /**
     * Why the report failed. Present only when status is failed: limit_exceeded when the report
     * hit a size or time limit, data_unavailable when data it needs wasn't available yet,
     * unsupported_activity when the report type can't represent activity in the interval, and
     * generation_failed for other errors. Treat an unknown value like generation_failed. Value
     * enum: "generation_failed", "data_unavailable", "limit_exceeded", "unsupported_activity".
     */
    "failure_reason"?: "generation_failed" | "data_unavailable" | "limit_exceeded" | "unsupported_activity" | (string & {});
    /**
     * Exclusive interval end instant. Each report type matches its own occurrence time. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "interval_end_at": string;
    /**
     * Inclusive interval start instant. Each report type matches its own occurrence time. Format:
     * date-time. Example: "2026-08-02T16:00:00Z".
     */
    "interval_start_at": string;
    /**
     * Stable identifier of the report. pattern: ^rep_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "rep_01KEZF7C00M947R0GYFMT8VXKJ".
     */
    "report_id": string;
    /**
     * The report's type and column version. See the Reports guide for its columns. Value enum:
     * "receivables_aging_v1", "invoices_itemized_v1", "gift_card_liability_v1",
     * "orders_itemized_v1", "orders_itemized_v2", "payments_itemized_v1",
     * "balance_transactions_itemized_v1", "payouts_itemized_v1", "tax_itemized_v1",
     * "tax_summarized_v1", "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2".
     */
    "report_type": "receivables_aging_v1"
        | "invoices_itemized_v1"
        | "gift_card_liability_v1"
        | "orders_itemized_v1"
        | "orders_itemized_v2"
        | "payments_itemized_v1"
        | "balance_transactions_itemized_v1"
        | "payouts_itemized_v1"
        | "tax_itemized_v1"
        | "tax_summarized_v1"
        | "merchant_billing_itemized_v1"
        | "tax_transactions_itemized_v1"
        | "tax_transactions_itemized_v2"
        | "tax_transactions_summarized_v2"
        | (string & {});
    /**
     * pending while Flint generates the report, then succeeded with a download or failed with a
     * failure_reason. Flint sends report.succeeded or report.failed when it finishes. Value enum:
     * "succeeded".
     */
    "status": "succeeded" | (string & {});
    /**
     * IANA timezone used for timestamps and date bucketing. A payout occurs at the start of its
     * arrival_date in this timezone.
     */
    "timezone": string;
})
    & (({
    /** Value enum: "succeeded". */
    "status"?: "succeeded" | (string & {});
    /**
     * Link to download the generated report. Present only when status is succeeded. A temporary
     * link for downloading a generated report.
     */
    "download": PublicDownload;
}));
export type ReportSucceededEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": ({
            "as_of_date"?: string;
            "created_at": string;
            "currency": string;
            "download"?: PublicDownload;
            "failure_reason"?: "generation_failed" | "data_unavailable" | "limit_exceeded" | "unsupported_activity" | (string & {});
            "interval_end_at": string;
            "interval_start_at": string;
            "report_id": string;
            "report_type": "receivables_aging_v1"
                | "invoices_itemized_v1"
                | "gift_card_liability_v1"
                | "orders_itemized_v1"
                | "orders_itemized_v2"
                | "payments_itemized_v1"
                | "balance_transactions_itemized_v1"
                | "payouts_itemized_v1"
                | "tax_itemized_v1"
                | "tax_summarized_v1"
                | "merchant_billing_itemized_v1"
                | "tax_transactions_itemized_v1"
                | "tax_transactions_itemized_v2"
                | "tax_transactions_summarized_v2"
                | (string & {});
            "status": "pending" | "succeeded" | "failed" | (string & {});
            "timezone": string;
        })
            & ((Exclude<ReportPending & object, readonly unknown[]>)
            | (Exclude<ReportSucceeded & object, readonly unknown[]>)
            | (Exclude<ReportFailed & object, readonly unknown[]>)
            | (Record<string, unknown>));
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & (({
            "as_of_date"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "currency"?: ((string) | (null));
            "download"?: ((PublicDownloadPreviousAttributes) | (null));
            "failure_reason"?: (("generation_failed" | "data_unavailable" | "limit_exceeded" | "unsupported_activity" | (string & {}))
                | (null));
            "interval_end_at"?: ((string) | (null));
            "interval_start_at"?: ((string) | (null));
            "report_id"?: ((string) | (null));
            "report_type"?: (("receivables_aging_v1"
                | "invoices_itemized_v1"
                | "gift_card_liability_v1"
                | "orders_itemized_v1"
                | "orders_itemized_v2"
                | "payments_itemized_v1"
                | "balance_transactions_itemized_v1"
                | "payouts_itemized_v1"
                | "tax_itemized_v1"
                | "tax_summarized_v1"
                | "merchant_billing_itemized_v1"
                | "tax_transactions_itemized_v1"
                | "tax_transactions_itemized_v2"
                | "tax_transactions_summarized_v2"
                | (string & {}))
                | (null));
            "status"?: (("pending" | "succeeded" | "failed" | (string & {})) | (null));
            "timezone"?: ((string) | (null));
        })
            & (((Exclude<ReportPendingPreviousAttributes & object, readonly unknown[]>)
            | (Exclude<ReportSucceededPreviousAttributes & object, readonly unknown[]>)
            | (Exclude<ReportFailedPreviousAttributes & object, readonly unknown[]>)
            | (Record<string, unknown>))));
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "report.succeeded";
})
    & {
    "event_type": "report.succeeded";
});
export type ReportSucceededPreviousAttributes = ({
    /**
     * Present only for receivables_aging_v1. The calendar date in timezone whose receivables are
     * reported. anyOf[1] (Value): string. Present only for receivables_aging_v1. The calendar date
     * in timezone whose receivables are reported. Format: date. Example: "2026-08-02". anyOf[2]
     * (Value): null.
     */
    "as_of_date"?: ((string) | (null));
    /**
     * When the report was requested. anyOf[1] (Value): string. When the report was requested.
     * Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "created_at"?: ((string) | (null));
    /**
     * Currency the report covers. A report never combines currencies. Uses ISO 4217 currency
     * codes. anyOf[1] (Value): string. Currency the report covers. A report never combines
     * currencies. Uses ISO 4217 currency codes. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * Example: "USD". anyOf[2] (Value): null.
     */
    "currency"?: ((string) | (null));
    /**
     * Link to download the generated report. Present only when status is succeeded. anyOf[1]
     * (Value): {@link PublicDownloadPreviousAttributes}. anyOf[2] (Value): null.
     */
    "download"?: ((PublicDownloadPreviousAttributes) | (null));
    /**
     * Why the report failed. Present only when status is failed: limit_exceeded when the report
     * hit a size or time limit, data_unavailable when data it needs wasn't available yet,
     * unsupported_activity when the report type can't represent activity in the interval, and
     * generation_failed for other errors. Treat an unknown value like generation_failed. Value
     * enum: "generation_failed", "data_unavailable", "limit_exceeded", "unsupported_activity".
     * anyOf[1] (Value): string. Why the report failed. Present only when status is failed:
     * limit_exceeded when the report hit a size or time limit, data_unavailable when data it needs
     * wasn't available yet, unsupported_activity when the report type can't represent activity in
     * the interval, and generation_failed for other errors. Treat an unknown value like
     * generation_failed. Value enum: "generation_failed", "data_unavailable", "limit_exceeded",
     * "unsupported_activity". anyOf[2] (Value): null.
     */
    "failure_reason"?: (("generation_failed" | "data_unavailable" | "limit_exceeded" | "unsupported_activity" | (string & {}))
        | (null));
    /**
     * Exclusive interval end instant. Each report type matches its own occurrence time. anyOf[1]
     * (Value): string. Exclusive interval end instant. Each report type matches its own occurrence
     * time. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "interval_end_at"?: ((string) | (null));
    /**
     * Inclusive interval start instant. Each report type matches its own occurrence time. anyOf[1]
     * (Value): string. Inclusive interval start instant. Each report type matches its own
     * occurrence time. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     */
    "interval_start_at"?: ((string) | (null));
    /**
     * Stable identifier of the report. anyOf[1] (Value): string. Stable identifier of the report.
     * pattern: ^rep_[0-9A-HJKMNP-TV-Z]{26}$. Example: "rep_01KEZF7C00M947R0GYFMT8VXKJ". anyOf[2]
     * (Value): null.
     */
    "report_id"?: ((string) | (null));
    /**
     * The report's type and column version. See the Reports guide for its columns. Value enum:
     * "receivables_aging_v1", "invoices_itemized_v1", "gift_card_liability_v1",
     * "orders_itemized_v1", "orders_itemized_v2", "payments_itemized_v1",
     * "balance_transactions_itemized_v1", "payouts_itemized_v1", "tax_itemized_v1",
     * "tax_summarized_v1", "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2". anyOf[1] (Value): string.
     * The report's type and column version. See the Reports guide for its columns. Value enum:
     * "receivables_aging_v1", "invoices_itemized_v1", "gift_card_liability_v1",
     * "orders_itemized_v1", "orders_itemized_v2", "payments_itemized_v1",
     * "balance_transactions_itemized_v1", "payouts_itemized_v1", "tax_itemized_v1",
     * "tax_summarized_v1", "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2". anyOf[2] (Value): null.
     */
    "report_type"?: (("receivables_aging_v1"
        | "invoices_itemized_v1"
        | "gift_card_liability_v1"
        | "orders_itemized_v1"
        | "orders_itemized_v2"
        | "payments_itemized_v1"
        | "balance_transactions_itemized_v1"
        | "payouts_itemized_v1"
        | "tax_itemized_v1"
        | "tax_summarized_v1"
        | "merchant_billing_itemized_v1"
        | "tax_transactions_itemized_v1"
        | "tax_transactions_itemized_v2"
        | "tax_transactions_summarized_v2"
        | (string & {}))
        | (null));
    /**
     * pending while Flint generates the report, then succeeded with a download or failed with a
     * failure_reason. Flint sends report.succeeded or report.failed when it finishes. Value enum:
     * "succeeded". anyOf[1] (Value): string. pending while Flint generates the report, then
     * succeeded with a download or failed with a failure_reason. Flint sends report.succeeded or
     * report.failed when it finishes. Value enum: "succeeded". anyOf[2] (Value): null.
     */
    "status"?: (("succeeded" | (string & {})) | (null));
    /**
     * IANA timezone used for timestamps and date bucketing. A payout occurs at the start of its
     * arrival_date in this timezone. anyOf[1] (Value): string. IANA timezone used for timestamps
     * and date bucketing. A payout occurs at the start of its arrival_date in this timezone.
     * anyOf[2] (Value): null.
     */
    "timezone"?: ((string) | (null));
})
    & ({
    /**
     * Value enum: "succeeded". anyOf[1] (Value): string. Value enum: "succeeded". anyOf[2]
     * (Value): null.
     */
    "status"?: (("succeeded" | (string & {})) | (null));
});
export type ReportsCreateParams = (CreateReportRequestInput);
export type ReportsGetParams = {};
export type ReportsListParams = {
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
     * Return reports with any of these report types. Values are trimmed and deduplicated in
     * first-seen order; empty or unknown entries are rejected. Values within this filter are ORed;
     * separate filters are ANDed. [] enum: "receivables_aging_v1", "invoices_itemized_v1",
     * "gift_card_liability_v1", "orders_itemized_v1", "orders_itemized_v2",
     * "payments_itemized_v1", "balance_transactions_itemized_v1", "payouts_itemized_v1",
     * "tax_itemized_v1", "tax_summarized_v1", "merchant_billing_itemized_v1",
     * "tax_transactions_itemized_v1", "tax_transactions_itemized_v2",
     * "tax_transactions_summarized_v2". Value enum: "receivables_aging_v1",
     * "invoices_itemized_v1", "gift_card_liability_v1", "orders_itemized_v1",
     * "orders_itemized_v2", "payments_itemized_v1", "balance_transactions_itemized_v1",
     * "payouts_itemized_v1", "tax_itemized_v1", "tax_summarized_v1",
     * "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2". anyOf[1] (Value): Array of
     * string. minItems: 1. [] enum: "receivables_aging_v1", "invoices_itemized_v1",
     * "gift_card_liability_v1", "orders_itemized_v1", "orders_itemized_v2",
     * "payments_itemized_v1", "balance_transactions_itemized_v1", "payouts_itemized_v1",
     * "tax_itemized_v1", "tax_summarized_v1", "merchant_billing_itemized_v1",
     * "tax_transactions_itemized_v1", "tax_transactions_itemized_v2",
     * "tax_transactions_summarized_v2". anyOf[1][] (Value): string. Value enum:
     * "receivables_aging_v1", "invoices_itemized_v1", "gift_card_liability_v1",
     * "orders_itemized_v1", "orders_itemized_v2", "payments_itemized_v1",
     * "balance_transactions_itemized_v1", "payouts_itemized_v1", "tax_itemized_v1",
     * "tax_summarized_v1", "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2". anyOf[2] (Value): string.
     * Value enum: "receivables_aging_v1", "invoices_itemized_v1", "gift_card_liability_v1",
     * "orders_itemized_v1", "orders_itemized_v2", "payments_itemized_v1",
     * "balance_transactions_itemized_v1", "payouts_itemized_v1", "tax_itemized_v1",
     * "tax_summarized_v1", "merchant_billing_itemized_v1", "tax_transactions_itemized_v1",
     * "tax_transactions_itemized_v2", "tax_transactions_summarized_v2".
     */
    "report_type"?: InputValue<("receivables_aging_v1"
        | "invoices_itemized_v1"
        | "gift_card_liability_v1"
        | "orders_itemized_v1"
        | "orders_itemized_v2"
        | "payments_itemized_v1"
        | "balance_transactions_itemized_v1"
        | "payouts_itemized_v1"
        | "tax_itemized_v1"
        | "tax_summarized_v1"
        | "merchant_billing_itemized_v1"
        | "tax_transactions_itemized_v1"
        | "tax_transactions_itemized_v2"
        | "tax_transactions_summarized_v2")
        | readonly ("receivables_aging_v1"
        | "invoices_itemized_v1"
        | "gift_card_liability_v1"
        | "orders_itemized_v1"
        | "orders_itemized_v2"
        | "payments_itemized_v1"
        | "balance_transactions_itemized_v1"
        | "payouts_itemized_v1"
        | "tax_itemized_v1"
        | "tax_summarized_v1"
        | "merchant_billing_itemized_v1"
        | "tax_transactions_itemized_v1"
        | "tax_transactions_itemized_v2"
        | "tax_transactions_summarized_v2")[]>;
    /**
     * Return reports in any of these statuses. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "pending", "succeeded", "failed". Value enum: "pending",
     * "succeeded", "failed". anyOf[1] (Value): Array of string. minItems: 1. [] enum: "pending",
     * "succeeded", "failed". anyOf[1][] (Value): string. Value enum: "pending", "succeeded",
     * "failed". anyOf[2] (Value): string. Value enum: "pending", "succeeded", "failed".
     */
    "status"?: InputValue<("pending" | "succeeded" | "failed") | readonly ("pending" | "succeeded" | "failed")[]>;
};
/** The request body for: Reprice discounts. */
export type RepriceDiscountsRequestInput = {
    /**
     * Optional order version from the last order read. The mutation fails if the order changed.
     * Format: int64. minimum: 1.
     */
    "expected_version"?: number;
};
/** Per-call authentication and request overrides. See RUNTIME.md#requestoptions. */
export type RequestOptions<M extends AuthMode = AuthMode> = Omit<RuntimeRequestOptions, 'authMode' | 'credentials'>
    & {
    "apiKey"?: "merchant" extends M ? (string | CredentialProvider) : never;
    "checkoutToken"?: "checkout" extends M ? (string | CredentialProvider) : never;
    "customerToken"?: "customer" extends M ? (string | CredentialProvider) : never;
    "invoiceToken"?: "invoice" extends M ? (string | CredentialProvider) : never;
    "onboardingToken"?: "onboarding" extends M ? (string | CredentialProvider) : never;
    "token"?: "merchant" extends M ? (string | CredentialProvider) : never;
}
    & ({
    authMode?: undefined;
    credentials?: Credentials[M];
}
    | {
    [K in M]: {
        authMode: K;
        credentials?: Credentials[K];
    };
}[M]);
/** The request body for: Resend a license key. */
export type ResendLicenseKeyRequestInput = {};
/** The request body for: Resend webhook delivery. */
export type ResendWebhookDeliveryRequest = {
    /** Your note explaining this action. minLength: 1. maxLength: 500. */
    "reason_message"?: string;
};
/** The request body for: Resend webhook delivery. */
export type ResendWebhookDeliveryRequestInput = ResendWebhookDeliveryRequest;
/** The request body for: Reset demo session. */
export type ResetDemoSessionRequest = {
    /**
     * Omit to use quickstart. An explicit empty or unsupported template is invalid. Default:
     * "quickstart". Value enum: "quickstart".
     */
    "template"?: "quickstart" | (string & {});
};
/** The request body for: Reset demo session. */
export type ResetDemoSessionRequestInput = CreateDemoSessionRequestInput;
/** The request body for: Resolve a customer deletion request. */
export type ResolveCustomerDeletionRequest = {
    /**
     * When decision is approve, cancel every non-canceled subscription immediately before erasure.
     * Defaults to false. Saved on first approval; omit on retries or send the original value.
     */
    "cancel_subscriptions"?: boolean;
    /**
     * Whether to erase the customer's personal data or keep the customer as is. Value enum:
     * "approve", "reject".
     */
    "decision": "approve" | "reject" | (string & {});
    /**
     * Optional plain-text explanation visible to the buyer. Only allowed when decision is reject.
     * Trimmed before storage; must contain 1 to 500 characters after trimming. `null` is not
     * allowed. Reasons are erased if the customer is later deleted. minLength: 1.
     */
    "decision_reason"?: string;
    /**
     * When decision is approve, archive active and pending saved payment methods before erasure.
     * Defaults to false. Subscriptions are canceled first when both options are selected. Saved on
     * first approval; omit on retries or send the original value.
     */
    "remove_payment_methods"?: boolean;
};
/** The request body for: Resolve a customer deletion request. */
export type ResolveCustomerDeletionRequestInput = {
    /**
     * When decision is approve, cancel every non-canceled subscription immediately before erasure.
     * Defaults to false. Saved on first approval; omit on retries or send the original value.
     */
    "cancel_subscriptions"?: boolean;
    /**
     * Whether to erase the customer's personal data or keep the customer as is. Value enum:
     * "approve", "reject".
     */
    "decision": "approve" | "reject";
    /**
     * Optional plain-text explanation visible to the buyer. Only allowed when decision is reject.
     * Trimmed before storage; must contain 1 to 500 characters after trimming. `null` is not
     * allowed. Reasons are erased if the customer is later deleted. minLength: 1.
     */
    "decision_reason"?: string;
    /**
     * When decision is approve, archive active and pending saved payment methods before erasure.
     * Defaults to false. Subscriptions are canceled first when both options are selected. Saved on
     * first approval; omit on retries or send the original value.
     */
    "remove_payment_methods"?: boolean;
};
/** The request body for: Resolve order inventory exception. */
export type ResolveOrderInventoryExceptionRequestInput = {
    /**
     * Your note explaining this action. Leading and trailing whitespace is removed; the remaining
     * note can contain at most 500 characters. minLength: 1.
     */
    "reason_message"?: string;
};
/** The modifier selections for one payment link line item when resolving a payment link. */
export type ResolvePaymentLinkLineItemModifiers = {
    /**
     * The buyer's modifier selections for the line item. Required, and `null` is not accepted.
     * Send an empty array when the buyer chose none. [] (Value): {@link
     * PublicCatalogModifierRequest}. A buyer's modifier choice for one line of a checkout started
     * without an API key.
     */
    "modifiers"?: Array<PublicCatalogModifierRequest>;
};
/** The modifier selections for one payment link line item when resolving a payment link. */
export type ResolvePaymentLinkLineItemModifiersInput = {
    /**
     * The buyer's modifier selections for the line item. Required, and `null` is not accepted.
     * Send an empty array when the buyer chose none. [] (Value): {@link
     * PublicCatalogModifierRequestInput}. A buyer's modifier choice for one line of a checkout
     * started without an API key.
     */
    "modifiers"?: Array<PublicCatalogModifierRequestInput>;
};
/** The request body for: Resolve payment link. */
export type ResolvePaymentLinkRequest = {
    /**
     * One attendee name per ticket on an event payment link, in line_items order: each tier's
     * tickets in turn, skipping tiers with quantity 0. The count must equal the tickets being
     * bought. Required when event_config.collect_attendee_names is true, and optional otherwise.
     * Flint trims each name, which must then be 1 to 200 characters. Duplicate names are allowed.
     * Flint copies the names onto the tickets when the order is paid, as each ticket's
     * attendee_name, and never stores them in metadata. minItems: 1. [] (Value): string.
     * minLength: 1.
     */
    "attendee_names"?: Array<string>;
    /**
     * Your reference for the buyer or cart this checkout is for, such as your user ID. It cannot
     * contain the NUL character. Copied to the checkout session and order, preserving all
     * characters exactly. Anyone with the link can change it, so do not use it as proof of who
     * paid. minLength: 1. maxLength: 255.
     */
    "client_reference"?: string;
    /**
     * Buyer answers keyed by custom field key. Checkbox answers must be exactly true or false as
     * strings, and a required checkbox must be true. Text answers must be one line without line
     * breaks or control characters. Text and textarea answers cannot contain Unicode bidirectional
     * embedding, override, or isolate characters. Text and textarea answers containing card
     * numbers return INVALID_REQUEST. Flint records the answers on the order and checkout session
     * in `custom_field_answers`; omitted and empty answers to optional fields are not recorded. *
     * (Value): string. minLength: 1.
     */
    "custom_field_values"?: Record<string, string>;
    /**
     * Modifier choices keyed by line item key, for catalog items. * (Value): {@link
     * ResolvePaymentLinkLineItemModifiers}. The modifier selections for one payment link line item
     * when resolving a payment link.
     */
    "modifiers"?: Record<string, ResolvePaymentLinkLineItemModifiers>;
    /**
     * Email to fill in on the next checkout step. The buyer can change it; it never links an
     * existing customer. Buyer-editable email prefill for payment-link checkout. It never
     * identifies a customer.
     */
    "prefill"?: SendOrderReceiptRequest;
    /**
     * Quantities keyed by line item key (line_items[].key), each within that item's min_quantity
     * and max_quantity. Event tiers accept 0. Whole-number quantities; fractional quantities are
     * not supported. * (Value): integer. Whole-number quantity value; fractional quantities are
     * not supported. Format: int32.
     */
    "quantity_overrides"?: Record<string, number>;
    /**
     * Private resolution context returned by GET /v1/payment-links/{payment_link_id}/public. Send
     * it unchanged when resolving the same link; read the link again after checkout_start_due_at.
     * minLength: 1.
     */
    "resolution_context": string;
    /**
     * Buyer choices for a subscription plan link. Line quantities must obey the plan line
     * adjustment policy exposed by subscription_preview.line_items. Subscription choices for a
     * checkout session: billing interval, interval count, line quantities, and gift recipient.
     */
    "subscription_terms"?: CheckoutSubscriptionTermsRequest;
    /**
     * Positive prices keyed by line item key, for items with allow_unit_price_adjustment, between
     * min_unit_price_money and max_unit_price_money. A donation link has one line item, keyed
     * donation. * (Value): object. *.amount (Required): integer string. Positive amount in the
     * currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a
     * floating-point number. Format: int64. minimum: 1. *.currency (Required): string.
     * Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3.
     * maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "unit_price_overrides"?: Record<string, {
        /**
         * Positive amount in the currency's minor unit, such as cents for USD. Use an integer
         * string (decimal digits), not a floating-point number. Format: int64. minimum: 1.
         */
        "amount": `${bigint}`;
        /**
         * Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength:
         * 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
         */
        "currency": string;
    }>;
    /**
     * Variant IDs keyed by line item key (line_items[].key), for lines with variant_ids. Each
     * selection must be offered by that line and priced in its current currency. Omit a key to use
     * default_variant_id; a line without a default requires a selection. Null is not accepted. *
     * (Value): string. minLength: 1. pattern: ^var_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "variant_selections"?: Record<string, string>;
};
/** The request body for: Resolve payment link. */
export type ResolvePaymentLinkRequestInput = {
    /**
     * One attendee name per ticket on an event payment link, in line_items order: each tier's
     * tickets in turn, skipping tiers with quantity 0. The count must equal the tickets being
     * bought. Required when event_config.collect_attendee_names is true, and optional otherwise.
     * Flint trims each name, which must then be 1 to 200 characters. Duplicate names are allowed.
     * Flint copies the names onto the tickets when the order is paid, as each ticket's
     * attendee_name, and never stores them in metadata. minItems: 1. [] (Value): string.
     * minLength: 1.
     */
    "attendee_names"?: Array<string>;
    /**
     * Your reference for the buyer or cart this checkout is for, such as your user ID. It cannot
     * contain the NUL character. Copied to the checkout session and order, preserving all
     * characters exactly. Anyone with the link can change it, so do not use it as proof of who
     * paid. minLength: 1. maxLength: 255.
     */
    "client_reference"?: string;
    /**
     * Buyer answers keyed by custom field key. Checkbox answers must be exactly true or false as
     * strings, and a required checkbox must be true. Text answers must be one line without line
     * breaks or control characters. Text and textarea answers cannot contain Unicode bidirectional
     * embedding, override, or isolate characters. Text and textarea answers containing card
     * numbers return INVALID_REQUEST. Flint records the answers on the order and checkout session
     * in `custom_field_answers`; omitted and empty answers to optional fields are not recorded. *
     * (Value): string. minLength: 1.
     */
    "custom_field_values"?: Record<string, string>;
    /**
     * Modifier choices keyed by line item key, for catalog items. * (Value): {@link
     * ResolvePaymentLinkLineItemModifiersInput}. The modifier selections for one payment link line
     * item when resolving a payment link.
     */
    "modifiers"?: Record<string, ResolvePaymentLinkLineItemModifiersInput>;
    /**
     * Email to fill in on the next checkout step. The buyer can change it; it never links an
     * existing customer. Buyer-editable email prefill for payment-link checkout. It never
     * identifies a customer.
     */
    "prefill"?: PaymentLinkResolvePrefillRequestInput;
    /**
     * Quantities keyed by line item key (line_items[].key), each within that item's min_quantity
     * and max_quantity. Event tiers accept 0. Whole-number quantities; fractional quantities are
     * not supported. * (Value): integer. Whole-number quantity value; fractional quantities are
     * not supported. Format: int32.
     */
    "quantity_overrides"?: Record<string, number>;
    /**
     * Private resolution context returned by GET /v1/payment-links/{payment_link_id}/public. Send
     * it unchanged when resolving the same link; read the link again after checkout_start_due_at.
     * minLength: 1.
     */
    "resolution_context": string;
    /**
     * Buyer choices for a subscription plan link. Line quantities must obey the plan line
     * adjustment policy exposed by subscription_preview.line_items. Subscription choices for a
     * checkout session: billing interval, interval count, line quantities, and gift recipient.
     */
    "subscription_terms"?: CheckoutSubscriptionTermsRequestInput;
    /**
     * Positive prices keyed by line item key, for items with allow_unit_price_adjustment, between
     * min_unit_price_money and max_unit_price_money. A donation link has one line item, keyed
     * donation. * (Value): object. *.amount (Required): integer string. Positive amount in the
     * currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a
     * floating-point number. Format: int64. minimum: 1. *.currency (Required): string.
     * Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3.
     * maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     */
    "unit_price_overrides"?: Record<string, {
        /**
         * Positive amount in the currency's minor unit, such as cents for USD. Use an integer
         * string (decimal digits), not a floating-point number. Format: int64. minimum: 1.
         */
        "amount": `${bigint}` | bigint;
        /**
         * Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength:
         * 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
         */
        "currency": string;
    }>;
    /**
     * Variant IDs keyed by line item key (line_items[].key), for lines with variant_ids. Each
     * selection must be offered by that line and priced in its current currency. Omit a key to use
     * default_variant_id; a line without a default requires a selection. Null is not accepted. *
     * (Value): string. minLength: 1. pattern: ^var_[0-9A-HJKMNP-TV-Z]{26}$.
     */
    "variant_selections"?: Record<string, string>;
};
/** A response containing `ResolvedPaymentLinkCheckout` data. */
export type ResolvePaymentLinkResponse = {
    /**
     * The buyer checkout session and its checkout credential, created from the payment link. The
     * buyer checkout session created from the payment link, with its launch credential and
     * optional buyer order. The checkout session with any newly issued checkout credential. Hosted
     * launches return url without checkout_auth_token. Headless launches return
     * checkout_auth_token without url. Customer binding confirmation returns its newly issued
     * credential for either surface. A session in which a buyer completes an order's payment.
     */
    "data": ResolvedPaymentLinkCheckout;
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
/** A listing, quantity, and optional selections for one cart line. */
export type ResolveShopLineItemRequest = {
    /**
     * Omit to apply defaults. Send an array to select exactly those modifiers. [] (Value): {@link
     * PublicCatalogModifierRequest}. A buyer's modifier choice for one line of a checkout started
     * without an API key.
     */
    "modifiers"?: Array<PublicCatalogModifierRequest>;
    /**
     * Quantity for this line. Defaults to 1, and fractional quantities are not supported. minimum:
     * 1. maximum: 9999. Default: 1.
     */
    "quantity"?: number;
    /** Listing on this shop. minLength: 1. Example: "shl_01KEZF7C005YZXRPWEH31ZXGKA". */
    "shop_listing_id": string;
    /**
     * Required when the listing has several sellable variants. Omit for bundles. minLength: 1.
     * Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id"?: string;
};
/** A listing, quantity, and optional selections for one cart line. */
export type ResolveShopLineItemRequestInput = {
    /**
     * Omit to apply defaults. Send an array to select exactly those modifiers. [] (Value): {@link
     * PublicCatalogModifierRequestInput}. A buyer's modifier choice for one line of a checkout
     * started without an API key.
     */
    "modifiers"?: Array<PublicCatalogModifierRequestInput>;
    /**
     * Quantity for this line. Defaults to 1, and fractional quantities are not supported. minimum:
     * 1. maximum: 9999. Default: 1.
     */
    "quantity"?: number;
    /** Listing on this shop. minLength: 1. Example: "shl_01KEZF7C005YZXRPWEH31ZXGKA". */
    "shop_listing_id": string;
    /**
     * Required when the listing has several sellable variants. Omit for bundles. minLength: 1.
     * Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     */
    "variant_id"?: string;
};
/** A cart to turn into a hosted checkout. */
export type ResolveShopRequest = {
    /**
     * Private random UUID version 4 shared by all checkout starts for one cart. Later resolves
     * with the same lines reuse its open checkout across resolution contexts and idempotency keys.
     * Changing the lines replaces the checkout only when its previous order can safely close
     * unpaid. Use a fresh key for a new cart after the order is paid or placed. Format: uuid.
     * minLength: 1.
     */
    "cart_key"?: string;
    /**
     * Buyer or cart reference copied to the order and checkout session. minLength: 1. maxLength:
     * 255.
     */
    "client_reference"?: string;
    /**
     * Cart lines in order. Lines may repeat a listing. minItems: 1. maxItems: 50. [] (Value):
     * {@link ResolveShopLineItemRequest}. A listing, quantity, and optional selections for one
     * cart line.
     */
    "line_items": Array<ResolveShopLineItemRequest>;
    /**
     * Buyer-editable email prefill. Buyer-editable email prefill for payment-link checkout. It
     * never identifies a customer.
     */
    "prefill"?: SendOrderReceiptRequest;
    /** Private resolution context from the public shop read. minLength: 1. */
    "resolution_context": string;
};
/** A cart to turn into a hosted checkout. */
export type ResolveShopRequestInput = {
    /**
     * Private random UUID version 4 shared by all checkout starts for one cart. Later resolves
     * with the same lines reuse its open checkout across resolution contexts and idempotency keys.
     * Changing the lines replaces the checkout only when its previous order can safely close
     * unpaid. Use a fresh key for a new cart after the order is paid or placed. Format: uuid.
     * minLength: 1.
     */
    "cart_key"?: string;
    /**
     * Buyer or cart reference copied to the order and checkout session. minLength: 1. maxLength:
     * 255.
     */
    "client_reference"?: string;
    /**
     * Cart lines in order. Lines may repeat a listing. minItems: 1. maxItems: 50. [] (Value):
     * {@link ResolveShopLineItemRequestInput}. A listing, quantity, and optional selections for
     * one cart line.
     */
    "line_items": Array<ResolveShopLineItemRequestInput>;
    /**
     * Buyer-editable email prefill. Buyer-editable email prefill for payment-link checkout. It
     * never identifies a customer.
     */
    "prefill"?: PaymentLinkResolvePrefillRequestInput;
    /** Private resolution context from the public shop read. minLength: 1. */
    "resolution_context": string;
};
/** A response containing `ResolvedShopCheckout` data. */
export type ResolveShopResponse = {
    /**
     * Resource, collection, or operation result returned by this request. The hosted checkout
     * launch with optional buyer checkout details and order.
     */
    "data": ResolvedShopCheckout;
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
