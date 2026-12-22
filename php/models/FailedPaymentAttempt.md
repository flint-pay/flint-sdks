[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## FailedPaymentAttempt

Merchant-only evidence from one failed payment attempt. Fields absent from the original attempt are omitted.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `buyer_email` | Optional | string | Email used for risk evaluation at admission. |
| `buyer_ip_address` | Optional | string | Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address. |
| `card` | Optional | [PaymentSourceCardSummary](../models/PaymentSourceCardSummary.md#paymentsourcecardsummary) | The card recorded before authorization: brand, last four digits and issuing country, when available. funding is always null. Absent when nothing about the card was recorded. Display details for a card payment source: brand, last four digits, issuing country, funding type, and payment method ID. `card`: [field definitions](../models/PaymentIntentResponse.md#paymentintentresponsedatafailed_attemptscard). |
| `card_fingerprint` | Optional | string | Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint. |
| `created_at` | Required | string | UTC time the attempt was created. Format: `date-time`. |
| `failure_code` | Required | string | Why this attempt failed, from the same vocabulary as last_payment_error.code. Unrecognized provider reasons are payment_failed. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer. Values: [30 declared values](ErrorDetailInput.md#errordetailinput-failure_code-values). |
| `payment_attempt_id` | Required | string | Identity of the failed attempt. |

### FailedPaymentAttempt.card

Field definitions: [PaymentIntentResponse.data.failed_attempts[].card](../models/PaymentIntentResponse.md#paymentintentresponsedatafailed_attemptscard).

