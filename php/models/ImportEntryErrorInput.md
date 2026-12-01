[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportEntryErrorInput

The public error for one failed import entry.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Required | string | The code for a failed import entry, including rows rejected by the caller before importing. Values: [42 declared values](#importentryerrorinput-code-values). |
| `details` | Required | Array of ([ErrorDetailInput](../models/ErrorDetailInput.md#errordetailinput) or [ImportEntryRejectionDetailInput](../models/ImportEntryRejectionDetailInput.md#importentryrejectiondetailinput)) | Structured details about the failure. |
| `message` | Required | string | A human-readable explanation of the failure. |
| `param` | Optional | string | The field that caused the error, relative to the entry. |

#### ImportEntryErrorInput code values

- `"ACTION_NOT_ALLOWED"`
- `"ALREADY_EXISTS"`
- `"API_VERSION_RETIRED"`
- `"AUTHENTICATION_REQUIRED"`
- `"CONCURRENT_MODIFICATION"`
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
- `"VERSION_CONFLICT"`

