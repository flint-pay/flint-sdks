[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentErrorSummaryPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Optional | string or null | Flint-normalized payment failure code. Unknown provider values are returned as payment_failed. Values: [30 declared values](ErrorDetailInput.md#errordetailinput-failure_code-values). `code`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error-variant-1code). |
| `failed_at` | Optional | string or null | Time the payment attempt concluded in failure. `failed_at`: [declared alternatives](../models/PaymentErrorSummaryPreviousAttributes.md#paymenterrorsummarypreviousattributesfailed_at). |
| `message` | Optional | string or null | Flint-authored merchant-facing payment failure message. This is stable explanatory text, not raw provider copy. `message`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error-variant-1message). |
| `remediation` | Optional | [ErrorRemediationPreviousAttributes](../models/ErrorRemediationPreviousAttributes.md#errorremediationpreviousattributes) or null | Guidance for resolving the payment failure before trying to collect again. |

### PaymentErrorSummaryPreviousAttributes.code

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.code](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error-variant-1code).

### PaymentErrorSummaryPreviousAttributes.failed_at

### PaymentErrorSummaryPreviousAttributes.failed_at variant 1

anyOf variant 1: Time the payment attempt concluded in failure..

- Value shape: string. Time the payment attempt concluded in failure. Time the payment attempt concluded in failure. Format: `date-time`. 

### PaymentErrorSummaryPreviousAttributes.failed_at variant 2

anyOf variant 2.

- Value shape: null. Time the payment attempt concluded in failure. 

### PaymentErrorSummaryPreviousAttributes.message

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error variant 1.message](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error-variant-1message).

