[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## FailedPaymentAttemptPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `buyer_email` | Optional | string or null | Email used for risk evaluation at admission. `buyer_email`: [declared alternatives](../models/FailedPaymentAttemptPreviousAttributes.md#failedpaymentattemptpreviousattributesbuyer_email). |
| `buyer_ip_address` | Optional | string or null | Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address. `buyer_ip_address`: [declared alternatives](../models/FailedPaymentAttemptPreviousAttributes.md#failedpaymentattemptpreviousattributesbuyer_ip_address). |
| `card` | Optional | [PaymentSourceCardSummaryPreviousAttributes](../models/PaymentSourceCardSummaryPreviousAttributes.md#paymentsourcecardsummarypreviousattributes) or null | Display details for a card payment source: brand, last four digits, issuing country, funding type, and payment method ID. `card`: [declared alternatives](../models/FailedPaymentAttemptPreviousAttributes.md#failedpaymentattemptpreviousattributescard). |
| `card_brand` | Optional | string or null | Card brand recorded before authorization, when available. `card_brand`: [declared alternatives](../models/FailedPaymentAttemptPreviousAttributes.md#failedpaymentattemptpreviousattributescard_brand). |
| `card_country` | Optional | string or null | Card issuing country, when provided by the processor. Not the buyer IP's country. `card_country`: [declared alternatives](../models/FailedPaymentAttemptPreviousAttributes.md#failedpaymentattemptpreviousattributescard_country). |
| `card_fingerprint` | Optional | string or null | Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint. `card_fingerprint`: [declared alternatives](../models/FailedPaymentAttemptPreviousAttributes.md#failedpaymentattemptpreviousattributescard_fingerprint). |
| `card_last4` | Optional | string or null | Last four card digits recorded before authorization. Not a unique card identity. `card_last4`: [declared alternatives](../models/FailedPaymentAttemptPreviousAttributes.md#failedpaymentattemptpreviousattributescard_last4). |
| `created_at` | Optional | string or null | UTC time the attempt was created. `created_at`: [declared alternatives](../models/FailedPaymentAttemptPreviousAttributes.md#failedpaymentattemptpreviousattributescreated_at). |
| `decline_code` | Optional | string or null | Stable decline code recorded for this attempt, from the same vocabulary as last_payment_error.code. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer. `decline_code`: [declared alternatives](../models/FailedPaymentAttemptPreviousAttributes.md#failedpaymentattemptpreviousattributesdecline_code). |
| `failure_code` | Optional | string or null | Decline reason for a failed payment, from the same vocabulary as the payment's last_payment_error.code. Unrecognized provider reasons are payment_failed. Values: [30 declared values](ErrorDetailInput.md#errordetailinput-failure_code-values). `failure_code`: [declared alternatives](../models/FailedPaymentAttemptPreviousAttributes.md#failedpaymentattemptpreviousattributesfailure_code). |
| `payment_attempt_id` | Optional | string or null | Identity of the failed attempt. `payment_attempt_id`: [declared alternatives](../models/FailedPaymentAttemptPreviousAttributes.md#failedpaymentattemptpreviousattributespayment_attempt_id). |
| `shop_id` | Optional | string or null | Shop that created the order, when present. `shop_id`: [declared alternatives](../models/FailedPaymentAttemptPreviousAttributes.md#failedpaymentattemptpreviousattributesshop_id). |

### FailedPaymentAttemptPreviousAttributes.buyer_email

### FailedPaymentAttemptPreviousAttributes.buyer_email variant 1

anyOf variant 1: Email used for risk evaluation at admission..

- Value shape: string. Email used for risk evaluation at admission. 

### FailedPaymentAttemptPreviousAttributes.buyer_email variant 2

anyOf variant 2.

- Value shape: null. Email used for risk evaluation at admission. 

### FailedPaymentAttemptPreviousAttributes.buyer_ip_address

### FailedPaymentAttemptPreviousAttributes.buyer_ip_address variant 1

anyOf variant 1: Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address..

- Value shape: string. Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address. 

### FailedPaymentAttemptPreviousAttributes.buyer_ip_address variant 2

anyOf variant 2.

- Value shape: null. Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address. 

### FailedPaymentAttemptPreviousAttributes.card

Display details for a card payment source: brand, last four digits, issuing country, funding type, and payment method ID.

Field definitions: [shared fields](PaymentSourceSummaryPreviousAttributes.md#paymentsourcesummarypreviousattributescard).

### FailedPaymentAttemptPreviousAttributes.card variant 1

anyOf PaymentSourceCardSummaryPreviousAttributes.

- Optional: `brand`, `card_present`, `country`, `funding`, `last4`, `payment_method_id`.

### FailedPaymentAttemptPreviousAttributes.card variant 2

anyOf variant 2.

- Undeclared: `brand`, `card_present`, `country`, `funding`, `last4`, `payment_method_id`.
- Value shape: null. Display details for a card payment source: brand, last four digits, issuing country, funding type, and payment method ID. 

### FailedPaymentAttemptPreviousAttributes.card variant 1.brand

Declared alternatives: [PaymentSourceCardSummaryPreviousAttributes.brand](../models/PaymentSourceCardSummaryPreviousAttributes.md#paymentsourcecardsummarypreviousattributesbrand).

### FailedPaymentAttemptPreviousAttributes.card variant 1.card_present

Declared alternatives: [PaymentSourceCardSummaryPreviousAttributes.card_present](../models/PaymentSourceCardSummaryPreviousAttributes.md#paymentsourcecardsummarypreviousattributescard_present).

### FailedPaymentAttemptPreviousAttributes.card variant 1.country

Declared alternatives: [PaymentSourceSummaryPreviousAttributes.card variant 1.country](../models/PaymentSourceSummaryPreviousAttributes.md#paymentsourcesummarypreviousattributescard-variant-1country).

### FailedPaymentAttemptPreviousAttributes.card variant 1.funding

Declared alternatives: [PaymentSourceCardSummaryPreviousAttributes.funding](../models/PaymentSourceCardSummaryPreviousAttributes.md#paymentsourcecardsummarypreviousattributesfunding).

### FailedPaymentAttemptPreviousAttributes.card variant 1.last4

Declared alternatives: [PaymentSourceCardSummaryPreviousAttributes.last4](../models/PaymentSourceCardSummaryPreviousAttributes.md#paymentsourcecardsummarypreviousattributeslast4).

### FailedPaymentAttemptPreviousAttributes.card variant 1.payment_method_id

Declared alternatives: [PaymentSourceSummaryPreviousAttributes.card variant 1.payment_method_id](../models/PaymentSourceSummaryPreviousAttributes.md#paymentsourcesummarypreviousattributescard-variant-1payment_method_id).

### FailedPaymentAttemptPreviousAttributes.card_brand

### FailedPaymentAttemptPreviousAttributes.card_brand variant 1

anyOf variant 1: Card brand recorded before authorization, when available..

- Value shape: string. Card brand recorded before authorization, when available. 

### FailedPaymentAttemptPreviousAttributes.card_brand variant 2

anyOf variant 2.

- Value shape: null. Card brand recorded before authorization, when available. 

### FailedPaymentAttemptPreviousAttributes.card_country

### FailedPaymentAttemptPreviousAttributes.card_country variant 1

anyOf variant 1: Card issuing country, when provided by the processor. Not the buyer IP's country..

- Value shape: string. Card issuing country, when provided by the processor. Not the buyer IP's country. 

### FailedPaymentAttemptPreviousAttributes.card_country variant 2

anyOf variant 2.

- Value shape: null. Card issuing country, when provided by the processor. Not the buyer IP's country. 

### FailedPaymentAttemptPreviousAttributes.card_fingerprint

### FailedPaymentAttemptPreviousAttributes.card_fingerprint variant 1

anyOf variant 1: Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint..

- Value shape: string. Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint. 

### FailedPaymentAttemptPreviousAttributes.card_fingerprint variant 2

anyOf variant 2.

- Value shape: null. Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint. 

### FailedPaymentAttemptPreviousAttributes.card_last4

### FailedPaymentAttemptPreviousAttributes.card_last4 variant 1

anyOf variant 1: Last four card digits recorded before authorization. Not a unique card identity..

- Value shape: string. Last four card digits recorded before authorization. Not a unique card identity. 

### FailedPaymentAttemptPreviousAttributes.card_last4 variant 2

anyOf variant 2.

- Value shape: null. Last four card digits recorded before authorization. Not a unique card identity. 

### FailedPaymentAttemptPreviousAttributes.created_at

### FailedPaymentAttemptPreviousAttributes.created_at variant 1

anyOf variant 1: UTC time the attempt was created..

- Value shape: string. UTC time the attempt was created. UTC time the attempt was created. Format: `date-time`. 

### FailedPaymentAttemptPreviousAttributes.created_at variant 2

anyOf variant 2.

- Value shape: null. UTC time the attempt was created. 

### FailedPaymentAttemptPreviousAttributes.decline_code

### FailedPaymentAttemptPreviousAttributes.decline_code variant 1

anyOf variant 1: Stable decline code recorded for this attempt, from the same vocabulary as last_payment_error.code. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer..

- Value shape: string. Stable decline code recorded for this attempt, from the same vocabulary as last_payment_error.code. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer. 

### FailedPaymentAttemptPreviousAttributes.decline_code variant 2

anyOf variant 2.

- Value shape: null. Stable decline code recorded for this attempt, from the same vocabulary as last_payment_error.code. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer. 

### FailedPaymentAttemptPreviousAttributes.failure_code

### FailedPaymentAttemptPreviousAttributes.failure_code variant 1

anyOf variant 1: Decline reason for a failed payment, from the same vocabulary as the payment's last_payment_error.code. Unrecognized provider reasons are payment_failed..

- Value shape: string. Decline reason for a failed payment, from the same vocabulary as the payment's last_payment_error.code. Unrecognized provider reasons are payment_failed. Values: `"card_declined"`, `"card_declined_do_not_retry"`, `"card_details_outdated"`, `"insufficient_funds"`, `"bank_account_closed"`, `"bank_account_not_found"`, `"bank_debit_not_authorized"`, `"bank_account_restricted"`, `"bank_debit_limit_exceeded"`, `"authentication_required"`, `"payment_blocked"`, `"expired_card"`, `"incorrect_cvc"`, `"lost_card"`, `"stolen_card"`, `"do_not_honor"`, `"fraudulent"`, `"processing_error"`, `"payment_method_unavailable"`, `"payment_method_declined"`, `"payment_not_completed"`, `"payment_action_expired"`, `"payment_method_temporarily_unavailable"`, `"incorrect_pin"`, `"pin_try_exceeded"`, `"pin_required"`, `"confirmation_token_account_mismatch"`, `"confirmation_token_options_mismatch"`, `"merchant_not_accepting_payments"`, `"payment_failed"`.

### FailedPaymentAttemptPreviousAttributes.failure_code variant 2

anyOf variant 2.

- Value shape: null. Decline reason for a failed payment, from the same vocabulary as the payment's last_payment_error.code. Unrecognized provider reasons are payment_failed. 

### FailedPaymentAttemptPreviousAttributes.payment_attempt_id

### FailedPaymentAttemptPreviousAttributes.payment_attempt_id variant 1

anyOf variant 1: Identity of the failed attempt..

- Value shape: string. Identity of the failed attempt. 

### FailedPaymentAttemptPreviousAttributes.payment_attempt_id variant 2

anyOf variant 2.

- Value shape: null. Identity of the failed attempt. 

### FailedPaymentAttemptPreviousAttributes.shop_id

### FailedPaymentAttemptPreviousAttributes.shop_id variant 1

anyOf variant 1: Shop that created the order, when present..

- Value shape: string. Shop that created the order, when present. 

### FailedPaymentAttemptPreviousAttributes.shop_id variant 2

anyOf variant 2.

- Value shape: null. Shop that created the order, when present. 

