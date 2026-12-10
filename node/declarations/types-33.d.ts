import type { ImageInputFile, ImageInputSourceURL, ImageInputFileInput, ImageInputSourceURLInput } from './types-32.js';
import type {
    MoneyValue,
    MerchantWebhookEnvelope,
    MoneyValuePreviousAttributes,
    MoneyValueInput,
    MetadataMap,
    MetadataRequestInput,
    ModifierRequest,
    ModifierRequestInput
} from './types-48.js';
import type { ResourceReference } from './types-67.js';
import type { ErrorDetail } from './types-28.js';
import type { ResponseMeta } from './types-68.js';
import type { GiftCardFundingSource } from './types-30.js';
import type {
    GiftCardFundingSourceRequestInput,
    GiftCardNotificationRecipient,
    GiftCardNotificationRecipientInput,
    GiftCardProductConfiguration,
    GiftCardProductConfigurationRequestInput
} from './types-31.js';
import type { CreateProductOptionRequest, CreateProductOptionRequestInput } from './types-13.js';
import type { Dimensions, DimensionsRequestInput, DisputesAcceptParams } from './types-27.js';
import type {
    InventoryItemCreateRequest,
    InventoryItemCreateRequestInput,
    InventoryLevel,
    InventoryAllocationPolicyLocation
} from './types-34.js';
import type { LicenseKeyConfigurationRequest, LicenseKeyConfigurationRequestInput } from './types-41.js';
import type { ProductVariantSelectedOptionRequest, ProductVariantSelectedOptionRequestInput } from './types-62.js';
import type { QuantityPriceBreak, QuantityPriceBreakRequestInput } from './types-65.js';
import type { Weight, WeightRequestInput } from './types-86.js';
import type { InputValue } from '../runtime.js';
import type {
    CreateImportEntriesRequestInput,
    CreateImportRequestInput,
    CreateInventoryAdjustmentRequestInput,
    CreateInventoryAllocationPolicyRequestInput
} from './types-11.js';
import type { TextModifierConfigRequest, TextModifierConfigRequestInput } from './types-81.js';
import type { InventorySourceSystem } from './types-36.js';
export type ImagePreviousAttributes = {
    /**
     * Alternative text describing the image for accessibility. anyOf[1] (Value): string.
     * Alternative text describing the image for accessibility. anyOf[2] (Value): null.
     */
    "alt"?: ((string) | (null));
    /**
     * Image height in pixels, when known. anyOf[1] (Value): integer. Image height in pixels, when
     * known. Format: int32. anyOf[2] (Value): null.
     */
    "height"?: ((number) | (null));
    /** URL of the image. anyOf[1] (Value): string. URL of the image. anyOf[2] (Value): null. */
    "url"?: ((string) | (null));
    /**
     * Image width in pixels, when known. anyOf[1] (Value): integer. Image width in pixels, when
     * known. Format: int32. anyOf[2] (Value): null.
     */
    "width"?: ((number) | (null));
};
/** A reference to an image by `url`, with optional `alt` text, used on an order line item. */
export type ImageReferenceRequest = {
    /** Alternative text describing the image for accessibility. minLength: 1. */
    "alt"?: string;
    /** URL of the image. minLength: 1. */
    "url": string;
};
/** A reference to an image by `url`, with optional `alt` text, used on an order line item. */
export type ImageReferenceRequestInput = ImageReferenceRequest;
/** An image you supply by `source_url`, with optional `alt` text and external reference. */
export type ImageRequest = ({
    /** Alternative text describing the image for accessibility. minLength: 1. maxLength: 512. */
    "alt"?: string;
    /**
     * The ID of a ready file uploaded with POST /v1/files. Send exactly one of source_url or
     * file_id. minLength: 1. pattern: ^file_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "file_01KEZF7C00BZ179303GY9R0P03".
     */
    "file_id"?: string;
    /**
     * An opaque reference for this attachment, unique within its gallery. Whitespace and case are
     * preserved. minLength: 1. maxLength: 255.
     */
    "source_reference"?: string;
    /**
     * A public image URL for Flint to fetch, or an untransformed canonical image.url returned by
     * Flint. Send exactly one of source_url or file_id. Canonical Flint URLs attach without
     * another fetch. Flint doesn't download a source_url again while the image it produced is
     * still in this field. minLength: 1. maxLength: 8192.
     */
    "source_url"?: string;
})
    & ((Exclude<ImageInputSourceURL & object, readonly unknown[]>)
    | (Exclude<ImageInputFile & object, readonly unknown[]>)
    | (Record<string, unknown>));
/** An image you supply by `source_url`, with optional `alt` text and external reference. */
export type ImageRequestInput = ({
    /** Alternative text describing the image for accessibility. minLength: 1. maxLength: 512. */
    "alt"?: string;
    /**
     * The ID of a ready file uploaded with POST /v1/files. Send exactly one of source_url or
     * file_id. minLength: 1. pattern: ^file_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "file_01KEZF7C00BZ179303GY9R0P03".
     */
    "file_id"?: string;
    /**
     * An opaque reference for this attachment, unique within its gallery. Whitespace and case are
     * preserved. minLength: 1. maxLength: 255.
     */
    "source_reference"?: string;
    /**
     * A public image URL for Flint to fetch, or an untransformed canonical image.url returned by
     * Flint. Send exactly one of source_url or file_id. Canonical Flint URLs attach without
     * another fetch. Flint doesn't download a source_url again while the image it produced is
     * still in this field. minLength: 1. maxLength: 8192.
     */
    "source_url"?: string;
})
    & ((Exclude<ImageInputSourceURLInput & object, readonly unknown[]>)
    | (Exclude<ImageInputFileInput & object, readonly unknown[]>));
/** A job that creates records from staged entries. */
export type Import = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "canceled_at"?: string;
    /**
     * The number of entries left unprocessed when the import was canceled or expired. Format:
     * int32.
     */
    "canceled_count": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "completed_at"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /** The number of entries that created a record. Format: int32. */
    "created_count": number;
    /** The number of entries that matched an existing record. Format: int32. */
    "existing_count": number;
    /**
     * When the draft or approval wait expires. Present while draft or pending with
     * approval_required. Format: date-time. Example: "2026-08-02T16:00:00Z".
     */
    "expires_at"?: string;
    /**
     * The number of entries the caller rejected or Flint could not validate or process. Format:
     * int32.
     */
    "failed_count": number;
    /**
     * Unique identifier for this import, prefixed `imp_`. Example:
     * "imp_01KEZF7C001SNC628JC5FXZ3KT".
     */
    "import_id": string;
    /**
     * The type of records this import creates. Value enum: "customers", "products", "gift_cards".
     */
    "import_type": "customers" | "products" | "gift_cards" | (string & {});
    /**
     * The number of records kept in the current or most recent removal run. Zero until removal
     * runs. Format: int32.
     */
    "kept_count": number;
    /** The label supplied when this import was created. Null when the caller omitted the label. */
    "name": string | null;
    /** The number of entries waiting to be processed. Format: int32. */
    "pending_count": number;
    /**
     * Why this import is waiting. Present only while pending. Value enum: "queued",
     * "approval_required".
     */
    "pending_reason"?: "queued" | "approval_required" | (string & {});
    /**
     * The value of entries still pending. Present on gift card imports. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code.
     */
    "pending_value_money"?: MoneyValue;
    /**
     * The state of record removal. Null when removal has not been requested. Value enum:
     * "processing", "completed", null.
     */
    "removal_status": "processing" | "completed" | null | (string & {}) | null;
    /**
     * The number of records removed across removal runs. Zero until removal runs. Format: int32.
     */
    "removed_count": number;
    /** Whether Flint sends ordinary events for records created or removed by this import. */
    "send_webhook_events": boolean;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "started_at"?: string;
    /**
     * The current state of the import. Value enum: "draft", "pending", "processing", "completed",
     * "canceled", "expired".
     */
    "status": "draft" | "pending" | "processing" | "completed" | "canceled" | "expired" | (string & {});
    /**
     * Actions the current import can take. [] enum: "cancel", "remove_records", "start". []
     * (Value): string. Value enum: "cancel", "remove_records", "start".
     */
    "supported_actions": Array<"cancel" | "remove_records" | "start" | (string & {})>;
    /** The number of entries added to this import. Format: int32. */
    "total_count": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "updated_at": string;
};
export type ImportCanceledEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "canceled_at"?: string;
            "canceled_count": number;
            "completed_at"?: string;
            "created_at": string;
            "created_count": number;
            "existing_count": number;
            "expires_at"?: string;
            "failed_count": number;
            "import_id": string;
            "import_type": "customers" | "products" | "gift_cards" | (string & {});
            "kept_count": number;
            "name": string | null;
            "pending_count": number;
            "pending_reason"?: "queued" | "approval_required" | (string & {});
            "pending_value_money"?: MoneyValue;
            "removal_status": "processing" | "completed" | null | (string & {}) | null;
            "removed_count": number;
            "send_webhook_events": boolean;
            "started_at"?: string;
            "status": "draft" | "pending" | "processing" | "completed" | "canceled" | "expired" | (string & {});
            "supported_actions": Array<"cancel" | "remove_records" | "start" | (string & {})>;
            "total_count": number;
            "updated_at": string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "canceled_at"?: ((string) | (null));
            "canceled_count"?: ((number) | (null));
            "completed_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "created_count"?: ((number) | (null));
            "existing_count"?: ((number) | (null));
            "expires_at"?: ((string) | (null));
            "failed_count"?: ((number) | (null));
            "import_id"?: ((string) | (null));
            "import_type"?: (("customers" | "products" | "gift_cards" | (string & {})) | (null));
            "kept_count"?: ((number) | (null));
            "name"?: ((string) | (null));
            "pending_count"?: ((number) | (null));
            "pending_reason"?: (("queued" | "approval_required" | (string & {})) | (null));
            "pending_value_money"?: ((MoneyValuePreviousAttributes) | (null));
            "removal_status"?: (("processing" | "completed" | null | (string & {})) | (null));
            "removed_count"?: ((number) | (null));
            "send_webhook_events"?: ((boolean) | (null));
            "started_at"?: ((string) | (null));
            "status"?: (("draft" | "pending" | "processing" | "completed" | "canceled" | "expired" | (string & {})) | (null));
            "supported_actions"?: ((Array<"cancel" | "remove_records" | "start" | (string & {})>) | (null));
            "total_count"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "import.canceled";
})
    & {
    "event_type": "import.canceled";
});
export type ImportCompletedEvent = ((Exclude<MerchantWebhookEnvelope & object, readonly unknown[]>)
    & ({
    "data"?: {
        "object": {
            "canceled_at"?: string;
            "canceled_count": number;
            "completed_at"?: string;
            "created_at": string;
            "created_count": number;
            "existing_count": number;
            "expires_at"?: string;
            "failed_count": number;
            "import_id": string;
            "import_type": "customers" | "products" | "gift_cards" | (string & {});
            "kept_count": number;
            "name": string | null;
            "pending_count": number;
            "pending_reason"?: "queued" | "approval_required" | (string & {});
            "pending_value_money"?: MoneyValue;
            "removal_status": "processing" | "completed" | null | (string & {}) | null;
            "removed_count": number;
            "send_webhook_events": boolean;
            "started_at"?: string;
            "status": "draft" | "pending" | "processing" | "completed" | "canceled" | "expired" | (string & {});
            "supported_actions": Array<"cancel" | "remove_records" | "start" | (string & {})>;
            "total_count": number;
            "updated_at": string;
        };
        "previous_attributes"?: ({
            [key: string]: unknown;
        })
            & ({
            "canceled_at"?: ((string) | (null));
            "canceled_count"?: ((number) | (null));
            "completed_at"?: ((string) | (null));
            "created_at"?: ((string) | (null));
            "created_count"?: ((number) | (null));
            "existing_count"?: ((number) | (null));
            "expires_at"?: ((string) | (null));
            "failed_count"?: ((number) | (null));
            "import_id"?: ((string) | (null));
            "import_type"?: (("customers" | "products" | "gift_cards" | (string & {})) | (null));
            "kept_count"?: ((number) | (null));
            "name"?: ((string) | (null));
            "pending_count"?: ((number) | (null));
            "pending_reason"?: (("queued" | "approval_required" | (string & {})) | (null));
            "pending_value_money"?: ((MoneyValuePreviousAttributes) | (null));
            "removal_status"?: (("processing" | "completed" | null | (string & {})) | (null));
            "removed_count"?: ((number) | (null));
            "send_webhook_events"?: ((boolean) | (null));
            "started_at"?: ((string) | (null));
            "status"?: (("draft" | "pending" | "processing" | "completed" | "canceled" | "expired" | (string & {})) | (null));
            "supported_actions"?: ((Array<"cancel" | "remove_records" | "start" | (string & {})>) | (null));
            "total_count"?: ((number) | (null));
            "updated_at"?: ((string) | (null));
        });
    };
    "event_source"?: "merchant" | (string & {});
    "event_type"?: "import.completed";
})
    & {
    "event_type": "import.completed";
});
/** The current result for one record submitted to an import. */
export type ImportEntry = {
    /**
     * The error that prevented this entry from succeeding. The error for a failed import entry or
     * a record kept during removal.
     */
    "error"?: ImportEntryError;
    /**
     * Unique identifier for this import entry, prefixed `impe_`. Example:
     * "impe_01KEZF7C00RQTJJBZWQ3XH0FAP".
     */
    "import_entry_id": string;
    /** The import this entry belongs to. Example: "imp_01KEZF7C001SNC628JC5FXZ3KT". */
    "import_id": string;
    /** The source key for this entry. */
    "key": string;
    /**
     * Whether this entry created or matched a record. Present on a successful entry. Value enum:
     * "created", "existing".
     */
    "outcome"?: "created" | "existing" | (string & {});
    /** The zero-based submission order within the import. Format: int32. */
    "position": number;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "processed_at"?: string;
    /**
     * The record removal result. Null when Flint has yet to check the entry. anyOf[1] (Value):
     * {@link ImportEntryRemoval}. The result of checking a record for removal. anyOf[2] (Value):
     * null.
     */
    "removal": ((ImportEntryRemoval) | (null));
    /**
     * The record this entry created or matched. Can also be present when a product was created but
     * its opening stock failed. A reference to the record associated with an import entry.
     */
    "resource"?: ResourceReference;
    /** The supplied reference to the source row. Null when the caller omitted the reference. */
    "source_reference": string | null;
    /** The current state of the entry. Value enum: "pending", "succeeded", "failed", "canceled". */
    "status": "pending" | "succeeded" | "failed" | "canceled" | (string & {});
};
/** The error for a failed import entry or a record kept during removal. */
export type ImportEntryError = {
    /**
     * The code for a failed import entry or a record kept during removal. Value enum:
     * "ACTION_NOT_ALLOWED", "ALREADY_EXISTS", "API_VERSION_RETIRED", "AUTHENTICATION_REQUIRED",
     * "CONCURRENT_MODIFICATION", "CUSTOMER_DELETION_BLOCKED", "CUSTOMER_EMAIL_REQUIRED",
     * "DELIVERY_REQUOTE_REQUIRED", "ENTRY_REJECTED", "EXTERNAL_SERVICE_ERROR", "FORBIDDEN",
     * "GIFT_CARD_CHALLENGE_REQUIRED", "IDEMPOTENCY_KEY_IN_PROGRESS", "IDEMPOTENCY_KEY_REUSED",
     * "IDEMPOTENCY_OUTCOME_UNCONFIRMED", "IDEMPOTENCY_RECOVERY_REQUIRED",
     * "IDENTITY_VERIFICATION_REQUIRED", "INSUFFICIENT_SCOPE", "INTERNAL_ERROR",
     * "INVALID_CREDENTIAL", "INVALID_REQUEST", "INVENTORY_INSUFFICIENT", "LIMIT_EXCEEDED",
     * "LIMIT_REACHED", "MERCHANT_NOT_READY", "METHOD_NOT_ALLOWED", "OPERATION_IN_PROGRESS",
     * "PAYMENT_ATTEMPT_ACTIVE", "PAYMENT_OPTION_UNAVAILABLE", "PAYMENT_PROCESSING_UNAVAILABLE",
     * "PAYMENT_PROCESSOR_REJECTED", "PAYMENT_REVIEW_OPEN", "PRODUCT_IN_ACTIVE_PLAN",
     * "PRODUCT_IN_ACTIVE_SUBSCRIPTION", "PRODUCT_IN_OPEN_CHECKOUT_SESSION",
     * "PRODUCT_IN_OPEN_INVOICE_PAYMENT_ATTEMPT", "PRODUCT_IN_OPEN_ORDER", "PRODUCT_IN_USE",
     * "PROMOTION_DECLINED", "RATE_LIMIT_EXCEEDED", "REQUEST_BODY_TOO_LARGE", "REQUEST_CANCELED",
     * "REQUEST_TIMEOUT", "RESOURCE_IN_USE", "RESOURCE_NOT_FOUND", "ROUTE_NOT_FOUND",
     * "SERVICE_UNAVAILABLE", "UNSUPPORTED_CONTENT_TYPE", "VARIANT_IN_ACTIVE_BUNDLE",
     * "VARIANT_IN_ACTIVE_PAYMENT_LINK", "VARIANT_IN_ACTIVE_SUBSCRIPTION",
     * "VARIANT_IN_ACTIVE_SUBSCRIPTION_PLAN", "VARIANT_IN_OPEN_CHECKOUT_SESSION",
     * "VARIANT_IN_OPEN_INVOICE_PAYMENT_ATTEMPT", "VARIANT_IN_OPEN_ORDER", "VERSION_CONFLICT".
     */
    "code": "ACTION_NOT_ALLOWED"
        | "ALREADY_EXISTS"
        | "API_VERSION_RETIRED"
        | "AUTHENTICATION_REQUIRED"
        | "CONCURRENT_MODIFICATION"
        | "CUSTOMER_DELETION_BLOCKED"
        | "CUSTOMER_EMAIL_REQUIRED"
        | "DELIVERY_REQUOTE_REQUIRED"
        | "ENTRY_REJECTED"
        | "EXTERNAL_SERVICE_ERROR"
        | "FORBIDDEN"
        | "GIFT_CARD_CHALLENGE_REQUIRED"
        | "IDEMPOTENCY_KEY_IN_PROGRESS"
        | "IDEMPOTENCY_KEY_REUSED"
        | "IDEMPOTENCY_OUTCOME_UNCONFIRMED"
        | "IDEMPOTENCY_RECOVERY_REQUIRED"
        | "IDENTITY_VERIFICATION_REQUIRED"
        | "INSUFFICIENT_SCOPE"
        | "INTERNAL_ERROR"
        | "INVALID_CREDENTIAL"
        | "INVALID_REQUEST"
        | "INVENTORY_INSUFFICIENT"
        | "LIMIT_EXCEEDED"
        | "LIMIT_REACHED"
        | "MERCHANT_NOT_READY"
        | "METHOD_NOT_ALLOWED"
        | "OPERATION_IN_PROGRESS"
        | "PAYMENT_ATTEMPT_ACTIVE"
        | "PAYMENT_OPTION_UNAVAILABLE"
        | "PAYMENT_PROCESSING_UNAVAILABLE"
        | "PAYMENT_PROCESSOR_REJECTED"
        | "PAYMENT_REVIEW_OPEN"
        | "PRODUCT_IN_ACTIVE_PLAN"
        | "PRODUCT_IN_ACTIVE_SUBSCRIPTION"
        | "PRODUCT_IN_OPEN_CHECKOUT_SESSION"
        | "PRODUCT_IN_OPEN_INVOICE_PAYMENT_ATTEMPT"
        | "PRODUCT_IN_OPEN_ORDER"
        | "PRODUCT_IN_USE"
        | "PROMOTION_DECLINED"
        | "RATE_LIMIT_EXCEEDED"
        | "REQUEST_BODY_TOO_LARGE"
        | "REQUEST_CANCELED"
        | "REQUEST_TIMEOUT"
        | "RESOURCE_IN_USE"
        | "RESOURCE_NOT_FOUND"
        | "ROUTE_NOT_FOUND"
        | "SERVICE_UNAVAILABLE"
        | "UNSUPPORTED_CONTENT_TYPE"
        | "VARIANT_IN_ACTIVE_BUNDLE"
        | "VARIANT_IN_ACTIVE_PAYMENT_LINK"
        | "VARIANT_IN_ACTIVE_SUBSCRIPTION"
        | "VARIANT_IN_ACTIVE_SUBSCRIPTION_PLAN"
        | "VARIANT_IN_OPEN_CHECKOUT_SESSION"
        | "VARIANT_IN_OPEN_INVOICE_PAYMENT_ATTEMPT"
        | "VARIANT_IN_OPEN_ORDER"
        | "VERSION_CONFLICT"
        | (string & {});
    /**
     * Structured details about the failure. [] (Value): {@link ErrorDetail} or {@link
     * ImportEntryRejectionDetail}. [].anyOf[1] (Value): {@link ErrorDetail}. One specific failure
     * within an error, with a `code` and `message` plus fields that depend on the code, such as
     * the `param`, resource, quantity, or amount involved. [].anyOf[2] (Value): {@link
     * ImportEntryRejectionDetail}. The reason the caller gave for rejecting the row.
     */
    "details": Array<((ErrorDetail) | (ImportEntryRejectionDetail) | (Record<string, unknown>))>;
    /** A human-readable explanation of the failure. */
    "message": string;
    /** The field that caused the error, relative to the entry. */
    "param"?: string;
};
/** A page of `ImportEntry` objects. */
export type ImportEntryListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * ImportEntry}. The current result for one record submitted to an import.
     */
    "data": Array<ImportEntry>;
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
/** Why the caller rejected a row before importing it. */
export type ImportEntryRejection = {
    /** A plain-text explanation for the person importing the row. minLength: 1. maxLength: 500. */
    "message": string;
    /**
     * The caller's lowercase snake_case reason for rejecting the row. minLength: 1. maxLength: 64.
     * pattern: ^[a-z][a-z0-9]*(_[a-z0-9]+)*$.
     */
    "reason": string;
};
/** The reason the caller gave for rejecting the row. */
export type ImportEntryRejectionDetail = {
    /** Identifies a row the caller rejected before importing it. Value enum: "ENTRY_REJECTED". */
    "code": "ENTRY_REJECTED" | (string & {});
    /**
     * The caller's reason from rejection.reason. minLength: 1. maxLength: 64. pattern:
     * ^[a-z][a-z0-9]*(_[a-z0-9]+)*$.
     */
    "reason": string;
};
/** Why the caller rejected a row before importing it. */
export type ImportEntryRejectionInput = ImportEntryRejection;
/** The result of checking a record for removal. */
export type ImportEntryRemoval = {
    /**
     * The rule or error that kept this record. Present for in_use and failed. The error for a
     * failed import entry or a record kept during removal.
     */
    "error"?: ImportEntryError;
    /**
     * Why the record stayed. Present when the status is kept. Value enum: "has_orders",
     * "has_payment_profile", "in_use", "failed".
     */
    "reason"?: "has_orders" | "has_payment_profile" | "in_use" | "failed" | (string & {});
    /** Whether Flint removed or kept the record. Value enum: "removed", "kept". */
    "status": "removed" | "kept" | (string & {});
};
/** The value and source of the imported gift card. */
export type ImportGiftCardFunding = {
    /**
     * The amount originally paid, if known. anyOf[1] (Value): {@link MoneyValue}. Monetary amount
     * represented as integer minor units plus an ISO 4217 currency code. anyOf[1].amount
     * (Required): integer string. Use an integer string (decimal digits), not a floating-point
     * number. Format: int64. minimum: 0. Amount in the currency's minor unit, such as cents for
     * USD. Use an integer string (decimal digits), not a floating-point number. Format: int64.
     * minimum: 0. anyOf[1].currency (Required): string. Three-letter uppercase ISO 4217 currency
     * code for this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. anyOf[2]
     * (Value): null.
     */
    "consideration_money"?: ((({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 0.
         */
        "amount"?: `${bigint}`;
    })
        & (Exclude<MoneyValue & object, readonly unknown[]>))
        | (null)
        | (unknown));
    /**
     * The import funding source and its reference in your old system. Where the value of a gift
     * card load came from, such as an external payment, a Flint payment, an import, or an
     * adjustment, with your reference for it. funding_source_type (Required): string. Where the
     * value came from. Value enum: "import". customer_id (Optional): string. ID of the customer
     * the funding is attributed to. Required for `external_payment` and `flint_manual_payment`;
     * optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". external_reference_id (Required): string. Your reference
     * for the payment or import record that funded this value, such as a POS sale ID. Required; 1
     * to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842". order_id
     * (Optional): string. ID of the order that funded the value. Required for
     * `flint_manual_payment` and `store_credit`; not accepted for `external_payment` or `import`.
     * minLength: 1. maxLength: 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * order_manual_payment_id (Optional): string. ID of the manual payment on the order that
     * funded the value. Required for `flint_manual_payment`. minLength: 1. maxLength: 255.
     * Example: "omp_01KEZF7C007J18203RBJKB9TYE". payment_intent_id (Optional): string. The
     * original payment for flint_payment or store_credit value. For standalone paid funding, use a
     * captured payment intent without an order_id. Order-linked payments fund purchased cards or
     * store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R". refund_id (Optional): string. Refund that issued this
     * value. Present only when funding_source_type is store_credit. minLength: 1. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". oneOf[1] (Value): {@link
     * GiftCardFundingSourceExternalPayment}. The `external_payment` variant of
     * `GiftCardFundingSource`. oneOf[2] (Value): {@link GiftCardFundingSourceFlintPayment}. The
     * `flint_payment` variant of `GiftCardFundingSource`. oneOf[3] (Value): {@link
     * GiftCardFundingSourceFlintManualPayment}. The `flint_manual_payment` variant of
     * `GiftCardFundingSource`. oneOf[4] (Value): {@link GiftCardFundingSourceImport}. The `import`
     * variant of `GiftCardFundingSource`. oneOf[5] (Value): {@link
     * GiftCardFundingSourceAdjustment}. The `adjustment` variant of `GiftCardFundingSource`.
     * oneOf[6] (Value): {@link GiftCardFundingSourceGiftCardRefund}. The `gift_card_refund`
     * variant of `GiftCardFundingSource`. oneOf[7] (Value): {@link
     * GiftCardFundingSourceGiftCardPurchaseRefundRecovery}. The
     * `gift_card_purchase_refund_recovery` variant of `GiftCardFundingSource`. oneOf[8] (Value):
     * {@link GiftCardFundingSourceStoreCredit}. The `store_credit` variant of
     * `GiftCardFundingSource`.
     */
    "source": ({
        /** Value enum: "import". */
        "funding_source_type"?: unknown;
    })
        & (Exclude<GiftCardFundingSource & object, readonly unknown[]>);
    /** RFC3339 timestamp. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z". */
    "source_created_at"?: string;
    /**
     * The positive USD balance to import. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code. amount (Required): integer string. Use an integer string (decimal
     * digits), not a floating-point number. Format: int64. minimum: 1. Amount in the currency's
     * minor unit, such as cents for USD. Use an integer string (decimal digits), not a
     * floating-point number. Format: int64. minimum: 0. currency (Required): string. Uses ISO 4217
     * currency codes. Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
     * minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Value enum: "USD".
     */
    "value_money": ({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 1.
         */
        "amount"?: `${bigint}`;
        /** Uses ISO 4217 currency codes. Value enum: "USD". */
        "currency"?: unknown;
    })
        & (Exclude<MoneyValue & object, readonly unknown[]>);
};
/** The value and source of the imported gift card. */
export type ImportGiftCardFundingInput = {
    /**
     * The amount originally paid, if known. anyOf[1] (Value): {@link MoneyValueInput}. Monetary
     * amount represented as integer minor units plus an ISO 4217 currency code. anyOf[1].amount
     * (Required): integer string. Use an integer string (decimal digits), not a floating-point
     * number. Format: int64. minimum: 0. Amount in the currency's minor unit, such as cents for
     * USD. Use an integer string (decimal digits), not a floating-point number. Format: int64.
     * minimum: 0. anyOf[1].currency (Required): string. Three-letter uppercase ISO 4217 currency
     * code for this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. anyOf[2]
     * (Value): null.
     */
    "consideration_money"?: ((({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 0.
         */
        "amount"?: `${bigint}` | bigint;
    })
        & (Exclude<MoneyValueInput & object, readonly unknown[]>))
        | (null));
    /**
     * The import funding source and its reference in your old system. Where the value of a gift
     * card load came from, such as an external payment, a Flint payment, an import, or an
     * adjustment, with your reference for it. funding_source_type (Required): string. Where the
     * value came from. Value enum: "import". customer_id (Optional): string. ID of the customer
     * the funding is attributed to. Required for `external_payment` and `flint_manual_payment`;
     * optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". external_reference_id (Required): string. Your reference
     * for the payment or import record that funded this value, such as a POS sale ID. Required; 1
     * to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842". order_id
     * (Optional): string. ID of the order that funded the value. Required for
     * `flint_manual_payment` and `store_credit`; not accepted for `external_payment` or `import`.
     * minLength: 1. maxLength: 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A". payment_intent_id
     * (Optional): string. The original payment for flint_payment or store_credit value. For
     * standalone paid funding, use a captured payment intent without an order_id. Order-linked
     * payments fund purchased cards or store credit through their order. minLength: 1. maxLength:
     * 255. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". oneOf[1] (Value): {@link
     * GiftCardFundingSourceExternalPaymentRequestInput}. The `external_payment` variant of
     * `GiftCardFundingSource`. oneOf[2] (Value): {@link
     * GiftCardFundingSourceFlintPaymentRequestInput}. The `flint_payment` variant of
     * `GiftCardFundingSource`. oneOf[3] (Value): {@link
     * GiftCardFundingSourceFlintManualPaymentRequestInput}. The `flint_manual_payment` variant of
     * `GiftCardFundingSource`. oneOf[4] (Value): {@link GiftCardFundingSourceImportRequestInput}.
     * The `import` variant of `GiftCardFundingSource`. oneOf[5] (Value): {@link
     * GiftCardFundingSourceAdjustmentRequestInput}. The `adjustment` variant of
     * `GiftCardFundingSource`. oneOf[6] (Value): {@link
     * GiftCardFundingSourceGiftCardRefundRequestInput}. The `gift_card_refund` variant of
     * `GiftCardFundingSource`. oneOf[7] (Value): {@link
     * GiftCardFundingSourceGiftCardPurchaseRefundRecoveryRequestInput}. The
     * `gift_card_purchase_refund_recovery` variant of `GiftCardFundingSource`. oneOf[8] (Value):
     * {@link GiftCardFundingSourceStoreCreditRequestInput}. The `store_credit` variant of
     * `GiftCardFundingSource`.
     */
    "source": ({
        /** Value enum: "import". */
        "funding_source_type"?: ("import") & ("import");
    })
        & (Exclude<GiftCardFundingSourceRequestInput & object, readonly unknown[]>)
        & ({
        "order_manual_payment_id"?: never;
    });
    /** RFC3339 timestamp. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z". */
    "source_created_at"?: string | globalThis.Date;
    /**
     * The positive USD balance to import. Monetary amount represented as integer minor units plus
     * an ISO 4217 currency code. amount (Required): integer string. Use an integer string (decimal
     * digits), not a floating-point number. Format: int64. minimum: 1. Amount in the currency's
     * minor unit, such as cents for USD. Use an integer string (decimal digits), not a
     * floating-point number. Format: int64. minimum: 0. currency (Required): string. Uses ISO 4217
     * currency codes. Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
     * minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Value enum: "USD".
     */
    "value_money": ({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 1.
         */
        "amount"?: `${bigint}` | bigint;
        /** Uses ISO 4217 currency codes. Value enum: "USD". */
        "currency"?: ("USD") & ("USD");
    })
        & (Exclude<MoneyValueInput & object, readonly unknown[]>);
};
/**
 * A gift card with imported value. Send its existing code, a notification to email a new code, or
 * both.
 */
export type ImportGiftCardRequest = ({
    /**
     * ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     * Value enum: "USD".
     */
    "currency": "USD" | (string & {});
    /**
     * The customer associated with this gift card. minLength: 1. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * The existing gift card value to add and its source. The value and source of the imported
     * gift card.
     */
    "funding": ImportGiftCardFunding;
    /**
     * Optional recipient notification recorded with issuance. Requires
     * commerce.gift_cards.secrets.write in addition to issuance authority. Who receives a gift
     * card notification: their `email`, optional `name` and `message`, and an optional `send_at`
     * time.
     */
    "notification"?: GiftCardNotificationRecipient;
})
    & ((unknown)
    | ({
    /**
     * Optional recipient notification recorded with issuance. Requires
     * commerce.gift_cards.secrets.write in addition to issuance authority. Who receives a gift
     * card notification: their `email`, optional `name` and `message`, and an optional `send_at`
     * time.
     */
    "notification": GiftCardNotificationRecipient;
})
    | (Record<string, unknown>));
/**
 * A gift card with imported value. Send its existing code, a notification to email a new code, or
 * both.
 */
export type ImportGiftCardRequestInput = ({
    /**
     * Existing gift card code, accepted only with funding.source.funding_source_type import. Must
     * contain 8 to 32 letters and digits after removing spaces and hyphens, and at least 12 when
     * it has only digits. Matching ignores case. A 16-character code in Flint's own alphabet also
     * reads O as 0 and I or L as 1. The supplied code is never returned. minLength: 1. maxLength:
     * 64.
     */
    "code"?: string;
    /**
     * ISO 4217 currency code. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. Example: "USD".
     * Value enum: "USD".
     */
    "currency": "USD";
    /**
     * The customer associated with this gift card. minLength: 1. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     */
    "customer_id"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * The existing gift card value to add and its source. The value and source of the imported
     * gift card.
     */
    "funding": ImportGiftCardFundingInput;
    /**
     * Optional recipient notification recorded with issuance. Requires
     * commerce.gift_cards.secrets.write in addition to issuance authority. Who receives a gift
     * card notification: their `email`, optional `name` and `message`, and an optional `send_at`
     * time.
     */
    "notification"?: GiftCardNotificationRecipientInput;
})
    & (({
    /**
     * Existing gift card code, accepted only with funding.source.funding_source_type import. Must
     * contain 8 to 32 letters and digits after removing spaces and hyphens, and at least 12 when
     * it has only digits. Matching ignores case. A 16-character code in Flint's own alphabet also
     * reads O as 0 and I or L as 1. The supplied code is never returned. minLength: 1. maxLength:
     * 64.
     */
    "code": string;
})
    | ({
    /**
     * Optional recipient notification recorded with issuance. Requires
     * commerce.gift_cards.secrets.write in addition to issuance authority. Who receives a gift
     * card notification: their `email`, optional `name` and `message`, and an optional `send_at`
     * time.
     */
    "notification": GiftCardNotificationRecipientInput;
}));
/** A page of `Import` objects. */
export type ImportListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * Import}. A job that creates records from staged entries.
     */
    "data": Array<Import>;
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
/** The opening quantity for a variant at one Location. */
export type ImportOpeningStockRequest = {
    /**
     * The Location where the opening quantity is counted. minLength: 1. pattern:
     * ^loc_[0-9A-HJKMNP-TV-Z]{26}$. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id": string;
    /**
     * The quantity on hand at the Location. Send a whole number because fractional quantities are
     * not supported. Format: int64. minimum: 0. maximum: 1000000000.
     */
    "on_hand_quantity": number;
};
/** The opening quantity for a variant at one Location. */
export type ImportOpeningStockRequestInput = ImportOpeningStockRequest;
/** An optioned product with variants formed from its option values. */
export type ImportProductInputOptioned = ({
    /**
     * Relationship set of category handles that must already exist. Each handle has 1 to 100
     * characters (Unicode code points). Unknown handles return RESOURCE_NOT_FOUND. Replaces the
     * whole set when present; send [] to clear it. On PATCH, omission leaves it unchanged. Does
     * not require expected_version. maxItems: 100. uniqueItems: true. [] (Value): string.
     * minLength: 1. maxLength: 100. pattern: ^[a-z0-9]+(-[a-z0-9]+)*$.
     */
    "category_handles"?: Array<string>;
    /** Description of the product shown to buyers. minLength: 1. maxLength: 2048. */
    "description"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * The complete desired gallery in display order. The first image is primary. Send [] to clear
     * the gallery. minItems: 0. maxItems: 8. [] (Value): {@link ImageRequest}. An image you supply
     * by `source_url`, with optional `alt` text and external reference.
     */
    "images"?: Array<ImageRequest>;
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
     * Attached modifier set. Send null on update to remove it. minLength: 1. Example:
     * "ms_01KEZF7C007EWZVVFAWVJJM8NR".
     */
    "modifier_set_id"?: string | null;
    /**
     * Product name shown to buyers. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * maxLength: 255.
     */
    "name": string;
    /**
     * Options and values that distinguish this product's variants. Send with variants instead of
     * default_variant. minItems: 1. [] (Value): {@link CreateProductOptionRequest}. A product
     * option to create with a product, such as size, with its values, position, and status.
     */
    "options": Array<CreateProductOptionRequest>;
    /**
     * Kind of goods or service this product represents. New variants of digital products store
     * digital_goods when line_item_tax_category is omitted; explicit categories are preserved.
     * Value enum: "physical", "service", "fee", "digital", "gift_card".
     */
    "product_type": "physical" | "service" | "fee" | "digital" | "gift_card" | (string & {});
    /**
     * Whether the product is active or inactive. An inactive product's variants cannot be sold.
     * Default: "active". Value enum: "active", "inactive".
     */
    "status"?: "active" | "inactive" | (string & {});
    /** Selects the variant mode branch. Value enum: "optioned". */
    "variant_mode": "optioned" | (string & {});
    /**
     * The variants of an optioned product. Each variant selects one active value for every option.
     * Send up to 250 variants. minItems: 1. maxItems: 250. [] (Value): {@link
     * ImportProductVariantRequest}. A variant to create during a product import, with optional
     * opening stock.
     */
    "variants": Array<ImportProductVariantRequest>;
})
    & (({
    /** Value enum: "optioned". */
    "variant_mode": "optioned" | (string & {});
    /**
     * Options and values that distinguish this product's variants. Send with variants instead of
     * default_variant. minItems: 1. [] (Value): {@link CreateProductOptionRequest}. A product
     * option to create with a product, such as size, with its values, position, and status.
     */
    "options": Array<CreateProductOptionRequest>;
    /**
     * The variants of an optioned product. Each variant selects one active value for every option.
     * Send up to 250 variants. minItems: 1. maxItems: 250. [] (Value): {@link
     * ImportProductVariantRequest}. A variant to create during a product import, with optional
     * opening stock.
     */
    "variants": Array<ImportProductVariantRequest>;
}));
/** An optioned product with variants formed from its option values. */
export type ImportProductInputOptionedInput = ({
    /**
     * Relationship set of category handles that must already exist. Each handle has 1 to 100
     * characters (Unicode code points). Unknown handles return RESOURCE_NOT_FOUND. Replaces the
     * whole set when present; send [] to clear it. On PATCH, omission leaves it unchanged. Does
     * not require expected_version. maxItems: 100. uniqueItems: true. [] (Value): string.
     * minLength: 1. maxLength: 100. pattern: ^[a-z0-9]+(-[a-z0-9]+)*$.
     */
    "category_handles"?: Array<string>;
    /** Description of the product shown to buyers. minLength: 1. maxLength: 2048. */
    "description"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * The complete desired gallery in display order. The first image is primary. Send [] to clear
     * the gallery. minItems: 0. maxItems: 8. [] (Value): {@link ImageRequestInput}. An image you
     * supply by `source_url`, with optional `alt` text and external reference.
     */
    "images"?: Array<ImageRequestInput>;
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
     * Attached modifier set. Send null on update to remove it. minLength: 1. Example:
     * "ms_01KEZF7C007EWZVVFAWVJJM8NR".
     */
    "modifier_set_id"?: string | null;
    /**
     * Product name shown to buyers. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * maxLength: 255.
     */
    "name": string;
    /**
     * Options and values that distinguish this product's variants. Send with variants instead of
     * default_variant. minItems: 1. [] (Value): {@link CreateProductOptionRequestInput}. A product
     * option to create with a product, such as size, with its values, position, and status.
     */
    "options": Array<CreateProductOptionRequestInput>;
    /**
     * Kind of goods or service this product represents. New variants of digital products store
     * digital_goods when line_item_tax_category is omitted; explicit categories are preserved.
     * Value enum: "physical", "service", "fee", "digital", "gift_card".
     */
    "product_type": "physical" | "service" | "fee" | "digital" | "gift_card";
    /**
     * Whether the product is active or inactive. An inactive product's variants cannot be sold.
     * Default: "active". Value enum: "active", "inactive".
     */
    "status"?: "active" | "inactive";
    /** Selects the variant mode branch. Value enum: "optioned". */
    "variant_mode": "optioned";
    /**
     * The variants of an optioned product. Each variant selects one active value for every option.
     * Send up to 250 variants. minItems: 1. maxItems: 250. [] (Value): {@link
     * ImportProductVariantRequestInput}. A variant to create during a product import, with
     * optional opening stock.
     */
    "variants": Array<ImportProductVariantRequestInput>;
})
    & (({
    /** Value enum: "optioned". */
    "variant_mode": ("optioned") & ("optioned");
    /**
     * Options and values that distinguish this product's variants. Send with variants instead of
     * default_variant. minItems: 1. [] (Value): {@link CreateProductOptionRequestInput}. A product
     * option to create with a product, such as size, with its values, position, and status.
     */
    "options": Array<CreateProductOptionRequestInput>;
    /**
     * The variants of an optioned product. Each variant selects one active value for every option.
     * Send up to 250 variants. minItems: 1. maxItems: 250. [] (Value): {@link
     * ImportProductVariantRequestInput}. A variant to create during a product import, with
     * optional opening stock.
     */
    "variants": Array<ImportProductVariantRequestInput>;
})
    & (({
    "default_variant"?: never;
})));
/** A simple product with one default variant. */
export type ImportProductInputSimple = ({
    /**
     * Relationship set of category handles that must already exist. Each handle has 1 to 100
     * characters (Unicode code points). Unknown handles return RESOURCE_NOT_FOUND. Replaces the
     * whole set when present; send [] to clear it. On PATCH, omission leaves it unchanged. Does
     * not require expected_version. maxItems: 100. uniqueItems: true. [] (Value): string.
     * minLength: 1. maxLength: 100. pattern: ^[a-z0-9]+(-[a-z0-9]+)*$.
     */
    "category_handles"?: Array<string>;
    /**
     * The single variant to create as the product's default. Send either default_variant or both
     * options and variants. A variant to create during a product import, with optional opening
     * stock.
     */
    "default_variant": ImportProductVariantRequest;
    /** Description of the product shown to buyers. minLength: 1. maxLength: 2048. */
    "description"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * The complete desired gallery in display order. The first image is primary. Send [] to clear
     * the gallery. minItems: 0. maxItems: 8. [] (Value): {@link ImageRequest}. An image you supply
     * by `source_url`, with optional `alt` text and external reference.
     */
    "images"?: Array<ImageRequest>;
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
     * Attached modifier set. Send null on update to remove it. minLength: 1. Example:
     * "ms_01KEZF7C007EWZVVFAWVJJM8NR".
     */
    "modifier_set_id"?: string | null;
    /**
     * Product name shown to buyers. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * maxLength: 255.
     */
    "name": string;
    /**
     * Kind of goods or service this product represents. New variants of digital products store
     * digital_goods when line_item_tax_category is omitted; explicit categories are preserved.
     * Value enum: "physical", "service", "fee", "digital", "gift_card".
     */
    "product_type": "physical" | "service" | "fee" | "digital" | "gift_card" | (string & {});
    /**
     * Whether the product is active or inactive. An inactive product's variants cannot be sold.
     * Default: "active". Value enum: "active", "inactive".
     */
    "status"?: "active" | "inactive" | (string & {});
    /** Selects the variant mode branch. Value enum: "simple". */
    "variant_mode": "simple" | (string & {});
})
    & (({
    /** Value enum: "simple". */
    "variant_mode": "simple" | (string & {});
    /**
     * The single variant to create as the product's default. Send either default_variant or both
     * options and variants. A variant to create during a product import, with optional opening
     * stock.
     */
    "default_variant": ImportProductVariantRequest;
}));
/** A simple product with one default variant. */
export type ImportProductInputSimpleInput = ({
    /**
     * Relationship set of category handles that must already exist. Each handle has 1 to 100
     * characters (Unicode code points). Unknown handles return RESOURCE_NOT_FOUND. Replaces the
     * whole set when present; send [] to clear it. On PATCH, omission leaves it unchanged. Does
     * not require expected_version. maxItems: 100. uniqueItems: true. [] (Value): string.
     * minLength: 1. maxLength: 100. pattern: ^[a-z0-9]+(-[a-z0-9]+)*$.
     */
    "category_handles"?: Array<string>;
    /**
     * The single variant to create as the product's default. Send either default_variant or both
     * options and variants. A variant to create during a product import, with optional opening
     * stock.
     */
    "default_variant": ImportProductVariantRequestInput;
    /** Description of the product shown to buyers. minLength: 1. maxLength: 2048. */
    "description"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * The complete desired gallery in display order. The first image is primary. Send [] to clear
     * the gallery. minItems: 0. maxItems: 8. [] (Value): {@link ImageRequestInput}. An image you
     * supply by `source_url`, with optional `alt` text and external reference.
     */
    "images"?: Array<ImageRequestInput>;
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
     * Attached modifier set. Send null on update to remove it. minLength: 1. Example:
     * "ms_01KEZF7C007EWZVVFAWVJJM8NR".
     */
    "modifier_set_id"?: string | null;
    /**
     * Product name shown to buyers. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * maxLength: 255.
     */
    "name": string;
    /**
     * Kind of goods or service this product represents. New variants of digital products store
     * digital_goods when line_item_tax_category is omitted; explicit categories are preserved.
     * Value enum: "physical", "service", "fee", "digital", "gift_card".
     */
    "product_type": "physical" | "service" | "fee" | "digital" | "gift_card";
    /**
     * Whether the product is active or inactive. An inactive product's variants cannot be sold.
     * Default: "active". Value enum: "active", "inactive".
     */
    "status"?: "active" | "inactive";
    /** Selects the variant mode branch. Value enum: "simple". */
    "variant_mode": "simple";
})
    & (({
    /** Value enum: "simple". */
    "variant_mode": ("simple") & ("simple");
    /**
     * The single variant to create as the product's default. Send either default_variant or both
     * options and variants. A variant to create during a product import, with optional opening
     * stock.
     */
    "default_variant": ImportProductVariantRequestInput;
})
    & (({
    "options"?: never;
}) & ({
    "variants"?: never;
})));
/** A product to create during an import. */
export type ImportProductRequest = ({
    /**
     * Relationship set of category handles that must already exist. Each handle has 1 to 100
     * characters (Unicode code points). Unknown handles return RESOURCE_NOT_FOUND. Replaces the
     * whole set when present; send [] to clear it. On PATCH, omission leaves it unchanged. Does
     * not require expected_version. maxItems: 100. uniqueItems: true. [] (Value): string.
     * minLength: 1. maxLength: 100. pattern: ^[a-z0-9]+(-[a-z0-9]+)*$.
     */
    "category_handles"?: Array<string>;
    /**
     * The single variant to create as the product's default. Send either default_variant or both
     * options and variants. A variant to create during a product import, with optional opening
     * stock.
     */
    "default_variant"?: ImportProductVariantRequest;
    /** Description of the product shown to buyers. minLength: 1. maxLength: 2048. */
    "description"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * The complete desired gallery in display order. The first image is primary. Send [] to clear
     * the gallery. minItems: 0. maxItems: 8. [] (Value): {@link ImageRequest}. An image you supply
     * by `source_url`, with optional `alt` text and external reference.
     */
    "images"?: Array<ImageRequest>;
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
     * Attached modifier set. Send null on update to remove it. minLength: 1. Example:
     * "ms_01KEZF7C007EWZVVFAWVJJM8NR".
     */
    "modifier_set_id"?: string | null;
    /**
     * Product name shown to buyers. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * maxLength: 255.
     */
    "name": string;
    /**
     * Options and values that distinguish this product's variants. Send with variants instead of
     * default_variant. minItems: 1. [] (Value): {@link CreateProductOptionRequest}. A product
     * option to create with a product, such as size, with its values, position, and status.
     */
    "options"?: Array<CreateProductOptionRequest>;
    /**
     * Kind of goods or service this product represents. New variants of digital products store
     * digital_goods when line_item_tax_category is omitted; explicit categories are preserved.
     * Value enum: "physical", "service", "fee", "digital", "gift_card".
     */
    "product_type": "physical" | "service" | "fee" | "digital" | "gift_card" | (string & {});
    /**
     * Whether the product is active or inactive. An inactive product's variants cannot be sold.
     * Default: "active". Value enum: "active", "inactive".
     */
    "status"?: "active" | "inactive" | (string & {});
    /** Selects the variant mode branch. Value enum: "simple", "optioned". */
    "variant_mode": "simple" | "optioned" | (string & {});
    /**
     * The variants of an optioned product. Each variant selects one active value for every option.
     * Send up to 250 variants. minItems: 1. maxItems: 250. [] (Value): {@link
     * ImportProductVariantRequest}. A variant to create during a product import, with optional
     * opening stock.
     */
    "variants"?: Array<ImportProductVariantRequest>;
})
    & ((Exclude<ImportProductInputSimple & object, readonly unknown[]>)
    | (Exclude<ImportProductInputOptioned & object, readonly unknown[]>)
    | (Record<string, unknown>));
/** A product to create during an import. */
export type ImportProductRequestInput = ({
    /**
     * Relationship set of category handles that must already exist. Each handle has 1 to 100
     * characters (Unicode code points). Unknown handles return RESOURCE_NOT_FOUND. Replaces the
     * whole set when present; send [] to clear it. On PATCH, omission leaves it unchanged. Does
     * not require expected_version. maxItems: 100. uniqueItems: true. [] (Value): string.
     * minLength: 1. maxLength: 100. pattern: ^[a-z0-9]+(-[a-z0-9]+)*$.
     */
    "category_handles"?: Array<string>;
    /**
     * The single variant to create as the product's default. Send either default_variant or both
     * options and variants. A variant to create during a product import, with optional opening
     * stock.
     */
    "default_variant"?: ImportProductVariantRequestInput;
    /** Description of the product shown to buyers. minLength: 1. maxLength: 2048. */
    "description"?: string;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * The complete desired gallery in display order. The first image is primary. Send [] to clear
     * the gallery. minItems: 0. maxItems: 8. [] (Value): {@link ImageRequestInput}. An image you
     * supply by `source_url`, with optional `alt` text and external reference.
     */
    "images"?: Array<ImageRequestInput>;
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
     * Attached modifier set. Send null on update to remove it. minLength: 1. Example:
     * "ms_01KEZF7C007EWZVVFAWVJJM8NR".
     */
    "modifier_set_id"?: string | null;
    /**
     * Product name shown to buyers. Surrounding whitespace is trimmed before length validation. A
     * supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * maxLength: 255.
     */
    "name": string;
    /**
     * Options and values that distinguish this product's variants. Send with variants instead of
     * default_variant. minItems: 1. [] (Value): {@link CreateProductOptionRequestInput}. A product
     * option to create with a product, such as size, with its values, position, and status.
     */
    "options"?: Array<CreateProductOptionRequestInput>;
    /**
     * Kind of goods or service this product represents. New variants of digital products store
     * digital_goods when line_item_tax_category is omitted; explicit categories are preserved.
     * Value enum: "physical", "service", "fee", "digital", "gift_card".
     */
    "product_type": "physical" | "service" | "fee" | "digital" | "gift_card";
    /**
     * Whether the product is active or inactive. An inactive product's variants cannot be sold.
     * Default: "active". Value enum: "active", "inactive".
     */
    "status"?: "active" | "inactive";
    /** Selects the variant mode branch. Value enum: "simple", "optioned". */
    "variant_mode": "simple" | "optioned";
    /**
     * The variants of an optioned product. Each variant selects one active value for every option.
     * Send up to 250 variants. minItems: 1. maxItems: 250. [] (Value): {@link
     * ImportProductVariantRequestInput}. A variant to create during a product import, with
     * optional opening stock.
     */
    "variants"?: Array<ImportProductVariantRequestInput>;
})
    & ((Exclude<ImportProductInputSimpleInput & object, readonly unknown[]>)
    | (Exclude<ImportProductInputOptionedInput & object, readonly unknown[]>));
/** A variant to create during a product import, with optional opening stock. */
export type ImportProductVariantRequest = ({
    /** Barcode assigned to this sellable item. minLength: 1. maxLength: 100. */
    "barcode"?: string;
    /**
     * Optional reference unit price for sale display. Must use the same currency and be strictly
     * greater than unit_price_money. Omit or send null for none. anyOf[1] (Value): {@link
     * MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency
     * code. anyOf[2] (Value): null.
     */
    "compare_at_price_money"?: ((MoneyValue) | (null));
    /**
     * Delivery profile to assign. Digital and service products require requirement required,
     * resolution_mode manual, and allowed_types exactly [digital] or [service], matching the
     * product type. Omit it to leave delivery not_applicable with no delivery requirement; digital
     * and service products never use a default. Physical products retain their default profile
     * behavior. Fees and gift cards reject profiles. minLength: 1. Example:
     * "dprof_01KEZF7C0020J13FQYNY9854R0".
     */
    "delivery_profile_id"?: string;
    /**
     * HTTPS link buyers receive once their order is paid. Omit or send null for no link. Format:
     * uri. minLength: 1. maxLength: 2048. Example: "https://downloads.example.com/guide.pdf".
     */
    "digital_delivery_url"?: string | null;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Only valid for product_type gift_card. Omission creates a fixed denomination at
     * unit_price_money. Discounted pricing requires an explicit face_value_money and price_mode
     * discounted. Gift card settings on a product variant: its `face_value_money`, price mode
     * (face value or discounted), and bounds for custom amounts.
     */
    "gift_card_configuration"?: GiftCardProductConfiguration;
    /**
     * The complete desired gallery in display order. The first image is primary. Send [] to clear
     * the gallery. minItems: 0. maxItems: 8. [] (Value): {@link ImageRequest}. An image you supply
     * by `source_url`, with optional `alt` text and external reference.
     */
    "images"?: Array<ImageRequest>;
    /**
     * New inventory item to create and track for this variant. Send either inventory_item or
     * inventory_item_id. Inventory item details you supply when creating an inventory item for a
     * product variant: `name`, `sku`, `barcode`, and metadata.
     */
    "inventory_item"?: InventoryItemCreateRequest;
    /**
     * Identifier of an existing inventory item to track for this variant. Send either
     * inventory_item_id or inventory_item. minLength: 1. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id"?: string;
    /**
     * Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and
     * service products. Payment triggers issuance for one-time orders, independent of delivery.
     * Subscription plans accept generated keys. A pool variant can also track an inventory item.
     * Both sources must have stock for checkout. Send null to clear the setting. Omission
     * preserves it on update. anyOf[1] (Value): {@link LicenseKeyConfigurationRequest}. Replaced
     * as a whole. Send every field you want to keep. Supported on physical, digital, and service
     * products. Payment triggers issuance for one-time orders, independent of delivery.
     * Subscription plans accept generated keys. A pool variant can also track an inventory item.
     * Both sources must have stock for checkout. Send null to clear the setting. Omission
     * preserves it on update. anyOf[2] (Value): null.
     */
    "license_key_configuration"?: ((LicenseKeyConfigurationRequest) | (null) | (unknown));
    /**
     * Flint line-item tax category to store. Omit for a digital product to store digital_goods;
     * explicit categories are preserved. For other product types, omission uses the merchant
     * default. Value enum: "general", "physical_goods", "digital_goods", "software", "saas",
     * "services", "professional_services", "food", "prepared_food", "clothing", "medical_goods",
     * "admission".
     */
    "line_item_tax_category"?: "general"
        | "physical_goods"
        | "digital_goods"
        | "software"
        | "saas"
        | "services"
        | "professional_services"
        | "food"
        | "prepared_food"
        | "clothing"
        | "medical_goods"
        | "admission"
        | (string & {});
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
     * Attached modifier set. Send null on update to remove it. minLength: 1. Example:
     * "ms_01KEZF7C007EWZVVFAWVJJM8NR".
     */
    "modifier_set_id"?: string | null;
    /**
     * Variant name that distinguishes it from the product's other variants. Surrounding whitespace
     * is trimmed before length validation. A supplied value cannot be blank; use null where
     * clearing is supported. minLength: 1. maxLength: 255.
     */
    "name"?: string;
    /**
     * Opening quantities at up to 20 distinct Locations. Requires inline inventory_item and
     * inventory write access. maxItems: 20. [] (Value): {@link ImportOpeningStockRequest}. The
     * opening quantity for a variant at one Location.
     */
    "opening_stock"?: Array<ImportOpeningStockRequest>;
    /**
     * Display order among the product's variants, starting at zero. When omitted in the variants
     * array on product create, defaults to the variant's array index. For default_variant,
     * defaults to zero. When creating a variant separately, defaults to the highest position among
     * the product's variants plus one, or zero for the first variant. Format: int32.
     */
    "position"?: number;
    /**
     * Up to 10 quantity price breaks. Omit the field or send [] for none. Each minimum_quantity is
     * at least 2 and strictly increases. Each unit price is positive, strictly decreases from the
     * previous price starting with the base unit price, and uses the base price's currency. Gift
     * card variants reject a nonempty array. null is invalid. maxItems: 10. [] (Value): {@link
     * QuantityPriceBreak}. A net unit price that applies when one catalog line reaches
     * minimum_quantity.
     */
    "quantity_price_breaks"?: Array<QuantityPriceBreak>;
    /**
     * Calendar release date in YYYY-MM-DD format. Omit or send null for no release date. Lines
     * created before this date in the merchant timezone are pre-orders. Format: date. minLength:
     * 1. Example: "2026-08-02".
     */
    "release_date"?: string | null;
    /**
     * Option name and value selections for this variant. When present on an update, replaces the
     * entire selection. Omit to leave unchanged. Select one active value for every active option.
     * null is invalid. [] (Value): {@link ProductVariantSelectedOptionRequest}. An option name and
     * value you choose to identify a product variant, such as Size and Large.
     */
    "selected_options"?: Array<ProductVariantSelectedOptionRequest>;
    /** Stock keeping unit assigned to this sellable item. minLength: 1. maxLength: 100. */
    "sku"?: string;
    /**
     * Whether the variant is active or inactive. An inactive variant cannot be sold. Default:
     * "active". Value enum: "active", "inactive".
     */
    "status"?: "active" | "inactive" | (string & {});
    /** Whether this item is subject to tax. */
    "taxable"?: boolean;
    /**
     * Per-unit measurement. Omitted when unknown. Package or item dimensions as `length`, `width`,
     * and `height` in the given `unit`.
     */
    "unit_dimensions"?: Dimensions;
    /**
     * Base unit price in the currency's smallest unit. It applies below the first quantity price
     * break. amount (Required): integer string. Positive amount in the currency's minor unit, such
     * as cents for USD. Use an integer string (decimal digits), not a floating-point number.
     * Format: int64. minimum: 1. currency (Required): string. Three-letter uppercase ISO 4217
     * currency code for this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * Example: "USD".
     */
    "unit_price_money": {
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
    };
    /**
     * Per-unit measurement. Omitted when unknown. A weight value in grams, kilograms, ounces, or
     * pounds, used in delivery profile configuration.
     */
    "unit_weight"?: Weight;
});
/** A variant to create during a product import, with optional opening stock. */
export type ImportProductVariantRequestInput = ({
    /** Barcode assigned to this sellable item. minLength: 1. maxLength: 100. */
    "barcode"?: string;
    /**
     * Optional reference unit price for sale display. Must use the same currency and be strictly
     * greater than unit_price_money. Omit or send null for none. anyOf[1] (Value): {@link
     * MoneyValueInput}. Monetary amount represented as integer minor units plus an ISO 4217
     * currency code. anyOf[2] (Value): null.
     */
    "compare_at_price_money"?: ((MoneyValueInput) | (null));
    /**
     * Delivery profile to assign. Digital and service products require requirement required,
     * resolution_mode manual, and allowed_types exactly [digital] or [service], matching the
     * product type. Omit it to leave delivery not_applicable with no delivery requirement; digital
     * and service products never use a default. Physical products retain their default profile
     * behavior. Fees and gift cards reject profiles. minLength: 1. Example:
     * "dprof_01KEZF7C0020J13FQYNY9854R0".
     */
    "delivery_profile_id"?: string;
    /**
     * HTTPS link buyers receive once their order is paid. Omit or send null for no link. Format:
     * uri. minLength: 1. maxLength: 2048. Example: "https://downloads.example.com/guide.pdf".
     */
    "digital_delivery_url"?: string | null;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Only valid for product_type gift_card. Omission creates a fixed denomination at
     * unit_price_money. Discounted pricing requires an explicit face_value_money and price_mode
     * discounted. Gift card settings on a product variant: its `face_value_money`, price mode
     * (face value or discounted), and bounds for custom amounts.
     */
    "gift_card_configuration"?: GiftCardProductConfigurationRequestInput;
    /**
     * The complete desired gallery in display order. The first image is primary. Send [] to clear
     * the gallery. minItems: 0. maxItems: 8. [] (Value): {@link ImageRequestInput}. An image you
     * supply by `source_url`, with optional `alt` text and external reference.
     */
    "images"?: Array<ImageRequestInput>;
    /**
     * New inventory item to create and track for this variant. Send either inventory_item or
     * inventory_item_id. Inventory item details you supply when creating an inventory item for a
     * product variant: `name`, `sku`, `barcode`, and metadata.
     */
    "inventory_item"?: InventoryItemCreateRequestInput;
    /**
     * Identifier of an existing inventory item to track for this variant. Send either
     * inventory_item_id or inventory_item. minLength: 1. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id"?: string;
    /**
     * Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and
     * service products. Payment triggers issuance for one-time orders, independent of delivery.
     * Subscription plans accept generated keys. A pool variant can also track an inventory item.
     * Both sources must have stock for checkout. Send null to clear the setting. Omission
     * preserves it on update. anyOf[1] (Value): {@link LicenseKeyConfigurationRequestInput}.
     * Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and
     * service products. Payment triggers issuance for one-time orders, independent of delivery.
     * Subscription plans accept generated keys. A pool variant can also track an inventory item.
     * Both sources must have stock for checkout. Send null to clear the setting. Omission
     * preserves it on update. anyOf[2] (Value): null.
     */
    "license_key_configuration"?: ((LicenseKeyConfigurationRequestInput) | (null));
    /**
     * Flint line-item tax category to store. Omit for a digital product to store digital_goods;
     * explicit categories are preserved. For other product types, omission uses the merchant
     * default. Value enum: "general", "physical_goods", "digital_goods", "software", "saas",
     * "services", "professional_services", "food", "prepared_food", "clothing", "medical_goods",
     * "admission".
     */
    "line_item_tax_category"?: "general"
        | "physical_goods"
        | "digital_goods"
        | "software"
        | "saas"
        | "services"
        | "professional_services"
        | "food"
        | "prepared_food"
        | "clothing"
        | "medical_goods"
        | "admission";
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
     * Attached modifier set. Send null on update to remove it. minLength: 1. Example:
     * "ms_01KEZF7C007EWZVVFAWVJJM8NR".
     */
    "modifier_set_id"?: string | null;
    /**
     * Variant name that distinguishes it from the product's other variants. Surrounding whitespace
     * is trimmed before length validation. A supplied value cannot be blank; use null where
     * clearing is supported. minLength: 1. maxLength: 255.
     */
    "name"?: string;
    /**
     * Opening quantities at up to 20 distinct Locations. Requires inline inventory_item and
     * inventory write access. maxItems: 20. [] (Value): {@link ImportOpeningStockRequestInput}.
     * The opening quantity for a variant at one Location.
     */
    "opening_stock"?: Array<ImportOpeningStockRequestInput>;
    /**
     * Display order among the product's variants, starting at zero. When omitted in the variants
     * array on product create, defaults to the variant's array index. For default_variant,
     * defaults to zero. When creating a variant separately, defaults to the highest position among
     * the product's variants plus one, or zero for the first variant. Format: int32.
     */
    "position"?: number;
    /**
     * Up to 10 quantity price breaks. Omit the field or send [] for none. Each minimum_quantity is
     * at least 2 and strictly increases. Each unit price is positive, strictly decreases from the
     * previous price starting with the base unit price, and uses the base price's currency. Gift
     * card variants reject a nonempty array. null is invalid. maxItems: 10. [] (Value): {@link
     * QuantityPriceBreakRequestInput}. A net unit price that applies when one catalog line reaches
     * minimum_quantity.
     */
    "quantity_price_breaks"?: Array<QuantityPriceBreakRequestInput>;
    /**
     * Calendar release date in YYYY-MM-DD format. Omit or send null for no release date. Lines
     * created before this date in the merchant timezone are pre-orders. Format: date. minLength:
     * 1. Example: "2026-08-02".
     */
    "release_date"?: string | null;
    /**
     * Option name and value selections for this variant. When present on an update, replaces the
     * entire selection. Omit to leave unchanged. Select one active value for every active option.
     * null is invalid. [] (Value): {@link ProductVariantSelectedOptionRequestInput}. An option
     * name and value you choose to identify a product variant, such as Size and Large.
     */
    "selected_options"?: Array<ProductVariantSelectedOptionRequestInput>;
    /** Stock keeping unit assigned to this sellable item. minLength: 1. maxLength: 100. */
    "sku"?: string;
    /**
     * Whether the variant is active or inactive. An inactive variant cannot be sold. Default:
     * "active". Value enum: "active", "inactive".
     */
    "status"?: "active" | "inactive";
    /** Whether this item is subject to tax. */
    "taxable"?: boolean;
    /**
     * Per-unit measurement. Omitted when unknown. Package or item dimensions as `length`, `width`,
     * and `height` in the given `unit`.
     */
    "unit_dimensions"?: DimensionsRequestInput;
    /**
     * Base unit price in the currency's smallest unit. It applies below the first quantity price
     * break. amount (Required): integer string. Positive amount in the currency's minor unit, such
     * as cents for USD. Use an integer string (decimal digits), not a floating-point number.
     * Format: int64. minimum: 1. currency (Required): string. Three-letter uppercase ISO 4217
     * currency code for this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * Example: "USD".
     */
    "unit_price_money": {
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
    };
    /**
     * Per-unit measurement. Omitted when unknown. A weight value in grams, kilograms, ounces, or
     * pounds, used in delivery profile configuration.
     */
    "unit_weight"?: WeightRequestInput;
})
    & ({
    "inventory_item"?: never;
} | {
    "inventory_item_id"?: never;
});
/** A response containing `Import` data. */
export type ImportResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A job that creates
     * records from staged entries.
     */
    "data": Import;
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
export type ImportsCancelParams = (InputValue<{}> | {})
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
export type ImportsCreateEntriesParams = (CreateImportEntriesRequestInput)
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
export type ImportsCreateParams = (InputValue<CreateImportRequestInput>)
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
export type ImportsGetParams = DisputesAcceptParams;
export type ImportsListEntriesParams = {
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
     * Return entries in any of these statuses. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "pending", "succeeded", "failed", "canceled". Value enum:
     * "pending", "succeeded", "failed", "canceled". anyOf[1] (Value): Array of string. minItems:
     * 1. [] enum: "pending", "succeeded", "failed", "canceled". anyOf[1][] (Value): string. Value
     * enum: "pending", "succeeded", "failed", "canceled". anyOf[2] (Value): string. Value enum:
     * "pending", "succeeded", "failed", "canceled".
     */
    "status"?: InputValue<("pending" | "succeeded" | "failed" | "canceled")
        | readonly ("pending" | "succeeded" | "failed" | "canceled")[]>;
    /**
     * Return entries with any of these outcomes. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "created", "existing". Value enum: "created", "existing".
     * anyOf[1] (Value): Array of string. minItems: 1. [] enum: "created", "existing". anyOf[1][]
     * (Value): string. Value enum: "created", "existing". anyOf[2] (Value): string. Value enum:
     * "created", "existing".
     */
    "outcome"?: InputValue<("created" | "existing") | readonly ("created" | "existing")[]>;
    /**
     * Return entries with any of these removal results. Values are trimmed and deduplicated in
     * first-seen order; empty or unknown entries are rejected. Values within this filter are ORed;
     * separate filters are ANDed. [] enum: "removed", "kept". Value enum: "removed", "kept".
     * anyOf[1] (Value): Array of string. minItems: 1. [] enum: "removed", "kept". anyOf[1][]
     * (Value): string. Value enum: "removed", "kept". anyOf[2] (Value): string. Value enum:
     * "removed", "kept".
     */
    "removal_status"?: InputValue<("removed" | "kept") | readonly ("removed" | "kept")[]>;
    /** Match the source key byte for byte. minLength: 1. maxLength: 255. */
    "key"?: InputValue<string>;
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
export type ImportsListParams = {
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
     * Return any of these import types. Values are trimmed and deduplicated in first-seen order;
     * empty or unknown entries are rejected. Values within this filter are ORed; separate filters
     * are ANDed. [] enum: "customers", "products", "gift_cards". Value enum: "customers",
     * "products", "gift_cards". anyOf[1] (Value): Array of string. minItems: 1. [] enum:
     * "customers", "products", "gift_cards". anyOf[1][] (Value): string. Value enum: "customers",
     * "products", "gift_cards". anyOf[2] (Value): string. Value enum: "customers", "products",
     * "gift_cards".
     */
    "import_type"?: InputValue<("customers" | "products" | "gift_cards") | readonly ("customers" | "products" | "gift_cards")[]>;
    /**
     * Return any of these import statuses. Values are trimmed and deduplicated in first-seen
     * order; empty or unknown entries are rejected. Values within this filter are ORed; separate
     * filters are ANDed. [] enum: "draft", "pending", "processing", "completed", "canceled",
     * "expired". Value enum: "draft", "pending", "processing", "completed", "canceled", "expired".
     * anyOf[1] (Value): Array of string. minItems: 1. [] enum: "draft", "pending", "processing",
     * "completed", "canceled", "expired". anyOf[1][] (Value): string. Value enum: "draft",
     * "pending", "processing", "completed", "canceled", "expired". anyOf[2] (Value): string. Value
     * enum: "draft", "pending", "processing", "completed", "canceled", "expired".
     */
    "status"?: InputValue<("draft" | "pending" | "processing" | "completed" | "canceled" | "expired")
        | readonly ("draft" | "pending" | "processing" | "completed" | "canceled" | "expired")[]>;
    /** Exclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
    /**
     * Filter by the Idempotency-Key sent when you created the import, after trimming surrounding
     * whitespace. Matching is exact and case-sensitive within your caller namespace. Returns the
     * import's current status and counts. minLength: 1. maxLength: 255. pattern:
     * ^[^\x00\r\n]*[^\x00\t\n\v\f\r ][^\x00\r\n]*$.
     */
    "idempotency_key"?: InputValue<string>;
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
export type ImportsRemoveRecordsParams = ImportsCancelParams;
export type ImportsStartParams = ImportsCancelParams;
/**
 * The initial funding for a new gift card: the `source` of the value, the `value_money`, and
 * optional consideration and source time.
 */
export type InitialGiftCardFunding = ({
    /**
     * What the buyer paid for the value, separate from `value_money`. `null` when no payment
     * amount is recorded. anyOf[1] (Value): {@link MoneyValue}. Monetary amount represented as
     * integer minor units plus an ISO 4217 currency code. anyOf[1].amount (Required): integer
     * string. Use an integer string (decimal digits), not a floating-point number. Format: int64.
     * minimum: 0. Amount in the currency's minor unit, such as cents for USD. Use an integer
     * string (decimal digits), not a floating-point number. Format: int64. minimum: 0.
     * anyOf[1].currency (Required): string. Three-letter uppercase ISO 4217 currency code for this
     * amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. anyOf[2] (Value):
     * null.
     */
    "consideration_money"?: ((({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 0.
         */
        "amount"?: `${bigint}`;
    })
        & (Exclude<MoneyValue & object, readonly unknown[]>))
        | (null)
        | (unknown));
    /**
     * Where the value came from, with your reference for it. Where the value of a gift card load
     * came from, such as an external payment, a Flint payment, an import, or an adjustment, with
     * your reference for it. funding_source_type (Required): string. Where the value came from.
     * Value enum: "external_payment", "flint_payment", "import". customer_id (Optional): string.
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". external_reference_id (Required): string. Your reference
     * for the payment or import record that funded this value, such as a POS sale ID. Required; 1
     * to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842". order_id
     * (Optional): string. ID of the order that funded the value. Required for
     * `flint_manual_payment` and `store_credit`; not accepted for `external_payment` or `import`.
     * minLength: 1. maxLength: 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * order_manual_payment_id (Optional): string. ID of the manual payment on the order that
     * funded the value. Required for `flint_manual_payment`. minLength: 1. maxLength: 255.
     * Example: "omp_01KEZF7C007J18203RBJKB9TYE". payment_intent_id (Optional): string. The
     * original payment for flint_payment or store_credit value. For standalone paid funding, use a
     * captured payment intent without an order_id. Order-linked payments fund purchased cards or
     * store credit through their order. minLength: 1. maxLength: 255. Example:
     * "pi_01KEZF7C00G8H9D509YEV22P7R". refund_id (Optional): string. Refund that issued this
     * value. Present only when funding_source_type is store_credit. minLength: 1. Example:
     * "ref_01KEZF7C003DTD59WKYHEXYQ1K". oneOf[1] (Value): {@link
     * GiftCardFundingSourceExternalPayment}. The `external_payment` variant of
     * `GiftCardFundingSource`. oneOf[2] (Value): {@link GiftCardFundingSourceFlintPayment}. The
     * `flint_payment` variant of `GiftCardFundingSource`. oneOf[3] (Value): {@link
     * GiftCardFundingSourceFlintManualPayment}. The `flint_manual_payment` variant of
     * `GiftCardFundingSource`. oneOf[4] (Value): {@link GiftCardFundingSourceImport}. The `import`
     * variant of `GiftCardFundingSource`. oneOf[5] (Value): {@link
     * GiftCardFundingSourceAdjustment}. The `adjustment` variant of `GiftCardFundingSource`.
     * oneOf[6] (Value): {@link GiftCardFundingSourceGiftCardRefund}. The `gift_card_refund`
     * variant of `GiftCardFundingSource`. oneOf[7] (Value): {@link
     * GiftCardFundingSourceGiftCardPurchaseRefundRecovery}. The
     * `gift_card_purchase_refund_recovery` variant of `GiftCardFundingSource`. oneOf[8] (Value):
     * {@link GiftCardFundingSourceStoreCredit}. The `store_credit` variant of
     * `GiftCardFundingSource`.
     */
    "source": ({
        /** Value enum: "external_payment", "flint_payment", "import". */
        "funding_source_type"?: unknown;
    })
        & (Exclude<GiftCardFundingSource & object, readonly unknown[]>);
    /** RFC3339 timestamp. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z". */
    "source_created_at"?: string;
    /**
     * The face value the load adds to the card. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. amount (Required): integer string. Use an integer string
     * (decimal digits), not a floating-point number. Format: int64. minimum: 1. Amount in the
     * currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a
     * floating-point number. Format: int64. minimum: 0. currency (Required): string. Three-letter
     * uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3.
     * pattern: ^[A-Z]{3}$.
     */
    "value_money": ({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 1.
         */
        "amount"?: `${bigint}`;
    })
        & (Exclude<MoneyValue & object, readonly unknown[]>);
});
/**
 * The initial funding for a new gift card: the `source` of the value, the `value_money`, and
 * optional consideration and source time.
 */
export type InitialGiftCardFundingInput = ({
    /**
     * What the buyer paid for the value, separate from `value_money`. `null` when no payment
     * amount is recorded. anyOf[1] (Value): {@link MoneyValueInput}. Monetary amount represented
     * as integer minor units plus an ISO 4217 currency code. anyOf[1].amount (Required): integer
     * string. Use an integer string (decimal digits), not a floating-point number. Format: int64.
     * minimum: 0. Amount in the currency's minor unit, such as cents for USD. Use an integer
     * string (decimal digits), not a floating-point number. Format: int64. minimum: 0.
     * anyOf[1].currency (Required): string. Three-letter uppercase ISO 4217 currency code for this
     * amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. anyOf[2] (Value):
     * null.
     */
    "consideration_money"?: ((({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 0.
         */
        "amount"?: `${bigint}` | bigint;
    })
        & (Exclude<MoneyValueInput & object, readonly unknown[]>))
        | (null));
    /**
     * Where the value came from, with your reference for it. Where the value of a gift card load
     * came from, such as an external payment, a Flint payment, an import, or an adjustment, with
     * your reference for it. funding_source_type (Required): string. Where the value came from.
     * Value enum: "external_payment", "flint_payment", "import". customer_id (Optional): string.
     * ID of the customer the funding is attributed to. Required for `external_payment` and
     * `flint_manual_payment`; optional for `import`. minLength: 1. maxLength: 255. Example:
     * "cus_01KEZF7C006X9JK6NZNA2SM9XD". external_reference_id (Required): string. Your reference
     * for the payment or import record that funded this value, such as a POS sale ID. Required; 1
     * to 255 characters. minLength: 1. maxLength: 255. Example: "warehouse-1842". order_id
     * (Optional): string. ID of the order that funded the value. Required for
     * `flint_manual_payment` and `store_credit`; not accepted for `external_payment` or `import`.
     * minLength: 1. maxLength: 255. Example: "ord_01KEZF7C0054GQKJ142A8X367A". payment_intent_id
     * (Optional): string. The original payment for flint_payment or store_credit value. For
     * standalone paid funding, use a captured payment intent without an order_id. Order-linked
     * payments fund purchased cards or store credit through their order. minLength: 1. maxLength:
     * 255. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". oneOf[1] (Value): {@link
     * GiftCardFundingSourceExternalPaymentRequestInput}. The `external_payment` variant of
     * `GiftCardFundingSource`. oneOf[2] (Value): {@link
     * GiftCardFundingSourceFlintPaymentRequestInput}. The `flint_payment` variant of
     * `GiftCardFundingSource`. oneOf[3] (Value): {@link
     * GiftCardFundingSourceFlintManualPaymentRequestInput}. The `flint_manual_payment` variant of
     * `GiftCardFundingSource`. oneOf[4] (Value): {@link GiftCardFundingSourceImportRequestInput}.
     * The `import` variant of `GiftCardFundingSource`. oneOf[5] (Value): {@link
     * GiftCardFundingSourceAdjustmentRequestInput}. The `adjustment` variant of
     * `GiftCardFundingSource`. oneOf[6] (Value): {@link
     * GiftCardFundingSourceGiftCardRefundRequestInput}. The `gift_card_refund` variant of
     * `GiftCardFundingSource`. oneOf[7] (Value): {@link
     * GiftCardFundingSourceGiftCardPurchaseRefundRecoveryRequestInput}. The
     * `gift_card_purchase_refund_recovery` variant of `GiftCardFundingSource`. oneOf[8] (Value):
     * {@link GiftCardFundingSourceStoreCreditRequestInput}. The `store_credit` variant of
     * `GiftCardFundingSource`.
     */
    "source": ({
        /** Value enum: "external_payment", "flint_payment", "import". */
        "funding_source_type"?: "external_payment" | "flint_payment" | "import";
    })
        & (Exclude<GiftCardFundingSourceRequestInput & object, readonly unknown[]>)
        & ({
        "order_manual_payment_id"?: never;
    });
    /** RFC3339 timestamp. Format: date-time. minLength: 1. Example: "2026-08-02T16:00:00Z". */
    "source_created_at"?: string | globalThis.Date;
    /**
     * The face value the load adds to the card. Monetary amount represented as integer minor units
     * plus an ISO 4217 currency code. amount (Required): integer string. Use an integer string
     * (decimal digits), not a floating-point number. Format: int64. minimum: 1. Amount in the
     * currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a
     * floating-point number. Format: int64. minimum: 0. currency (Required): string. Three-letter
     * uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3.
     * pattern: ^[A-Z]{3}$.
     */
    "value_money": ({
        /**
         * Use an integer string (decimal digits), not a floating-point number. Format: int64.
         * minimum: 1.
         */
        "amount"?: `${bigint}` | bigint;
    })
        & (Exclude<MoneyValueInput & object, readonly unknown[]>);
});
/**
 * A modifier group defined inline when setting up a modifier set, with its name, rules for how
 * many options can be selected, and its modifiers.
 */
export type InlineModifierGroupRequest = {
    /** Whether buyers can select more than one unit of a list modifier. Default: false. */
    "allow_quantities"?: boolean;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Maximum whole-number quantity for each selected list modifier when allow_quantities is true;
     * fractional quantities are not supported. Format: int64.
     */
    "max_quantity"?: number;
    /**
     * Maximum number of distinct modifiers buyers can select from a list group. Omit it for no
     * limit. A modifier set can override this value. Format: int32.
     */
    "max_selected"?: number;
    /**
     * Maximum combined whole-number quantity across selected list modifiers; fractional quantities
     * are not supported. Format: int64.
     */
    "max_total_quantity"?: number;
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
     * Minimum whole-number quantity for each selected list modifier when allow_quantities is true;
     * fractional quantities are not supported. Format: int64.
     */
    "min_quantity"?: number;
    /**
     * Minimum number of distinct modifiers buyers must select from a list group. Omit it to
     * require no selections. A modifier set can override this value. Format: int32.
     */
    "min_selected"?: number;
    /**
     * Stable identifier of the modifier group. For a group a modifier set owns (`source: inline`),
     * read it through `GET /v1/modifier-sets/{modifier_set_id}`; `/v1/modifier-groups` doesn't
     * return it. minLength: 1. Example: "mg_01KEZF7C00XKJJATARG7KDBYM9".
     */
    "modifier_group_id"?: string;
    /**
     * Whether buyers choose from a list of modifiers or enter text. On create, inferred as text
     * when text configuration is supplied, otherwise list. Value enum: "list", "text".
     */
    "modifier_group_type"?: "list" | "text" | (string & {});
    /**
     * Choices in a list group. Only active modifiers whose set override's available is not false
     * are offered to buyers. Text groups do not have choices. [] (Value): {@link ModifierRequest}.
     * A modifier you supply when creating or updating a modifier group, such as an add-on with a
     * price change.
     */
    "modifiers"?: Array<ModifierRequest>;
    /**
     * Name of the modifier group shown to buyers. Surrounding whitespace is trimmed before length
     * validation. A supplied value cannot be blank; use null where clearing is supported.
     * minLength: 1. maxLength: 255.
     */
    "name": string;
    /**
     * Whether selections from this group appear in fulfillment details unless overridden for a
     * modifier set.
     */
    "show_on_fulfillment"?: boolean;
    /**
     * Whether selections from this group appear on buyer receipts unless overridden for a modifier
     * set.
     */
    "show_on_receipt"?: boolean;
    /**
     * Lifecycle status of the modifier group. Only active groups can be offered to buyers;
     * archived groups remain readable and cannot be edited. Value enum: "active", "inactive".
     */
    "status"?: "active" | "inactive" | (string & {});
    /**
     * Text entry rules for a text group. Use text.required to require a value; list groups use
     * min_selected instead. Settings for a text modifier group when creating or updating one:
     * required, multiline, and length limits.
     */
    "text"?: TextModifierConfigRequest;
};
/**
 * A modifier group defined inline when setting up a modifier set, with its name, rules for how
 * many options can be selected, and its modifiers.
 */
export type InlineModifierGroupRequestInput = {
    /** Whether buyers can select more than one unit of a list modifier. Default: false. */
    "allow_quantities"?: boolean;
    /**
     * Caller-owned identifier for this resource in an external system. minLength: 1. maxLength:
     * 255. Example: "warehouse-1842".
     */
    "external_reference_id"?: string;
    /**
     * Maximum whole-number quantity for each selected list modifier when allow_quantities is true;
     * fractional quantities are not supported. Format: int64.
     */
    "max_quantity"?: number;
    /**
     * Maximum number of distinct modifiers buyers can select from a list group. Omit it for no
     * limit. A modifier set can override this value. Format: int32.
     */
    "max_selected"?: number;
    /**
     * Maximum combined whole-number quantity across selected list modifiers; fractional quantities
     * are not supported. Format: int64.
     */
    "max_total_quantity"?: number;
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
     * Minimum whole-number quantity for each selected list modifier when allow_quantities is true;
     * fractional quantities are not supported. Format: int64.
     */
    "min_quantity"?: number;
    /**
     * Minimum number of distinct modifiers buyers must select from a list group. Omit it to
     * require no selections. A modifier set can override this value. Format: int32.
     */
    "min_selected"?: number;
    /**
     * Stable identifier of the modifier group. For a group a modifier set owns (`source: inline`),
     * read it through `GET /v1/modifier-sets/{modifier_set_id}`; `/v1/modifier-groups` doesn't
     * return it. minLength: 1. Example: "mg_01KEZF7C00XKJJATARG7KDBYM9".
     */
    "modifier_group_id"?: string;
    /**
     * Whether buyers choose from a list of modifiers or enter text. On create, inferred as text
     * when text configuration is supplied, otherwise list. Value enum: "list", "text".
     */
    "modifier_group_type"?: "list" | "text";
    /**
     * Choices in a list group. Only active modifiers whose set override's available is not false
     * are offered to buyers. Text groups do not have choices. [] (Value): {@link
     * ModifierRequestInput}. A modifier you supply when creating or updating a modifier group,
     * such as an add-on with a price change.
     */
    "modifiers"?: Array<ModifierRequestInput>;
    /**
     * Name of the modifier group shown to buyers. Surrounding whitespace is trimmed before length
     * validation. A supplied value cannot be blank; use null where clearing is supported.
     * minLength: 1. maxLength: 255.
     */
    "name": string;
    /**
     * Whether selections from this group appear in fulfillment details unless overridden for a
     * modifier set.
     */
    "show_on_fulfillment"?: boolean;
    /**
     * Whether selections from this group appear on buyer receipts unless overridden for a modifier
     * set.
     */
    "show_on_receipt"?: boolean;
    /**
     * Lifecycle status of the modifier group. Only active groups can be offered to buyers;
     * archived groups remain readable and cannot be edited. Value enum: "active", "inactive".
     */
    "status"?: "active" | "inactive";
    /**
     * Text entry rules for a text group. Use text.required to require a value; list groups use
     * min_selected instead. Settings for a text modifier group when creating or updating one:
     * required, multiline, and length limits.
     */
    "text"?: TextModifierConfigRequestInput;
};
/**
 * Says that an inventory reservation needs action, with the `reason` and the reservation lines
 * affected.
 */
export type InventoryActionRequired = {
    /**
     * IDs of the reservation lines that need action. [] (Value): string. Example:
     * "invrln_01KEZF7C002JCDA729XDSNWGY5".
     */
    "inventory_reservation_line_ids": Array<string>;
    /**
     * Why the reservation needs action. Value enum: "inventory_shortage", "hold_expired",
     * "payment_pending", "other".
     */
    "reason": "inventory_shortage" | "hold_expired" | "payment_pending" | "other" | (string & {});
};
export type InventoryActionRequiredPreviousAttributes = {
    /**
     * IDs of the reservation lines that need action. anyOf[1] (Value): Array of string. IDs of the
     * reservation lines that need action. anyOf[1][] (Value): string. Example:
     * "invrln_01KEZF7C002JCDA729XDSNWGY5". anyOf[2] (Value): null.
     */
    "inventory_reservation_line_ids"?: ((Array<string>) | (null));
    /**
     * Why the reservation needs action. Value enum: "inventory_shortage", "hold_expired",
     * "payment_pending", "other". anyOf[1] (Value): string. Why the reservation needs action.
     * Value enum: "inventory_shortage", "hold_expired", "payment_pending", "other". anyOf[2]
     * (Value): null.
     */
    "reason"?: (("inventory_shortage" | "hold_expired" | "payment_pending" | "other" | (string & {})) | (null));
};
/** A recorded stock change with its reason and the quantity changes Flint computed. */
export type InventoryAdjustment = {
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "created_at": string;
    /**
     * Your identifier for the actor who recorded the event. Don't put secrets in this field.
     * maxLength: 255. Example: "warehouse-1842".
     */
    "external_actor_id"?: string;
    /**
     * The Idempotency-Key of the request that created this resource. `null` when that request sent
     * no key, Flint created the resource, the reader isn't the caller that created it (another app
     * install, a buyer, or the merchant reading an app's or buyer's record), or the caller that
     * created an older record is unknown. Filter its list with `idempotency_key` to find it.
     * Recorded payloads, including replayed responses and webhook events, can return `null`. To
     * find a key that a replay returns as `null`, read the resource.
     */
    "idempotency_key": string | null;
    /**
     * Unique identifier for this inventory adjustment, prefixed `invadj_`. Example:
     * "invadj_01KEZF7C00HFCAS32T4NVHX75M".
     */
    "inventory_adjustment_id": string;
    /**
     * Stock changes, one for each inventory item and Location, from 1 to 100 lines. [] (Value):
     * {@link InventoryAdjustmentLine}. One line of an inventory adjustment, with the item,
     * Location, movement written, and the change in on-hand and each non-sellable quantity.
     */
    "lines": Array<InventoryAdjustmentLine>;
    /** Free-text note explaining the change. Required when `reason` is `correction`. */
    "note"?: string;
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". */
    "occurred_at": string;
    /**
     * Why the stock changed. It decides which fields each line takes. Value enum: "received",
     * "returned", "sold", "theft", "loss", "condition_changed", "counted", "correction".
     */
    "reason": "received"
        | "returned"
        | "sold"
        | "theft"
        | "loss"
        | "condition_changed"
        | "counted"
        | "correction"
        | (string & {});
    /**
     * System the change came from, such as a point-of-sale or warehouse system. `null` when the
     * request named no source system. anyOf[1] (Value): {@link InventorySourceSystem}. The system
     * an inventory event came from, such as manual entry, a point of sale, a warehouse system, or
     * Flint, with your source identifier when it applies. anyOf[2] (Value): null.
     */
    "source_system": ((InventorySourceSystem) | (null));
};
/**
 * One line of an inventory condition change: moves a `quantity` of an item at a Location from one
 * condition to another.
 */
export type InventoryAdjustmentConditionChangeLineRequest = ({
    /**
     * Condition the units leave. Defaults to `sellable`. Default: "sellable". Value enum:
     * "sellable", "quality_control", "damaged", "quarantined".
     */
    "from_condition"?: "sellable" | "quality_control" | "damaged" | "quarantined" | (string & {});
    /**
     * ID of the inventory item the stock is for. minLength: 1. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id": string;
    /**
     * ID of the Location that holds the stock. minLength: 1. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id": string;
    /**
     * Units this line records. Must be at least 1. Whole-number quantity; fractional quantities
     * are not supported. Format: int64. minimum: 1.
     */
    "quantity": number;
    /**
     * Condition the units move to. Must differ from `from_condition`. Value enum: "sellable",
     * "quality_control", "damaged", "quarantined".
     */
    "to_condition": "sellable" | "quality_control" | "damaged" | "quarantined" | (string & {});
});
/**
 * One line of an inventory condition change: moves a `quantity` of an item at a Location from one
 * condition to another.
 */
export type InventoryAdjustmentConditionChangeLineRequestInput = ({
    /**
     * Condition the units leave. Defaults to `sellable`. Default: "sellable". Value enum:
     * "sellable", "quality_control", "damaged", "quarantined".
     */
    "from_condition"?: "sellable" | "quality_control" | "damaged" | "quarantined";
    /**
     * ID of the inventory item the stock is for. minLength: 1. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id": string;
    /**
     * ID of the Location that holds the stock. minLength: 1. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id": string;
    /**
     * Units this line records. Must be at least 1. Whole-number quantity; fractional quantities
     * are not supported. Format: int64. minimum: 1.
     */
    "quantity": number;
    /**
     * Condition the units move to. Must differ from `from_condition`. Value enum: "sellable",
     * "quality_control", "damaged", "quarantined".
     */
    "to_condition": "sellable" | "quality_control" | "damaged" | "quarantined";
})
    & ((unknown) & (unknown) & (unknown) & (unknown));
/**
 * One line of an inventory adjustment, with the item, Location, movement written, and the change
 * in on-hand and each non-sellable quantity.
 */
export type InventoryAdjustmentLine = {
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "damaged_quantity_delta": number;
    /** ID of the inventory item the stock is for. Example: "invi_01KEZF7C00A6YEM25MTHW2MPZY". */
    "inventory_item_id": string;
    /**
     * Movement this line wrote. `null` when the line changed nothing. Example:
     * "invm_01KEZF7C00DYPFT9PS0NZY805Z".
     */
    "inventory_movement_id": string | null;
    /** ID of the Location that holds the stock. Example: "loc_01KEZF7C00CMHRRYA3MV996JB2". */
    "location_id": string;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "on_hand_quantity_delta": number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quality_control_quantity_delta": number;
    /** Whole-number quantity; fractional quantities are not supported. Format: int64. */
    "quarantined_quantity_delta": number;
};
/** A page of `InventoryAdjustment` objects. */
export type InventoryAdjustmentListResponse = {
    /**
     * Resource, collection, or operation result returned by this request. [] (Value): {@link
     * InventoryAdjustment}. A recorded stock change with its reason and the quantity changes Flint
     * computed.
     */
    "data": Array<InventoryAdjustment>;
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
 * One line of an inventory quantity adjustment: a `quantity` of an item at a Location, in the
 * given `condition`.
 */
export type InventoryAdjustmentQuantityLineRequest = {
    /**
     * Condition of the units. Defaults to `sellable`. Default: "sellable". Value enum: "sellable",
     * "quality_control", "damaged", "quarantined".
     */
    "condition"?: "sellable" | "quality_control" | "damaged" | "quarantined" | (string & {});
    /**
     * ID of the inventory item the stock is for. minLength: 1. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id": string;
    /**
     * ID of the Location that holds the stock. minLength: 1. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id": string;
    /**
     * Units this line records. Must be at least 1. Whole-number quantity; fractional quantities
     * are not supported. Format: int64. minimum: 1.
     */
    "quantity": number;
};
/**
 * One line of an inventory quantity adjustment: a `quantity` of an item at a Location, in the
 * given `condition`.
 */
export type InventoryAdjustmentQuantityLineRequestInput = {
    /**
     * Condition of the units. Defaults to `sellable`. Default: "sellable". Value enum: "sellable",
     * "quality_control", "damaged", "quarantined".
     */
    "condition"?: "sellable" | "quality_control" | "damaged" | "quarantined";
    /**
     * ID of the inventory item the stock is for. minLength: 1. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id": string;
    /**
     * ID of the Location that holds the stock. minLength: 1. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id": string;
    /**
     * Units this line records. Must be at least 1. Whole-number quantity; fractional quantities
     * are not supported. Format: int64. minimum: 1.
     */
    "quantity": number;
};
/** A response containing `InventoryAdjustment` data. */
export type InventoryAdjustmentResponse = {
    /**
     * Resource, collection, or operation result returned by this request. A recorded stock change
     * with its reason and the quantity changes Flint computed.
     */
    "data": InventoryAdjustment;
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
 * Inventory adjustment and the levels it changed. inventory_adjustment is the primary resource and
 * expected_version target.
 */
export type InventoryAdjustmentResult = {
    /**
     * The recorded adjustment. A recorded stock change with its reason and the quantity changes
     * Flint computed.
     */
    "inventory_adjustment": InventoryAdjustment;
    /**
     * Post-commit state of every level this command touched, one entry per level. A replay returns
     * the levels the original command produced. Empty when no levels changed. [] (Value): {@link
     * InventoryLevel}. The quantity state of one inventory item at one Location.
     */
    "inventory_levels": Array<InventoryLevel>;
};
/** A response containing `InventoryAdjustmentResult` data. */
export type InventoryAdjustmentResultResponse = {
    /**
     * Resource, collection, or operation result returned by this request. Inventory adjustment and
     * the levels it changed. inventory_adjustment is the primary resource and expected_version
     * target.
     */
    "data": InventoryAdjustmentResult;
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
 * One line of an inventory adjustment that sets absolute quantities for an item at a Location.
 * Omitted quantities stay unchanged.
 */
export type InventoryAdjustmentSetLineRequest = ({
    /**
     * Absolute damaged quantity to record. Omit to leave it unchanged. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "damaged_quantity"?: number;
    /**
     * Refuse the line unless the level's `physical_version` still equals this value. A level that
     * doesn't exist yet has physical version 0. Holds and commitments do not change it. Format:
     * int64. minimum: 0.
     */
    "expected_physical_version"?: number;
    /**
     * ID of the inventory item the stock is for. minLength: 1. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id": string;
    /**
     * ID of the Location that holds the stock. minLength: 1. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id": string;
    /**
     * Absolute on-hand quantity to record. Omit to leave it unchanged. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "on_hand_quantity"?: number;
    /**
     * Absolute quality-control quantity to record. Omit to leave it unchanged. Whole-number
     * quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "quality_control_quantity"?: number;
    /**
     * Absolute quarantined quantity to record. Omit to leave it unchanged. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "quarantined_quantity"?: number;
    /**
     * Monotonic sequence of this observation in the source system. Flint refuses a value that is
     * not greater than the last accepted one for the same source, item, and Location. Format:
     * int64. minimum: 1.
     */
    "source_observation_sequence"?: number;
})
    & (({
    /**
     * Absolute on-hand quantity to record. Omit to leave it unchanged. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "on_hand_quantity": number;
})
    | ({
    /**
     * Absolute quality-control quantity to record. Omit to leave it unchanged. Whole-number
     * quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "quality_control_quantity": number;
})
    | ({
    /**
     * Absolute damaged quantity to record. Omit to leave it unchanged. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "damaged_quantity": number;
})
    | ({
    /**
     * Absolute quarantined quantity to record. Omit to leave it unchanged. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "quarantined_quantity": number;
})
    | (Record<string, unknown>));
/**
 * One line of an inventory adjustment that sets absolute quantities for an item at a Location.
 * Omitted quantities stay unchanged.
 */
export type InventoryAdjustmentSetLineRequestInput = ({
    /**
     * Absolute damaged quantity to record. Omit to leave it unchanged. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "damaged_quantity"?: number;
    /**
     * Refuse the line unless the level's `physical_version` still equals this value. A level that
     * doesn't exist yet has physical version 0. Holds and commitments do not change it. Format:
     * int64. minimum: 0.
     */
    "expected_physical_version"?: number;
    /**
     * ID of the inventory item the stock is for. minLength: 1. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id": string;
    /**
     * ID of the Location that holds the stock. minLength: 1. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id": string;
    /**
     * Absolute on-hand quantity to record. Omit to leave it unchanged. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "on_hand_quantity"?: number;
    /**
     * Absolute quality-control quantity to record. Omit to leave it unchanged. Whole-number
     * quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "quality_control_quantity"?: number;
    /**
     * Absolute quarantined quantity to record. Omit to leave it unchanged. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "quarantined_quantity"?: number;
    /**
     * Monotonic sequence of this observation in the source system. Flint refuses a value that is
     * not greater than the last accepted one for the same source, item, and Location. Format:
     * int64. minimum: 1.
     */
    "source_observation_sequence"?: number;
})
    & (({
    /**
     * Absolute on-hand quantity to record. Omit to leave it unchanged. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "on_hand_quantity": number;
})
    | ({
    /**
     * Absolute quality-control quantity to record. Omit to leave it unchanged. Whole-number
     * quantity; fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "quality_control_quantity": number;
})
    | ({
    /**
     * Absolute damaged quantity to record. Omit to leave it unchanged. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "damaged_quantity": number;
})
    | ({
    /**
     * Absolute quarantined quantity to record. Omit to leave it unchanged. Whole-number quantity;
     * fractional quantities are not supported. Format: int64. minimum: 0.
     */
    "quarantined_quantity": number;
}));
export type InventoryAdjustmentsCreateParams = (CreateInventoryAdjustmentRequestInput)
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
export type InventoryAdjustmentsGetParams = DisputesAcceptParams;
export type InventoryAdjustmentsListParams = {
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
     * Filter by inventory item. pattern: ^invi_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "invi_01KEZF7C00A6YEM25MTHW2MPZY".
     */
    "inventory_item_id"?: InputValue<string>;
    /**
     * Filter by Location. pattern: ^loc_[0-9A-HJKMNP-TV-Z]{26}$. Example:
     * "loc_01KEZF7C00CMHRRYA3MV996JB2".
     */
    "location_id"?: InputValue<string>;
    /**
     * Filter by adjustment reason. Values are trimmed and deduplicated in first-seen order; empty
     * or unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "received", "returned", "sold", "theft", "loss", "condition_changed",
     * "counted", "correction". Value enum: "received", "returned", "sold", "theft", "loss",
     * "condition_changed", "counted", "correction". anyOf[1] (Value): Array of string. minItems:
     * 1. [] enum: "received", "returned", "sold", "theft", "loss", "condition_changed", "counted",
     * "correction". anyOf[1][] (Value): string. Value enum: "received", "returned", "sold",
     * "theft", "loss", "condition_changed", "counted", "correction". anyOf[2] (Value): string.
     * Value enum: "received", "returned", "sold", "theft", "loss", "condition_changed", "counted",
     * "correction".
     */
    "reason"?: InputValue<("received" | "returned" | "sold" | "theft" | "loss" | "condition_changed" | "counted" | "correction")
        | readonly ("received" | "returned" | "sold" | "theft" | "loss" | "condition_changed" | "counted" | "correction")[]>;
    /**
     * Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is
     * exact and case-sensitive. Returns only resources created in your caller namespace, plus
     * resources created before caller scoping under the original key. Returns current authorized
     * resources, not the recorded response. A pending resource does not prove that the operation
     * succeeded, and an empty list does not prove that it had no effect. A match can show
     * `idempotency_key: null` when that request sent no key, Flint created the resource, the
     * reader isn't the caller that created it (another app install, a buyer, or the merchant
     * reading an app's or buyer's record), or the caller that created an older record is unknown.
     * minLength: 1. maxLength: 255. pattern: ^[^\x00\r\n]*[^\x00\t\n\v\f\r ][^\x00\r\n]*$.
     */
    "idempotency_key"?: InputValue<string>;
    /**
     * Filter by source-system type. Values are trimmed and deduplicated in first-seen order; empty
     * or unknown entries are rejected. Values within this filter are ORed; separate filters are
     * ANDed. [] enum: "manual", "pos", "wms", "erp", "flint", "other". Value enum: "manual",
     * "pos", "wms", "erp", "flint", "other". anyOf[1] (Value): Array of string. minItems: 1. []
     * enum: "manual", "pos", "wms", "erp", "flint", "other". anyOf[1][] (Value): string. Value
     * enum: "manual", "pos", "wms", "erp", "flint", "other". anyOf[2] (Value): string. Value enum:
     * "manual", "pos", "wms", "erp", "flint", "other".
     */
    "source_system_type"?: InputValue<("manual" | "pos" | "wms" | "erp" | "flint" | "other")
        | readonly ("manual" | "pos" | "wms" | "erp" | "flint" | "other")[]>;
    /** Filter by external source ID. Example: "warehouse-1842". */
    "external_source_id"?: InputValue<string>;
    /** Filter by external actor ID. Example: "warehouse-1842". */
    "external_actor_id"?: InputValue<string>;
    /** Inclusive lower bound on occurred_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "occurred_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on occurred_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "occurred_before"?: InputValue<string | globalThis.Date>;
    /** Inclusive lower bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_after"?: InputValue<string | globalThis.Date>;
    /** Exclusive upper bound on created_at. Format: date-time. Example: "2026-03-17T14:30:00Z". */
    "created_before"?: InputValue<string | globalThis.Date>;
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
 * Routing rules for an inventory allocation policy: ranked groups of Locations, whether demand can
 * be split, and how many Locations one assignment may use.
 */
export type InventoryAllocationConfigurationValue = {
    /**
     * Locations ranked into priority groups. Routing prefers the lowest group priority, then the
     * lowest location ID. minItems: 1. maxItems: 25. [] (Value): {@link
     * InventoryAllocationPolicyLocation}. A Location in an inventory allocation policy and the
     * priority group it belongs to.
     */
    "location_groups": Array<InventoryAllocationPolicyLocation>;
    /**
     * Upper bound on how many Locations one assignment may use. Defaults to 1 for single_location
     * and 10 for split_when_required. single_location requires 1 when sent. Format: int32.
     * minimum: 1. maximum: 10.
     */
    "maximum_locations_per_assignment"?: number;
    /**
     * single_location fails rather than splitting demand across Locations; split_when_required
     * allows a split when no single Location can serve the whole request. Value enum:
     * "single_location", "split_when_required".
     */
    "splitting_behavior": "single_location" | "split_when_required" | (string & {});
    /**
     * Tie-break inside a priority group. Ascending location ID keeps assignments reproducible.
     * Default: "location_id_ascending". Value enum: "location_id_ascending".
     */
    "within_group_order"?: "location_id_ascending" | (string & {});
};
export type InventoryAllocationPoliciesCreateParams = (InputValue<CreateInventoryAllocationPolicyRequestInput>)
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
export type InventoryAllocationPoliciesDeleteParams = {
    /** Current resource version used as a concurrency fence. Format: uint64. minimum: 1. */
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
export type InventoryAllocationPoliciesGetParams = DisputesAcceptParams;
