import type { RememberedBuyer } from './types-66.js';
import type { ResponseMeta, ResourceTimelineWebhookDeliveryAttemptEntry, ResourceTimelineWebhookEventEntry } from './types-68.js';
import type { InputValue, RequestOptions as RuntimeRequestOptions, CredentialProvider } from '../runtime.js';
import type {
    ConfigurationVersionRequestInput,
    CheckoutSubscriptionTermsRequest,
    CheckoutSubscriptionTermsRequestInput,
    CheckoutSubscriptionTerms,
    CheckoutTheme,
    CheckoutTipConfig
} from './types-8.js';
import type { GetReturnResponse } from './types-30.js';
import type {
    PublicDownload,
    PublicDownloadPreviousAttributes,
    PublicCatalogModifierRequest,
    PublicCatalogModifierRequestInput
} from './types-64.js';
import type { MerchantWebhookEnvelope, MoneyValue } from './types-48.js';
import type { InventoryProvenanceRequest, InventoryProvenanceRequestInput } from './types-35.js';
import type { CreateReportRequestInput } from './types-14.js';
import type { AuthMode } from './types-1.js';
import type { Credentials } from './types-16.js';
import type { CreateDemoSessionRequestInput } from './types-10.js';
import type { SendOrderReceiptRequest } from './types-73.js';
import type { PaymentLinkResolvePrefillRequestInput } from './types-57.js';
import type { BuyerCheckoutSessionWithSecret, BuyerCheckoutProblemResource } from './types-2.js';
import type { BuyerOrder, BuyerOrderPaymentAttempt, BuyerPaymentCollection, BuyerRefund } from './types-3.js';
import type { BuyerSetupCollection } from './types-4.js';
import type {
    CheckoutBuyerContact,
    CheckoutBuyerFields,
    CheckoutCustomTextConfig,
    CheckoutCustomerPrefill,
    CheckoutDerivedDeliveryResource,
    CheckoutGiftCardChallenge
} from './types-6.js';
import type {
    CheckoutMerchantSupport,
    CheckoutOnAccountTerms,
    CheckoutPaymentConfig,
    CheckoutPaymentMethodSave,
    CheckoutPrefill,
    CheckoutPromotionConfig,
    CheckoutRedirects,
    CheckoutSessionTax
} from './types-7.js';
import type { CustomField } from './types-17.js';
import type { Image } from './types-32.js';
import type { LegalSettings, LicenseKeyInventoryAvailability } from './types-41.js';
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
/**
 * The buyer checkout session created from the payment link, with its launch credential and
 * optional buyer order. The checkout session with any newly issued checkout credential. Hosted
 * launches return url without checkout_auth_token. Headless launches return checkout_auth_token
 * without url. Customer binding confirmation returns its newly issued credential for either
 * surface. A session in which a buyer completes an order's payment.
 */
export type ResolvedPaymentLinkCheckout = (Exclude<BuyerCheckoutSessionWithSecret & object, readonly unknown[]>)
    & ({
    /**
     * The buyer order included when a payment link creates a new hosted checkout with
     * include_checkout=true. A customer's purchase and its payment and fulfillment progress.
     */
    "checkout_order"?: BuyerOrder;
});
/** The hosted checkout launch with optional buyer checkout details and order. */
export type ResolvedShopCheckout = {
    /**
     * The payment attempt now collecting this checkout's order, the same attempt as the order's
     * active_payment_attempt. Read it to recover after losing a pay response, and resume it only
     * when is_resumable is true. Omitted when no attempt is active. Pending actions that open a
     * URL are left out; the pay response carries them. An attempt to pay an order.
     */
    "active_payment_attempt"?: BuyerOrderPaymentAttempt;
    /**
     * Contact the buyer entered in checkout before paying, saved with the session's checkout
     * credential. Separate from merchant-supplied prefill and customer_prefill from the customer
     * record. Omitted until the buyer saves or clears a field. When a checkout session payment
     * omits buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint clears the
     * contact 30 days after the session ends, and when a customer linked to the session is
     * deleted. Buyer contact supplied with payment or saved during checkout.
     */
    "buyer_contact"?: CheckoutBuyerContact;
    /**
     * What checkout asks the buyer for. Address and contact requirements use your checkout
     * settings when omitted. Company name collection and marketing opt-in are off unless
     * configured here.
     */
    "buyer_fields"?: CheckoutBuyerFields;
    /**
     * Whether the order is eligible for repricing and the merchant has an active price list with
     * at least one price. This flag is independent of the buyer's email. Returned only to the
     * checkout credential. Returned only to the checkout credential; never in webhook payloads.
     */
    "can_apply_customer_prices"?: boolean;
    /**
     * Whether to offer promotion-code entry now. True only while the session is open, is not in
     * recovery, and merchant promotion policy allows codes. An explicit
     * promotion_config.codes_enabled wins; null offers entry only when this merchant has an active
     * code promotion whose schedule includes now, in the session's environment. Recomputed on each
     * read. This hint does not change code admission: checkout lifecycle, promotion_config, and
     * merchant policy still apply.
     */
    "can_apply_promotion_code"?: boolean;
    /**
     * Whether this open checkout can request an identify_customer email code. The order and the
     * calling credential have no customer, and email verification is available. Returned only to
     * the checkout credential. Returned only to the checkout credential; never in webhook
     * payloads.
     */
    "can_identify_customer"?: boolean;
    /**
     * Whether the buyer is eligible to order on account with this credential. The order is ready
     * to place on account now when supported_actions includes place_on_account. Present when
     * payments.on_account_enabled is true. Returned only to the checkout credential; never in
     * webhook payloads.
     */
    "can_place_on_account"?: boolean;
    /**
     * Whether checkout offers the buyer the option to save the card they type for faster checkout
     * at this merchant. When true, PayOrder accepts save_payment_method: true for one newly
     * collected card. False when the merchant turned checkout.saved_payment_details off, customer
     * accounts are merchant hosted, card is not an available payment option, the checkout collects
     * an invoice, a subscription, or a return, or the checkout acts for no customer and Flint
     * cannot email the buyer a verification code. Returned only to the checkout credential; never
     * in webhook payloads.
     */
    "can_save_payment_method"?: boolean;
    /**
     * Whether the buyer can save the card they type by giving a US or Canadian mobile phone number
     * with the payment, in save_payment_method_phone on POST /v1/orders/{order_id}/pay, and
     * confirming it with a texted code after paying. True while Flint can send texts and either
     * save_payment_method_requires_verification is true, so the number replaces confirming an
     * email before paying, or the checkout acts for the customer whose email the buyer confirmed
     * with this credential, so the number joins that customer's saved details once the buyer
     * confirms it. Returned only to the checkout credential; never in webhook payloads.
     */
    "can_save_payment_method_with_phone"?: boolean;
    /**
     * The buyer order included when the shop creates a new hosted checkout with
     * include_checkout=true. A customer's purchase and its payment and fulfillment progress.
     */
    "checkout_order"?: BuyerOrder;
    /** Checkout session ID. Example: "cs_01KEZF7C004JRWFW43H037MQRN". */
    "checkout_session_id": string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at"?: string;
    /**
     * Questions defined for this session, in display order. Returns an empty list when there are
     * no session questions. Older stored responses and webhook payloads may omit this field.
     * maxItems: 20. [] (Value): {@link CustomField}. A question for the buyer during checkout. The
     * key identifies the answer and the array determines display order.
     */
    "custom_fields"?: Array<CustomField>;
    /**
     * The custom text this session shows in checkout. Custom text shown in checkout: an order
     * summary message and a shipping address label.
     */
    "custom_text"?: CheckoutCustomTextConfig;
    /**
     * The store's customer account, where the buyer can see this purchase and manage a
     * subscription it starts. A stable link that opens the account wherever the merchant's
     * `customer_account` settings put it; the buyer signs in there if needed. Pass it as Apple
     * Pay's `managementURL` for a subscription. Omitted from webhooks, and when the account can't
     * be resolved. Format: uri. Example: "https://example.com/receipt".
     */
    "customer_account_url"?: string;
    /**
     * The customer of the session's order. Omitted when the order has none. A checkout credential
     * issued for this session acts for this customer. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Contact and default addresses of the customer the checkout acts for, with the recipient name
     * on its default shipping address: the customer the merchant created the session for, or the
     * customer whose email the buyer confirmed in it. Present on GET and PATCH responses while the
     * session is open and acts for a customer. Separate from merchant-supplied prefill and
     * buyer_contact saved by the buyer. Returned only to the checkout credential; never in webhook
     * payloads. Details the buyer's checkout can prefill from the customer it acts for.
     */
    "customer_prefill"?: CheckoutCustomerPrefill;
    /**
     * Current delivery choices for Flint-owned pricing. External pricing reports
     * requires_explicit_quote; reading this field does not request a delivery quote. Omitted when
     * the session is not open, has no order, or Flint cannot read its delivery. The delivery
     * options Flint derived for a checkout as a buyer sees them: choice groups, input
     * requirements, and evaluation status.
     */
    "delivery"?: CheckoutDerivedDeliveryResource;
    /**
     * Immutable delivery method assignment captured when the checkout was created. [] (Value):
     * string. Example: "dmet_01KEZF7C00YSG3X2D1TZJ36TM0".
     */
    "delivery_method_ids"?: Array<string>;
    /**
     * Whether the order has at least one remaining quote-resolved fulfillment choice that must be
     * selected before payment.
     */
    "delivery_selection_required"?: boolean;
    /** Session expiry. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "expires_at": string;
    /**
     * The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions,
     * which take their deadline from the invoice. Format: int64.
     */
    "expires_in_seconds"?: number;
    /**
     * Where the buyer completes a gift card challenge for this checkout. Returned on
     * single-session reads, session create and update responses, checkout launch results, and
     * customer verification confirmation results while the session is open and can show the
     * challenge. Omitted from lists, webhooks, expanded resources, and delivery selection results.
     * A URL to load in an iframe when applying a gift card returns `GIFT_CARD_CHALLENGE_REQUIRED`.
     */
    "gift_card_challenge"?: CheckoutGiftCardChallenge;
    /**
     * Stock for order lines that use imported license keys. Returned when reading an open or
     * partially paid checkout session or launching an open session, while the order remains open
     * and has not been paid in full. Keys held for the order count as available. For each pool,
     * Flint divides available keys by the most keys any one line needs per unit, then rounds down.
     * Components of a bundle that use the same pool count together. Flint checks each pool against
     * the order's total demand. It reports the pool with the fewest purchase units within the
     * highest-priority status, in order of out_of_stock, low_stock, then in_stock. This check
     * holds no stock. Current stock of imported license keys for a purchase. Generated keys have
     * no pool stock limit.
     */
    "inventory_availability"?: LicenseKeyInventoryAvailability;
    /**
     * ID of the invoice a session of type invoice collects payment for. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     */
    "invoice_id"?: string;
    /**
     * Whether the checkout is in its payment recovery window after its deadline. The checkout
     * credential can recover only an attempt it started. Merchant reads can also report a
     * merchant-started attempt.
     */
    "is_in_recovery"?: boolean;
    /**
     * The terms and policy links this session shows the buyer, and whether the buyer must accept
     * the terms. Legal settings for a checkout: whether buyers must accept terms, and links to the
     * terms, refund policy, shipping policy, and contract.
     */
    "legal"?: LegalSettings;
    /**
     * The merchant's square icon, shown in browser tabs and compact headers. Returned by `GET
     * /v1/checkout-sessions/{checkout_session_id}` when the merchant has one; other responses and
     * webhooks omit it. An image with its URL, size, and alt text.
     */
    "merchant_icon"?: Image;
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". */
    "merchant_id"?: string;
    /**
     * The merchant's logo. Returned by `GET /v1/checkout-sessions/{checkout_session_id}` when the
     * merchant has one; other responses and webhooks omit it. An image with its URL, size, and alt
     * text.
     */
    "merchant_logo"?: Image;
    /**
     * The merchant's business name, which hosted checkout shows when `theme.title` is unset. Reads
     * `Merchant` when the merchant has not set a business name. Returned by `GET
     * /v1/checkout-sessions/{checkout_session_id}`; other responses and webhooks omit it.
     */
    "merchant_name"?: string;
    /**
     * How the buyer can reach the merchant for help: the support email, phone, and URL the
     * merchant set. Present on GET and PATCH responses when the merchant set at least one of them.
     * Show it where your checkout tells the buyer to contact the merchant, such as an expired or
     * closed checkout, or your receipt. Returned only to the checkout credential; never in webhook
     * payloads. The merchant's support contact. Each field is omitted when the merchant has not
     * set it.
     */
    "merchant_support"?: CheckoutMerchantSupport;
    /**
     * ID of the invoice Flint issued when the buyer placed the order on account. Example:
     * "inv_01KEZF7C00A5GEBMWHEAJFSAR4".
     */
    "on_account_invoice_id"?: string;
    /**
     * The invoice terms shown to the buyer. Present when can_place_on_account is true, or after
     * placement when the credential acts for the customer and the terms are available. If the
     * placement response omits them, read the placed checkout session to retrieve them. Returned
     * only to the checkout credential; never in webhook payloads. Invoice terms for an eligible
     * on-account order.
     */
    "on_account_terms"?: CheckoutOnAccountTerms;
    /**
     * The first reason this credential cannot place the order on account. Null when
     * can_place_on_account is true. Present when payments.on_account_enabled is true. Returned
     * only to the checkout credential; never in webhook payloads. Value enum:
     * "verification_required", "customer_not_approved", "payment_terms_missing",
     * "customer_email_missing", "order_not_eligible", "gift_card_applied",
     * "currency_not_supported", "credit_limit_exceeded", "payment_in_progress", null.
     */
    "on_account_unavailable_reason"?: "verification_required"
        | "customer_not_approved"
        | "payment_terms_missing"
        | "customer_email_missing"
        | "order_not_eligible"
        | "gift_card_applied"
        | "currency_not_supported"
        | "credit_limit_exceeded"
        | "payment_in_progress"
        | null
        | (string & {})
        | null;
    /** ID of the order created from the cart. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "order_id": string;
    /**
     * Whether at least one saved card this checkout lists would be refused for the current
     * delivery destination because the paying credential last confirmed a code more than 15
     * minutes ago. Request a code with purpose pay_to_new_address, without email or channel, and
     * confirm it with this credential before paying. A Flint wallet card can still pay to an
     * address in that wallet while this is true for a store saved card. Pickup and orders that
     * ship nothing never require this verification. Returned only to the checkout credential.
     * Returned only to the checkout credential; never in webhook payloads.
     */
    "pay_to_new_address_requires_verification"?: boolean;
    /**
     * Guidance for collecting a payment source. Checkout-credential reads include it only while
     * the session is open. Returned only to the checkout credential; never in webhook payloads.
     * What a client needs to collect payment for a buyer's order. The `stripe` field holds the
     * Stripe values.
     */
    "payment_collection"?: BuyerPaymentCollection;
    /**
     * IDs of the payment intents for the session's order. Absent when the order has none. []
     * (Value): string. Example: "pi_01KEZF7C00G8H9D509YEV22P7R".
     */
    "payment_intent_ids"?: Array<string>;
    /**
     * ID of the payment link the session was started from. Absent when it was not started from a
     * payment link. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     */
    "payment_link_id"?: string;
    /**
     * The current image of the payment link that opened this session. Returned by `GET
     * /v1/checkout-sessions/{checkout_session_id}` when that link has an image; other responses
     * and webhooks omit it. An image with its URL, size, and alt text.
     */
    "payment_link_image"?: Image;
    /**
     * The card the buyer saved pending with this checkout's payment, and whether they confirmed
     * it. Present on GET and PATCH responses after a payment that paid the order in full, or that
     * was approved for the merchant to capture later, and saved a card this way. Without a number,
     * confirmation requires an emailed code. A checkout whose payment is approved stays open until
     * the capture. Returned only to the checkout credential; never in webhook payloads. A card the
     * buyer saved with this checkout's payment that waits for a code. It works for nothing until
     * the buyer confirms it with a code: request one with POST
     * /v1/checkout-sessions/{checkout_session_id}/customer-verifications and purpose
     * confirm_saved_payment_method.
     */
    "payment_method_save"?: CheckoutPaymentMethodSave;
    /**
     * Headless sessions only. Absolute HTTPS URL on your site where Flint sends the buyer after a
     * redirect payment such as Affirm, whatever the outcome; read the session there to show the
     * result. Required when the session offers affirm. It can't contain credentials, a query
     * string, or a fragment. Query strings are deliberately excluded so credentials and provider
     * state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as
     * https://shop.example/return/sub_123. Test mode also accepts http loopback URLs. Up to 2,048
     * characters. Format: uri. maxLength: 2048. Example: "https://example.com/receipt".
     */
    "payment_return_url"?: string;
    /**
     * Configured payment options for merchant credentials; currently available payment options for
     * the checkout credential. Payment settings for a checkout: the enabled payment options and a
     * note shown with payment.
     */
    "payments"?: CheckoutPaymentConfig;
    /**
     * Contact details and addresses to fill in for the buyer, who can change them. For a customer
     * with saved addresses, Flint fills in any address you leave out, and reads include it. With
     * quick_pay or subscription_plan and automatic tax on, a prefilled address sets the order's
     * tax location. Not changed by what the buyer types; for that, read buyer_contact.
     * customer_prefill is what the checkout credential reads from the customer record.
     */
    "prefill"?: CheckoutPrefill;
    /**
     * Named conditions that affect checkout completion. Follow each problem's remediation action
     * instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means
     * another payment for the order must finish before this checkout can complete. When Flint
     * cannot read the checkout's delivery, the read still succeeds and reports
     * delivery_unreadable; its remediation says whether reading the session again can succeed, and
     * its next action's reason_code names the error. [] (Value): {@link
     * BuyerCheckoutProblemResource}. A checkout problem shown to the buyer, including whether it
     * blocks completion and how to resolve it.
     */
    "problems"?: Array<BuyerCheckoutProblemResource>;
    /**
     * Whether automatic promotions apply to this session and whether the buyer can enter promotion
     * codes. Promotion settings for a checkout: whether automatic promotions apply and whether the
     * buyer can apply promotion codes.
     */
    "promotion_config"?: CheckoutPromotionConfig;
    /**
     * When the restricted payment-attempt recovery window ends. `null` when the session has no
     * recovery window. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "recovery_expires_at"?: string | null;
    /**
     * The payment attempt in the recovery window. Only merchant reads report a merchant-started
     * attempt. Example: "opat_01KEZF7C00B5PW9F2R8A4YSH5D".
     */
    "recovery_payment_attempt_id"?: string;
    /**
     * Where hosted checkout sends the buyer. Not allowed when surface is headless; use
     * payment_return_url.
     */
    "redirects"?: CheckoutRedirects;
    /**
     * All buyer-visible refunds on this session’s order, including refunds made by the store. Uses
     * the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an
     * array, with [] when there are none, and omitted from other responses and webhooks. A failed
     * refund with failure_reason refund_abandoned could not be completed: tell the buyer to
     * contact the store to get their money back. [] (Value): {@link BuyerRefund}. Money returned
     * against a collected payment.
     */
    "refunds"?: Array<BuyerRefund>;
    /**
     * Whether saving a new card or using saved cards needs the buyer to confirm their email with a
     * code. A new card can be saved pending with the payment and confirmed on the receipt; using
     * saved cards still needs the code before paying. True when can_save_payment_method is true
     * and the checkout acts for no customer for this credential: the merchant created it without
     * one, and either the buyer has not confirmed an email with this credential, or the customer
     * whose email they confirmed has since changed that email or been deleted. A credential other
     * than the one a confirmation returned, such as the hosted checkout link opened on another
     * device, reads true. Send the code with POST
     * /v1/checkout-sessions/{checkout_session_id}/customer-verifications. False while the checkout
     * acts for a customer, and whenever can_save_payment_method is false. Returned only to the
     * checkout credential; never in webhook payloads.
     */
    "save_payment_method_requires_verification"?: boolean;
    /**
     * What save_payment_method keeps, present when can_save_payment_method is true: card, a card
     * the buyer types into checkout. Show the save option with that payment method only. A pay
     * request that sends save_payment_method: true with Apple Pay, Google Pay, a bank account, or
     * Affirm, through a confirmation token created with setup_future_usage none, still pays, and
     * its payment attempt's payment_method_save reports not_saved. The values can grow. Returned
     * only to the checkout credential; never in webhook payloads. [] enum: "card". [] (Value):
     * string. Value enum: "card".
     */
    "save_payment_method_types"?: Array<"card" | (string & {})>;
    /**
     * Guidance for collecting a payment method to save. Checkout-credential reads include it only
     * while the session is open. Returned only to the checkout credential; never in webhook
     * payloads. Client guidance for saving a payment method on the merchant's connected account.
     */
    "setup_collection"?: BuyerSetupCollection;
    /** ID of the shop. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". */
    "shop_id": string;
    /**
     * Whether Flint's hosted pages show the Powered by Flint mark for this merchant. `false` when
     * the merchant's agreement with Flint removes it. Returned by `GET
     * /v1/checkout-sessions/{checkout_session_id}`; other responses and webhooks omit it.
     */
    "show_flint_mark"?: boolean;
    /**
     * Checkout session status. Resolve succeeds only while the session is open. Value enum:
     * "open", "paid", "partially_paid", "expired", "closed", "invalidated", "placed".
     */
    "status": "open" | "paid" | "partially_paid" | "expired" | "closed" | "invalidated" | "placed" | (string & {});
    /**
     * ID of the subscription plan a session of type `subscription_plan` signs the buyer up for.
     * Absent for other types. Example: "plan_01KEZF7C004CY5ZR33XST2AASV".
     */
    "subscription_plan_id"?: string;
    /**
     * Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order
     * was created, so later plan changes do not alter them. Absent when the checkout starts no
     * subscription. Renewal terms a subscription checkout commits the buyer to. Frozen when the
     * session's order was created, so later plan changes do not alter them.
     */
    "subscription_terms"?: CheckoutSubscriptionTerms;
    /**
     * ID of the session that replaced this one. Present when `terminal_reason` is `superseded`.
     * Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     */
    "superseding_checkout_session_id"?: string;
    /**
     * How the session is presented to the buyer. A hosted session has a `url` on Flint's checkout
     * page; a headless one is rendered on your own page. Value enum: "hosted", "headless".
     */
    "surface"?: "hosted" | "headless" | (string & {});
    /**
     * The session's tax settings. Omitted when the session sets none. Tax settings of a checkout
     * session: whether it collects tax and any tax location the merchant fixed.
     */
    "tax"?: CheckoutSessionTax;
    /**
     * Why the session ended. The checkout credential can still read its own closed, expired, or
     * placed session. placed_on_account means the buyer placed the order and Flint issued its
     * invoice. order_paid_elsewhere applies only to invalidated sessions when payment succeeds or
     * partially succeeds outside the session. order_mutated applies when an edit closes or
     * completes its order, or ends an invoice, return-resolution, or subscription-plan session.
     * Other merchant edits keep hosted and headless sessions open. A session already past
     * expires_at ends with expired before the edit is applied. Value enum: "payment_succeeded",
     * "payment_partially_succeeded", "expired", "closed_by_merchant", "order_mutated",
     * "superseded", "order_paid_elsewhere", "invoice_paid_elsewhere", "invoice_voided",
     * "invoice_uncollectible", "invoice_balance_changed", "placed_on_account".
     */
    "terminal_reason"?: "payment_succeeded"
        | "payment_partially_succeeded"
        | "expired"
        | "closed_by_merchant"
        | "order_mutated"
        | "superseded"
        | "order_paid_elsewhere"
        | "invoice_paid_elsewhere"
        | "invoice_voided"
        | "invoice_uncollectible"
        | "invoice_balance_changed"
        | "placed_on_account"
        | (string & {});
    /**
     * The theme checkout renders with: your branding settings, with the session's `title`,
     * `primary_color`, and `accent_color` over them. A session sets only those three; the other
     * fields come from branding settings. Omitted when neither sets a value. Colors, corner
     * radius, font family, and title that style a checkout, taken from the session or link theme
     * or the merchant's branding settings.
     */
    "theme"?: CheckoutTheme;
    /**
     * The tip options this session offers the buyer. Tip settings for a checkout: whether tips are
     * enabled, the percent or fixed amount options, the default tip, and custom tips.
     */
    "tip"?: CheckoutTipConfig;
    /**
     * How checkout started. Value enum: "order", "quick_pay", "subscription_plan", "invoice",
     * "payment_link", "shop".
     */
    "type": "order" | "quick_pay" | "subscription_plan" | "invoice" | "payment_link" | "shop" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at"?: string;
    /**
     * Hosted checkout launch URL containing a private token. Format: uri. Example:
     * "https://example.com/receipt".
     */
    "url": string;
    /**
     * Persisted version of this resource's owned state. Expanded resources and external
     * observations can change independently. Format: uint64. minimum: 1.
     */
    "version"?: number;
};
/** A reference to another resource by `resource_type` and `resource_id`. */
export type ResourceReference = {
    /** Public Flint ID of the referenced resource. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "resource_id": string;
    /**
     * Public resource kind identified by resource_id, such as payment_intent for a payment.
     * Example: "order". Value enum: "api_key", "api_request_log", "balance",
     * "balance_transaction", "bundle", "bundle_component", "category", "checkout_session",
     * "checkout_session_customer_verification", "credit_note", "credit_note_allocation",
     * "custom_domain", "customer", "customer_address", "customer_deletion_request",
     * "customer_email_preferences", "customer_session", "customer_tax_exemption",
     * "customer_verification", "delivery_choice_group", "delivery_location_set",
     * "delivery_method", "delivery_profile", "delivery_quote", "delivery_rate",
     * "delivery_rate_callback", "delivery_revocation", "delivery_selection", "delivery_zone",
     * "demo_session", "device", "discount", "dispute", "email_change_request",
     * "environment_grant", "file", "flint_wallet", "flint_wallet_card", "fraud_warning",
     * "fulfillment", "fulfillment_event", "fulfillment_notification", "gift_card",
     * "gift_card_funding_disposition", "gift_card_import_allowance", "gift_card_load",
     * "gift_card_notification", "gift_card_redemption", "gift_card_transaction", "image",
     * "import", "import_entry", "inventory_adjustment", "inventory_allocation_policy",
     * "inventory_allocation_policy_revision", "inventory_count", "inventory_item",
     * "inventory_level", "inventory_movement", "inventory_receipt", "inventory_reservation",
     * "inventory_reservation_line", "inventory_transfer", "inventory_transfer_line", "invoice",
     * "invoice_delivery_attempt", "invoice_late_fee", "invoice_line_item",
     * "invoice_manual_payment", "invoice_payment_attempt", "invoice_payment_term", "license_key",
     * "license_key_activation", "license_key_pool", "license_key_pool_key", "location",
     * "loyalty_account", "loyalty_earning_rule", "loyalty_program", "loyalty_reward",
     * "loyalty_transaction", "merchant", "merchant_billing_balance", "merchant_billing_entry",
     * "merchant_billing_invoice", "merchant_signup", "modifier", "modifier_group", "modifier_set",
     * "notification_contact", "order", "order_charge", "order_edit", "order_line_item",
     * "order_line_item_modifier", "order_payment_attempt", "package", "package_item",
     * "partner_app", "partner_app_credential", "partner_app_install", "payment_attempt",
     * "payment_intent", "payment_link", "payment_link_custom_field", "payment_link_line_item",
     * "payment_method", "payment_method_domain", "payment_review", "payment_split", "payout",
     * "payout_destination", "payout_settings", "platform_fee", "platform_fee_balance_transaction",
     * "platform_fee_payout", "price_list", "price_list_price", "product", "product_option",
     * "product_option_value", "product_variant", "promotion", "promotion_code",
     * "purchase_refund_allocation", "reader", "refund", "refund_allocation",
     * "refund_line_item_adjustment", "remembered_buyer", "report", "report_download", "return",
     * "return_activity", "return_disposition", "return_inspection", "return_inspection_line_item",
     * "return_line_item", "return_policy", "return_policy_revision", "return_reason",
     * "return_receipt", "return_receipt_line_item", "return_resolution", "risk_list",
     * "risk_list_item", "risk_rule", "sandbox", "settings", "shipment", "shop", "shop_listing",
     * "subscription", "subscription_delivery_migration", "subscription_line_item",
     * "subscription_offer", "subscription_payment_retry", "subscription_plan",
     * "subscription_plan_line_item", "tax_calculation_callback", "tax_connection",
     * "tax_registration", "test_clock", "ticket", "user", "webhook_delivery", "webhook_endpoint",
     * "webhook_event", "workload_identity".
     */
    "resource_type": "api_key"
        | "api_request_log"
        | "balance"
        | "balance_transaction"
        | "bundle"
        | "bundle_component"
        | "category"
        | "checkout_session"
        | "checkout_session_customer_verification"
        | "credit_note"
        | "credit_note_allocation"
        | "custom_domain"
        | "customer"
        | "customer_address"
        | "customer_deletion_request"
        | "customer_email_preferences"
        | "customer_session"
        | "customer_tax_exemption"
        | "customer_verification"
        | "delivery_choice_group"
        | "delivery_location_set"
        | "delivery_method"
        | "delivery_profile"
        | "delivery_quote"
        | "delivery_rate"
        | "delivery_rate_callback"
        | "delivery_revocation"
        | "delivery_selection"
        | "delivery_zone"
        | "demo_session"
        | "device"
        | "discount"
        | "dispute"
        | "email_change_request"
        | "environment_grant"
        | "file"
        | "flint_wallet"
        | "flint_wallet_card"
        | "fraud_warning"
        | "fulfillment"
        | "fulfillment_event"
        | "fulfillment_notification"
        | "gift_card"
        | "gift_card_funding_disposition"
        | "gift_card_import_allowance"
        | "gift_card_load"
        | "gift_card_notification"
        | "gift_card_redemption"
        | "gift_card_transaction"
        | "image"
        | "import"
        | "import_entry"
        | "inventory_adjustment"
        | "inventory_allocation_policy"
        | "inventory_allocation_policy_revision"
        | "inventory_count"
        | "inventory_item"
        | "inventory_level"
        | "inventory_movement"
        | "inventory_receipt"
        | "inventory_reservation"
        | "inventory_reservation_line"
        | "inventory_transfer"
        | "inventory_transfer_line"
        | "invoice"
        | "invoice_delivery_attempt"
        | "invoice_late_fee"
        | "invoice_line_item"
        | "invoice_manual_payment"
        | "invoice_payment_attempt"
        | "invoice_payment_term"
        | "license_key"
        | "license_key_activation"
        | "license_key_pool"
        | "license_key_pool_key"
        | "location"
        | "loyalty_account"
        | "loyalty_earning_rule"
        | "loyalty_program"
        | "loyalty_reward"
        | "loyalty_transaction"
        | "merchant"
        | "merchant_billing_balance"
        | "merchant_billing_entry"
        | "merchant_billing_invoice"
        | "merchant_signup"
        | "modifier"
        | "modifier_group"
        | "modifier_set"
        | "notification_contact"
        | "order"
        | "order_charge"
        | "order_edit"
        | "order_line_item"
        | "order_line_item_modifier"
        | "order_payment_attempt"
        | "package"
        | "package_item"
        | "partner_app"
        | "partner_app_credential"
        | "partner_app_install"
        | "payment_attempt"
        | "payment_intent"
        | "payment_link"
        | "payment_link_custom_field"
        | "payment_link_line_item"
        | "payment_method"
        | "payment_method_domain"
        | "payment_review"
        | "payment_split"
        | "payout"
        | "payout_destination"
        | "payout_settings"
        | "platform_fee"
        | "platform_fee_balance_transaction"
        | "platform_fee_payout"
        | "price_list"
        | "price_list_price"
        | "product"
        | "product_option"
        | "product_option_value"
        | "product_variant"
        | "promotion"
        | "promotion_code"
        | "purchase_refund_allocation"
        | "reader"
        | "refund"
        | "refund_allocation"
        | "refund_line_item_adjustment"
        | "remembered_buyer"
        | "report"
        | "report_download"
        | "return"
        | "return_activity"
        | "return_disposition"
        | "return_inspection"
        | "return_inspection_line_item"
        | "return_line_item"
        | "return_policy"
        | "return_policy_revision"
        | "return_reason"
        | "return_receipt"
        | "return_receipt_line_item"
        | "return_resolution"
        | "risk_list"
        | "risk_list_item"
        | "risk_rule"
        | "sandbox"
        | "settings"
        | "shipment"
        | "shop"
        | "shop_listing"
        | "subscription"
        | "subscription_delivery_migration"
        | "subscription_line_item"
        | "subscription_offer"
        | "subscription_payment_retry"
        | "subscription_plan"
        | "subscription_plan_line_item"
        | "tax_calculation_callback"
        | "tax_connection"
        | "tax_registration"
        | "test_clock"
        | "ticket"
        | "user"
        | "webhook_delivery"
        | "webhook_endpoint"
        | "webhook_event"
        | "workload_identity"
        | (string & {});
};
export type ResourceReferencePreviousAttributes = {
    /**
     * Public Flint ID of the referenced resource. anyOf[1] (Value): string. Public Flint ID of the
     * referenced resource. Example: "ord_01KEZF7C0054GQKJ142A8X367A". anyOf[2] (Value): null.
     */
    "resource_id"?: ((string) | (null));
    /**
     * Public resource kind identified by resource_id, such as payment_intent for a payment. Value
     * enum: "api_key", "api_request_log", "balance", "balance_transaction", "bundle",
     * "bundle_component", "category", "checkout_session",
     * "checkout_session_customer_verification", "credit_note", "credit_note_allocation",
     * "custom_domain", "customer", "customer_address", "customer_deletion_request",
     * "customer_email_preferences", "customer_session", "customer_tax_exemption",
     * "customer_verification", "delivery_choice_group", "delivery_location_set",
     * "delivery_method", "delivery_profile", "delivery_quote", "delivery_rate",
     * "delivery_rate_callback", "delivery_revocation", "delivery_selection", "delivery_zone",
     * "demo_session", "device", "discount", "dispute", "email_change_request",
     * "environment_grant", "file", "flint_wallet", "flint_wallet_card", "fraud_warning",
     * "fulfillment", "fulfillment_event", "fulfillment_notification", "gift_card",
     * "gift_card_funding_disposition", "gift_card_import_allowance", "gift_card_load",
     * "gift_card_notification", "gift_card_redemption", "gift_card_transaction", "image",
     * "import", "import_entry", "inventory_adjustment", "inventory_allocation_policy",
     * "inventory_allocation_policy_revision", "inventory_count", "inventory_item",
     * "inventory_level", "inventory_movement", "inventory_receipt", "inventory_reservation",
     * "inventory_reservation_line", "inventory_transfer", "inventory_transfer_line", "invoice",
     * "invoice_delivery_attempt", "invoice_late_fee", "invoice_line_item",
     * "invoice_manual_payment", "invoice_payment_attempt", "invoice_payment_term", "license_key",
     * "license_key_activation", "license_key_pool", "license_key_pool_key", "location",
     * "loyalty_account", "loyalty_earning_rule", "loyalty_program", "loyalty_reward",
     * "loyalty_transaction", "merchant", "merchant_billing_balance", "merchant_billing_entry",
     * "merchant_billing_invoice", "merchant_signup", "modifier", "modifier_group", "modifier_set",
     * "notification_contact", "order", "order_charge", "order_edit", "order_line_item",
     * "order_line_item_modifier", "order_payment_attempt", "package", "package_item",
     * "partner_app", "partner_app_credential", "partner_app_install", "payment_attempt",
     * "payment_intent", "payment_link", "payment_link_custom_field", "payment_link_line_item",
     * "payment_method", "payment_method_domain", "payment_review", "payment_split", "payout",
     * "payout_destination", "payout_settings", "platform_fee", "platform_fee_balance_transaction",
     * "platform_fee_payout", "price_list", "price_list_price", "product", "product_option",
     * "product_option_value", "product_variant", "promotion", "promotion_code",
     * "purchase_refund_allocation", "reader", "refund", "refund_allocation",
     * "refund_line_item_adjustment", "remembered_buyer", "report", "report_download", "return",
     * "return_activity", "return_disposition", "return_inspection", "return_inspection_line_item",
     * "return_line_item", "return_policy", "return_policy_revision", "return_reason",
     * "return_receipt", "return_receipt_line_item", "return_resolution", "risk_list",
     * "risk_list_item", "risk_rule", "sandbox", "settings", "shipment", "shop", "shop_listing",
     * "subscription", "subscription_delivery_migration", "subscription_line_item",
     * "subscription_offer", "subscription_payment_retry", "subscription_plan",
     * "subscription_plan_line_item", "tax_calculation_callback", "tax_connection",
     * "tax_registration", "test_clock", "ticket", "user", "webhook_delivery", "webhook_endpoint",
     * "webhook_event", "workload_identity". anyOf[1] (Value): string. Public resource kind
     * identified by resource_id, such as payment_intent for a payment. Example: "order". Value
     * enum: "api_key", "api_request_log", "balance", "balance_transaction", "bundle",
     * "bundle_component", "category", "checkout_session",
     * "checkout_session_customer_verification", "credit_note", "credit_note_allocation",
     * "custom_domain", "customer", "customer_address", "customer_deletion_request",
     * "customer_email_preferences", "customer_session", "customer_tax_exemption",
     * "customer_verification", "delivery_choice_group", "delivery_location_set",
     * "delivery_method", "delivery_profile", "delivery_quote", "delivery_rate",
     * "delivery_rate_callback", "delivery_revocation", "delivery_selection", "delivery_zone",
     * "demo_session", "device", "discount", "dispute", "email_change_request",
     * "environment_grant", "file", "flint_wallet", "flint_wallet_card", "fraud_warning",
     * "fulfillment", "fulfillment_event", "fulfillment_notification", "gift_card",
     * "gift_card_funding_disposition", "gift_card_import_allowance", "gift_card_load",
     * "gift_card_notification", "gift_card_redemption", "gift_card_transaction", "image",
     * "import", "import_entry", "inventory_adjustment", "inventory_allocation_policy",
     * "inventory_allocation_policy_revision", "inventory_count", "inventory_item",
     * "inventory_level", "inventory_movement", "inventory_receipt", "inventory_reservation",
     * "inventory_reservation_line", "inventory_transfer", "inventory_transfer_line", "invoice",
     * "invoice_delivery_attempt", "invoice_late_fee", "invoice_line_item",
     * "invoice_manual_payment", "invoice_payment_attempt", "invoice_payment_term", "license_key",
     * "license_key_activation", "license_key_pool", "license_key_pool_key", "location",
     * "loyalty_account", "loyalty_earning_rule", "loyalty_program", "loyalty_reward",
     * "loyalty_transaction", "merchant", "merchant_billing_balance", "merchant_billing_entry",
     * "merchant_billing_invoice", "merchant_signup", "modifier", "modifier_group", "modifier_set",
     * "notification_contact", "order", "order_charge", "order_edit", "order_line_item",
     * "order_line_item_modifier", "order_payment_attempt", "package", "package_item",
     * "partner_app", "partner_app_credential", "partner_app_install", "payment_attempt",
     * "payment_intent", "payment_link", "payment_link_custom_field", "payment_link_line_item",
     * "payment_method", "payment_method_domain", "payment_review", "payment_split", "payout",
     * "payout_destination", "payout_settings", "platform_fee", "platform_fee_balance_transaction",
     * "platform_fee_payout", "price_list", "price_list_price", "product", "product_option",
     * "product_option_value", "product_variant", "promotion", "promotion_code",
     * "purchase_refund_allocation", "reader", "refund", "refund_allocation",
     * "refund_line_item_adjustment", "remembered_buyer", "report", "report_download", "return",
     * "return_activity", "return_disposition", "return_inspection", "return_inspection_line_item",
     * "return_line_item", "return_policy", "return_policy_revision", "return_reason",
     * "return_receipt", "return_receipt_line_item", "return_resolution", "risk_list",
     * "risk_list_item", "risk_rule", "sandbox", "settings", "shipment", "shop", "shop_listing",
     * "subscription", "subscription_delivery_migration", "subscription_line_item",
     * "subscription_offer", "subscription_payment_retry", "subscription_plan",
     * "subscription_plan_line_item", "tax_calculation_callback", "tax_connection",
     * "tax_registration", "test_clock", "ticket", "user", "webhook_delivery", "webhook_endpoint",
     * "webhook_event", "workload_identity". anyOf[2] (Value): null.
     */
    "resource_type"?: (("api_key"
        | "api_request_log"
        | "balance"
        | "balance_transaction"
        | "bundle"
        | "bundle_component"
        | "category"
        | "checkout_session"
        | "checkout_session_customer_verification"
        | "credit_note"
        | "credit_note_allocation"
        | "custom_domain"
        | "customer"
        | "customer_address"
        | "customer_deletion_request"
        | "customer_email_preferences"
        | "customer_session"
        | "customer_tax_exemption"
        | "customer_verification"
        | "delivery_choice_group"
        | "delivery_location_set"
        | "delivery_method"
        | "delivery_profile"
        | "delivery_quote"
        | "delivery_rate"
        | "delivery_rate_callback"
        | "delivery_revocation"
        | "delivery_selection"
        | "delivery_zone"
        | "demo_session"
        | "device"
        | "discount"
        | "dispute"
        | "email_change_request"
        | "environment_grant"
        | "file"
        | "flint_wallet"
        | "flint_wallet_card"
        | "fraud_warning"
        | "fulfillment"
        | "fulfillment_event"
        | "fulfillment_notification"
        | "gift_card"
        | "gift_card_funding_disposition"
        | "gift_card_import_allowance"
        | "gift_card_load"
        | "gift_card_notification"
        | "gift_card_redemption"
        | "gift_card_transaction"
        | "image"
        | "import"
        | "import_entry"
        | "inventory_adjustment"
        | "inventory_allocation_policy"
        | "inventory_allocation_policy_revision"
        | "inventory_count"
        | "inventory_item"
        | "inventory_level"
        | "inventory_movement"
        | "inventory_receipt"
        | "inventory_reservation"
        | "inventory_reservation_line"
        | "inventory_transfer"
        | "inventory_transfer_line"
        | "invoice"
        | "invoice_delivery_attempt"
        | "invoice_late_fee"
        | "invoice_line_item"
        | "invoice_manual_payment"
        | "invoice_payment_attempt"
        | "invoice_payment_term"
        | "license_key"
        | "license_key_activation"
        | "license_key_pool"
        | "license_key_pool_key"
        | "location"
        | "loyalty_account"
        | "loyalty_earning_rule"
        | "loyalty_program"
        | "loyalty_reward"
        | "loyalty_transaction"
        | "merchant"
        | "merchant_billing_balance"
        | "merchant_billing_entry"
        | "merchant_billing_invoice"
        | "merchant_signup"
        | "modifier"
        | "modifier_group"
        | "modifier_set"
        | "notification_contact"
        | "order"
        | "order_charge"
        | "order_edit"
        | "order_line_item"
        | "order_line_item_modifier"
        | "order_payment_attempt"
        | "package"
        | "package_item"
        | "partner_app"
        | "partner_app_credential"
        | "partner_app_install"
        | "payment_attempt"
        | "payment_intent"
        | "payment_link"
        | "payment_link_custom_field"
        | "payment_link_line_item"
        | "payment_method"
        | "payment_method_domain"
        | "payment_review"
        | "payment_split"
        | "payout"
        | "payout_destination"
        | "payout_settings"
        | "platform_fee"
        | "platform_fee_balance_transaction"
        | "platform_fee_payout"
        | "price_list"
        | "price_list_price"
        | "product"
        | "product_option"
        | "product_option_value"
        | "product_variant"
        | "promotion"
        | "promotion_code"
        | "purchase_refund_allocation"
        | "reader"
        | "refund"
        | "refund_allocation"
        | "refund_line_item_adjustment"
        | "remembered_buyer"
        | "report"
        | "report_download"
        | "return"
        | "return_activity"
        | "return_disposition"
        | "return_inspection"
        | "return_inspection_line_item"
        | "return_line_item"
        | "return_policy"
        | "return_policy_revision"
        | "return_reason"
        | "return_receipt"
        | "return_receipt_line_item"
        | "return_resolution"
        | "risk_list"
        | "risk_list_item"
        | "risk_rule"
        | "sandbox"
        | "settings"
        | "shipment"
        | "shop"
        | "shop_listing"
        | "subscription"
        | "subscription_delivery_migration"
        | "subscription_line_item"
        | "subscription_offer"
        | "subscription_payment_retry"
        | "subscription_plan"
        | "subscription_plan_line_item"
        | "tax_calculation_callback"
        | "tax_connection"
        | "tax_registration"
        | "test_clock"
        | "ticket"
        | "user"
        | "webhook_delivery"
        | "webhook_endpoint"
        | "webhook_event"
        | "workload_identity"
        | (string & {}))
        | (null));
};
/**
 * The activity timeline for one resource, such as API requests, webhook events and deliveries, and
 * image changes. Request entries include the resource itself and one level of directly owned
 * resources, resolved when the timeline is read: orders include their payment intents, public
 * refunds, fulfillments, returns, invoices, and disputes; payment intents include their public
 * refunds and disputes. Included requests require the caller's read access to each owned resource
 * type. Types the caller cannot read are excluded before pagination. Ownership follows the child
 * resource's order_id or payment_intent_id. Other resource types include only directly attributed
 * requests. Internal payment-refund children are excluded. attributed_resource always names the
 * resource the request log is attributed to. Webhook and image entries remain scoped to the
 * timeline resource. Page sizes and ordering are unchanged.
 */
export type ResourceTimeline = {
    /**
     * Timeline entries for the resource, each tagged by `entry_type`. Narrowed by `include`,
     * `occurred_after`, and `occurred_before`. [] (Value): {@link ResourceTimelineEntry}. One
     * entry in a resource timeline. The `entry_type` selects which of the request, webhook, or
     * image fields are present.
     */
    "entries": Array<ResourceTimelineEntry>;
    /**
     * Seller authorizations on this page, present for license key pools when any confirmations
     * match the selected filters. [] (Value): {@link ResourceTimelinePoolAttestationEntry}. A
     * recorded confirmation of the seller's authorization to sell an uploaded batch of license
     * keys.
     */
    "license_key_pool_attestations"?: Array<ResourceTimelinePoolAttestationEntry>;
    /**
     * Restriction changes on this page. Present for license keys when the include filter selects
     * restriction changes. [] (Value): {@link ResourceTimelineLicenseKeyRestrictionChangeEntry}.
     * One restriction taking effect or being lifted on a license key.
     */
    "license_key_restriction_changes"?: Array<ResourceTimelineLicenseKeyRestrictionChangeEntry>;
    /** ID of the resource this timeline is for. Example: "ord_01KEZF7C0054GQKJ142A8X367A". */
    "resource_id": string;
    /**
     * Type of the resource this timeline is for. Example: "order". Value enum: "api_key",
     * "api_request_log", "balance", "balance_transaction", "bundle", "bundle_component",
     * "category", "checkout_session", "checkout_session_customer_verification", "credit_note",
     * "credit_note_allocation", "custom_domain", "customer", "customer_address",
     * "customer_deletion_request", "customer_email_preferences", "customer_session",
     * "customer_tax_exemption", "customer_verification", "delivery_choice_group",
     * "delivery_location_set", "delivery_method", "delivery_profile", "delivery_quote",
     * "delivery_rate", "delivery_rate_callback", "delivery_revocation", "delivery_selection",
     * "delivery_zone", "demo_session", "device", "discount", "dispute", "email_change_request",
     * "environment_grant", "file", "flint_wallet", "flint_wallet_card", "fraud_warning",
     * "fulfillment", "fulfillment_event", "fulfillment_notification", "gift_card",
     * "gift_card_funding_disposition", "gift_card_import_allowance", "gift_card_load",
     * "gift_card_notification", "gift_card_redemption", "gift_card_transaction", "image",
     * "import", "import_entry", "inventory_adjustment", "inventory_allocation_policy",
     * "inventory_allocation_policy_revision", "inventory_count", "inventory_item",
     * "inventory_level", "inventory_movement", "inventory_receipt", "inventory_reservation",
     * "inventory_reservation_line", "inventory_transfer", "inventory_transfer_line", "invoice",
     * "invoice_delivery_attempt", "invoice_late_fee", "invoice_line_item",
     * "invoice_manual_payment", "invoice_payment_attempt", "invoice_payment_term", "license_key",
     * "license_key_activation", "license_key_pool", "license_key_pool_key", "location",
     * "loyalty_account", "loyalty_earning_rule", "loyalty_program", "loyalty_reward",
     * "loyalty_transaction", "merchant", "merchant_billing_balance", "merchant_billing_entry",
     * "merchant_billing_invoice", "merchant_signup", "modifier", "modifier_group", "modifier_set",
     * "notification_contact", "order", "order_charge", "order_edit", "order_line_item",
     * "order_line_item_modifier", "order_payment_attempt", "package", "package_item",
     * "partner_app", "partner_app_credential", "partner_app_install", "payment_attempt",
     * "payment_intent", "payment_link", "payment_link_custom_field", "payment_link_line_item",
     * "payment_method", "payment_method_domain", "payment_review", "payment_split", "payout",
     * "payout_destination", "payout_settings", "platform_fee", "platform_fee_balance_transaction",
     * "platform_fee_payout", "price_list", "price_list_price", "product", "product_option",
     * "product_option_value", "product_variant", "promotion", "promotion_code",
     * "purchase_refund_allocation", "reader", "refund", "refund_allocation",
     * "refund_line_item_adjustment", "remembered_buyer", "report", "report_download", "return",
     * "return_activity", "return_disposition", "return_inspection", "return_inspection_line_item",
     * "return_line_item", "return_policy", "return_policy_revision", "return_reason",
     * "return_receipt", "return_receipt_line_item", "return_resolution", "risk_list",
     * "risk_list_item", "risk_rule", "sandbox", "settings", "shipment", "shop", "shop_listing",
     * "subscription", "subscription_delivery_migration", "subscription_line_item",
     * "subscription_offer", "subscription_payment_retry", "subscription_plan",
     * "subscription_plan_line_item", "tax_calculation_callback", "tax_connection",
     * "tax_registration", "test_clock", "ticket", "user", "webhook_delivery", "webhook_endpoint",
     * "webhook_event", "workload_identity".
     */
    "resource_type": "api_key"
        | "api_request_log"
        | "balance"
        | "balance_transaction"
        | "bundle"
        | "bundle_component"
        | "category"
        | "checkout_session"
        | "checkout_session_customer_verification"
        | "credit_note"
        | "credit_note_allocation"
        | "custom_domain"
        | "customer"
        | "customer_address"
        | "customer_deletion_request"
        | "customer_email_preferences"
        | "customer_session"
        | "customer_tax_exemption"
        | "customer_verification"
        | "delivery_choice_group"
        | "delivery_location_set"
        | "delivery_method"
        | "delivery_profile"
        | "delivery_quote"
        | "delivery_rate"
        | "delivery_rate_callback"
        | "delivery_revocation"
        | "delivery_selection"
        | "delivery_zone"
        | "demo_session"
        | "device"
        | "discount"
        | "dispute"
        | "email_change_request"
        | "environment_grant"
        | "file"
        | "flint_wallet"
        | "flint_wallet_card"
        | "fraud_warning"
        | "fulfillment"
        | "fulfillment_event"
        | "fulfillment_notification"
        | "gift_card"
        | "gift_card_funding_disposition"
        | "gift_card_import_allowance"
        | "gift_card_load"
        | "gift_card_notification"
        | "gift_card_redemption"
        | "gift_card_transaction"
        | "image"
        | "import"
        | "import_entry"
        | "inventory_adjustment"
        | "inventory_allocation_policy"
        | "inventory_allocation_policy_revision"
        | "inventory_count"
        | "inventory_item"
        | "inventory_level"
        | "inventory_movement"
        | "inventory_receipt"
        | "inventory_reservation"
        | "inventory_reservation_line"
        | "inventory_transfer"
        | "inventory_transfer_line"
        | "invoice"
        | "invoice_delivery_attempt"
        | "invoice_late_fee"
        | "invoice_line_item"
        | "invoice_manual_payment"
        | "invoice_payment_attempt"
        | "invoice_payment_term"
        | "license_key"
        | "license_key_activation"
        | "license_key_pool"
        | "license_key_pool_key"
        | "location"
        | "loyalty_account"
        | "loyalty_earning_rule"
        | "loyalty_program"
        | "loyalty_reward"
        | "loyalty_transaction"
        | "merchant"
        | "merchant_billing_balance"
        | "merchant_billing_entry"
        | "merchant_billing_invoice"
        | "merchant_signup"
        | "modifier"
        | "modifier_group"
        | "modifier_set"
        | "notification_contact"
        | "order"
        | "order_charge"
        | "order_edit"
        | "order_line_item"
        | "order_line_item_modifier"
        | "order_payment_attempt"
        | "package"
        | "package_item"
        | "partner_app"
        | "partner_app_credential"
        | "partner_app_install"
        | "payment_attempt"
        | "payment_intent"
        | "payment_link"
        | "payment_link_custom_field"
        | "payment_link_line_item"
        | "payment_method"
        | "payment_method_domain"
        | "payment_review"
        | "payment_split"
        | "payout"
        | "payout_destination"
        | "payout_settings"
        | "platform_fee"
        | "platform_fee_balance_transaction"
        | "platform_fee_payout"
        | "price_list"
        | "price_list_price"
        | "product"
        | "product_option"
        | "product_option_value"
        | "product_variant"
        | "promotion"
        | "promotion_code"
        | "purchase_refund_allocation"
        | "reader"
        | "refund"
        | "refund_allocation"
        | "refund_line_item_adjustment"
        | "remembered_buyer"
        | "report"
        | "report_download"
        | "return"
        | "return_activity"
        | "return_disposition"
        | "return_inspection"
        | "return_inspection_line_item"
        | "return_line_item"
        | "return_policy"
        | "return_policy_revision"
        | "return_reason"
        | "return_receipt"
        | "return_receipt_line_item"
        | "return_resolution"
        | "risk_list"
        | "risk_list_item"
        | "risk_rule"
        | "sandbox"
        | "settings"
        | "shipment"
        | "shop"
        | "shop_listing"
        | "subscription"
        | "subscription_delivery_migration"
        | "subscription_line_item"
        | "subscription_offer"
        | "subscription_payment_retry"
        | "subscription_plan"
        | "subscription_plan_line_item"
        | "tax_calculation_callback"
        | "tax_connection"
        | "tax_registration"
        | "test_clock"
        | "ticket"
        | "user"
        | "webhook_delivery"
        | "webhook_endpoint"
        | "webhook_event"
        | "workload_identity"
        | (string & {});
    /** `true` when the timeline is for test mode data and `false` for live data. */
    "test": boolean;
};
/** An API request recorded in this resource's timeline. */
export type ResourceTimelineAPIRequestEntry = {
    /** Stable identifier of this log entry. Example: "rlog_01KEZF7C008XJCH6BHA224X46F". */
    "api_request_log_id": string;
    /**
     * The resource this request log is attributed to. Always present: the timeline resource for a
     * direct request, or its directly owned resource for an included request. A reference to
     * another resource by `resource_type` and `resource_id`.
     */
    "attributed_resource": ResourceReference;
    /**
     * Who made this request. An API key, workload token, or partner app token records that API
     * key, workload identity, or partner app installation. A Dashboard write, CLI login, or
     * onboarding session records the user. A buyer checkout request records the checkout session.
     * A buyer account request records the customer session. A request made with invoice access
     * records the invoice. Absent when Flint cannot attribute the request. A reference to another
     * resource by `resource_type` and `resource_id`.
     */
    "caller"?: ResourceReference;
    /**
     * The caller's X-Request-Id, matched exactly and case-sensitively. Absent when the caller sent
     * none. minLength: 1. maxLength: 128. pattern: ^[\x21-\x7E]+$. Example: "checkout-1842".
     */
    "client_request_id"?: string;
    /**
     * The trace ID from a valid W3C traceparent, for correlation with the caller's tracing. Flint
     * starts its own trace. Absent when no valid traceparent was sent. pattern: ^[0-9a-f]{32}$.
     * Example: "0123456789abcdef0123456789abcdef".
     */
    "client_trace_id"?: string;
    /** Always `api_request` for this kind of entry. Value enum: "api_request". */
    "entry_type": "api_request" | (string & {});
    /** The response's top-level error `code`. Absent for successful requests. */
    "error_code"?: string;
    /** A short explanation of why the request failed. Absent for successful requests. */
    "error_summary"?: string;
    /**
     * The error envelope's `type` for this response. Value enum: "authentication_error",
     * "authorization_error", "validation_error", "not_found_error", "conflict_error",
     * "rate_limit_error", "external_service_error", "timeout_error", "unavailable_error",
     * "internal_error", "protocol_error".
     */
    "error_type"?: "authentication_error"
        | "authorization_error"
        | "validation_error"
        | "not_found_error"
        | "conflict_error"
        | "rate_limit_error"
        | "external_service_error"
        | "timeout_error"
        | "unavailable_error"
        | "internal_error"
        | "protocol_error"
        | (string & {});
    /** HTTP method of the request. */
    "http_method": string;
    /** Time Flint spent handling the request, in milliseconds. Format: int64. */
    "latency_milliseconds": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /** Request path as sent, with real IDs, such as /v1/orders/ord_123. */
    "path": string;
    /** The next action to resolve the failure. Absent when no action applies. */
    "recommended_action"?: string;
    /**
     * Full URL of the Flint guide that explains this failure. Absent when no guide applies.
     * Format: uri. Example: "https://example.com/receipt".
     */
    "reference_url"?: string;
    /**
     * Records created before server-minted request IDs keep their original ID. maxLength: 128.
     * Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
    /** ID of this timeline entry. Example: "rlog_01KEZF7C008XJCH6BHA224X46F". */
    "resource_timeline_entry_id": string;
    /**
     * Whether sending this request again can succeed, and how. It depends only on code and
     * details[0].reason; the errors reference lists the value for each. Value enum:
     * "same_request", "after_refresh", "none".
     */
    "retry"?: "same_request" | "after_refresh" | "none" | (string & {});
    /** The matched route as a method and path template, such as `POST /v1/orders`. */
    "route_pattern": string;
    /** HTTP status Flint returned. Format: int32. */
    "status_code": number;
};
/**
 * One entry in a resource timeline. The `entry_type` selects which of the request, webhook, or
 * image fields are present.
 */
export type ResourceTimelineEntry = ((ResourceTimelineAPIRequestEntry)
    | (ResourceTimelineWebhookEventEntry)
    | (ResourceTimelineWebhookDeliveryAttemptEntry)
    | (ResourceTimelineImageMutationEntry)
    | (Record<string, unknown>));
/** The recorded before and after values of one field. */
export type ResourceTimelineFieldChange = {
    /**
     * Value after the change. Null when the field was unset. oneOf[1] (Value): null. oneOf[2]
     * (Value): string. oneOf[3] (Value): {@link MoneyValue}. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "after": ((null) | (string) | (MoneyValue) | (unknown));
    /**
     * Value before the change. Null when the field was unset. oneOf[1] (Value): null. oneOf[2]
     * (Value): string. oneOf[3] (Value): {@link MoneyValue}. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code.
     */
    "before": ((null) | (string) | (MoneyValue) | (unknown));
    /** Dot-separated field path on the resource described by this event. */
    "field": string;
};
/** A change to this resource's image attachments recorded in its timeline. */
export type ResourceTimelineImageMutationEntry = {
    /** Always `image_mutation` for this kind of entry. Value enum: "image_mutation". */
    "entry_type": "image_mutation" | (string & {});
    /** Version of the resource's image attachments after this change. Format: int64. */
    "image_version": number;
    /** The change made to the resource's images. Value enum: "replaced". */
    "mutation_kind": "replaced" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /**
     * Records created before server-minted request IDs keep their original ID. maxLength: 128.
     * Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id"?: string;
    /** ID of this timeline entry. Example: "iomevt_01KEZF7C00D4JSSDP6AB68EFF2". */
    "resource_timeline_entry_id": string;
};
/** One restriction taking effect or being lifted on a license key. */
export type ResourceTimelineLicenseKeyRestrictionChangeEntry = {
    /** How this restriction changed. Value enum: "added", "lifted". */
    "action": "added" | "lifted" | (string & {});
    /**
     * The dispute that caused this restriction, when applicable. Example:
     * "du_01KEZF7C00DEJSF1KTXRT4BBQD".
     */
    "dispute_id"?: string;
    /**
     * Always license_key_restriction_change for this kind of entry. Value enum:
     * "license_key_restriction_change".
     */
    "entry_type": "license_key_restriction_change" | (string & {});
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /**
     * The refund that caused this restriction, when applicable. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K".
     */
    "refund_id"?: string;
    /** Stable ID of this restriction change. Example: "rlog_01KEZF7C008XJCH6BHA224X46F". */
    "resource_timeline_entry_id": string;
    /**
     * The exchange or replacement resolution that restricted the key. Example:
     * "retres_01KEZF7C00C7RZJN31W9SGMEQ3".
     */
    "return_resolution_id"?: string;
    /**
     * The subscription that caused this restriction, when applicable. Example:
     * "sub_01KEZF7C00BVRE8YDBXQB74BBM".
     */
    "subscription_id"?: string;
    /**
     * What caused the restriction. Value enum: "merchant", "refund", "dispute", "subscription",
     * "payment_reversal", "return".
     */
    "type": "merchant" | "refund" | "dispute" | "subscription" | "payment_reversal" | "return" | (string & {});
};
/**
 * A recorded confirmation of the seller's authorization to sell an uploaded batch of license keys.
 */
export type ResourceTimelinePoolAttestationEntry = {
    /**
     * ID of the credential or user that confirmed authorization. Example:
     * "usr_01KEZF7C00YC8757ZYP9727JM0".
     */
    "actor_id": string;
    /** Type of credential or user that confirmed authorization. Example: "user". */
    "actor_type": string;
    /**
     * Always license_key_pool_attestation for this kind of entry. Value enum:
     * "license_key_pool_attestation".
     */
    "entry_type": "license_key_pool_attestation" | (string & {});
    /**
     * Number of submitted keys in the batch, including keys already present. As with all key
     * counts, fractional quantities are not supported. Format: int32.
     */
    "key_quantity": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /**
     * ID of the upload request. Records created before server-minted request IDs keep their
     * original ID. maxLength: 128. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     */
    "request_id": string;
    /** ID of the seller authorization entry. Example: "lkpa_01KEZF7C00GD0ZHTK6ZA4BHC0M". */
    "resource_timeline_entry_id": string;
    /** Version of the authorization statement the caller confirmed. */
    "statement_version": string;
};
