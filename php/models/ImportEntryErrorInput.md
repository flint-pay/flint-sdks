[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportEntryErrorInput

The error for a failed import entry or a record kept during removal.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Required | string | The code for a failed import entry or a record kept during removal. Values: [56 declared values](#importentryerrorinput-code-values). |
| `details` | Required | Array of ([ErrorDetailInput](../models/ErrorDetailInput.md#errordetailinput) or [ImportEntryRejectionDetailInput](../models/ImportEntryRejectionDetailInput.md#importentryrejectiondetailinput)) | Structured details about the failure. |
| `message` | Required | string | A human-readable explanation of the failure. |
| `param` | Optional | string | The field that caused the error, relative to the entry. |

#### ImportEntryErrorInput code values

- `"ACTION_NOT_ALLOWED"`
- `"ALREADY_EXISTS"`
- `"API_VERSION_RETIRED"`
- `"AUTHENTICATION_REQUIRED"`
- `"CONCURRENT_MODIFICATION"`
- `"CUSTOMER_DELETION_BLOCKED"`
- `"CUSTOMER_EMAIL_REQUIRED"`
- `"DELIVERY_REQUOTE_REQUIRED"`
- `"ENTRY_REJECTED"`
- `"EXTERNAL_SERVICE_ERROR"`
- `"FORBIDDEN"`
- `"GIFT_CARD_CHALLENGE_REQUIRED"`
- `"IDEMPOTENCY_KEY_IN_PROGRESS"`
- `"IDEMPOTENCY_KEY_REUSED"`
- `"IDEMPOTENCY_OUTCOME_UNCONFIRMED"`
- `"IDEMPOTENCY_RECOVERY_REQUIRED"`
- `"IDENTITY_VERIFICATION_REQUIRED"`
- `"INSUFFICIENT_SCOPE"`
- `"INTERNAL_ERROR"`
- `"INVALID_CREDENTIAL"`
- `"INVALID_REQUEST"`
- `"INVENTORY_INSUFFICIENT"`
- `"LIMIT_EXCEEDED"`
- `"LIMIT_REACHED"`
- `"MERCHANT_NOT_READY"`
- `"METHOD_NOT_ALLOWED"`
- `"OPERATION_IN_PROGRESS"`
- `"PAYMENT_ATTEMPT_ACTIVE"`
- `"PAYMENT_OPTION_UNAVAILABLE"`
- `"PAYMENT_PROCESSING_UNAVAILABLE"`
- `"PAYMENT_PROCESSOR_REJECTED"`
- `"PAYMENT_REVIEW_OPEN"`
- `"PRODUCT_IN_ACTIVE_PLAN"`
- `"PRODUCT_IN_ACTIVE_SUBSCRIPTION"`
- `"PRODUCT_IN_OPEN_CHECKOUT_SESSION"`
- `"PRODUCT_IN_OPEN_INVOICE_PAYMENT_ATTEMPT"`
- `"PRODUCT_IN_OPEN_ORDER"`
- `"PRODUCT_IN_USE"`
- `"PROMOTION_DECLINED"`
- `"RATE_LIMIT_EXCEEDED"`
- `"REQUEST_BODY_TOO_LARGE"`
- `"REQUEST_CANCELED"`
- `"REQUEST_TIMEOUT"`
- `"RESOURCE_IN_USE"`
- `"RESOURCE_NOT_FOUND"`
- `"ROUTE_NOT_FOUND"`
- `"SERVICE_UNAVAILABLE"`
- `"UNSUPPORTED_CONTENT_TYPE"`
- `"VARIANT_IN_ACTIVE_BUNDLE"`
- `"VARIANT_IN_ACTIVE_PAYMENT_LINK"`
- `"VARIANT_IN_ACTIVE_SUBSCRIPTION"`
- `"VARIANT_IN_ACTIVE_SUBSCRIPTION_PLAN"`
- `"VARIANT_IN_OPEN_CHECKOUT_SESSION"`
- `"VARIANT_IN_OPEN_INVOICE_PAYMENT_ATTEMPT"`
- `"VARIANT_IN_OPEN_ORDER"`
- `"VERSION_CONFLICT"`

