[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## FailedPaymentAttempt

Merchant-only evidence from one failed payment attempt. Fields absent from the original attempt are omitted.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `buyer_email` | Optional | string | Email used for risk evaluation at admission. |
| `buyer_ip_address` | Optional | string | Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address. |
| `card` | Optional | [PaymentSourceCardSummary](../models/PaymentSourceCardSummary.md#paymentsourcecardsummary) | Display details for a card payment source: brand, last four digits, issuing country, funding type, and payment method ID. `card`: [field definitions](../models/PaymentIntentResponse.md#paymentintentresponsedatafailed_attemptscard). |
| `card_brand` | Optional | string | Card brand recorded before authorization, when available. |
| `card_country` | Optional | string | Card issuing country, when provided by the processor. Not the buyer IP's country. |
| `card_fingerprint` | Optional | string | Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint. |
| `card_last4` | Optional | string | Last four card digits recorded before authorization. Not a unique card identity. |
| `created_at` | Required | string | UTC time the attempt was created. Format: `date-time`. |
| `decline_code` | Optional | string | Stable decline code recorded for this attempt, from the same vocabulary as last_payment_error.code. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer. |
| `failure_code` | Optional | string | Decline reason for a failed payment, from the same vocabulary as the payment's last_payment_error.code. Unrecognized provider reasons are payment_failed. Values: [30 declared values](ErrorDetailInput.md#errordetailinput-failure_code-values). |
| `payment_attempt_id` | Required | string | Identity of the failed attempt. |
| `shop_id` | Optional | string | Shop that created the order, when present. |

### FailedPaymentAttempt.card

Field definitions: [PaymentIntentResponse.data.failed_attempts[].card](../models/PaymentIntentResponse.md#paymentintentresponsedatafailed_attemptscard).

