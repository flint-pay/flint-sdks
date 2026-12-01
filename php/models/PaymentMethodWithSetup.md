[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentMethodWithSetup

The payment method setup result, with `client_setup` for Stripe.js collection or issuer authentication. A declined setup has status `failed` and returns `last_payment_error`.

A customer's saved payment details.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `card` | Optional | [CardDetails](../models/CardDetails.md#carddetails) | Brand, expiry and last four digits. Present when `type` is `card`. Card details on a payment method: brand, expiration month and year, last four digits, and the wallet when one was used. |
| `consent` | Required | [PaymentMethodConsent](../models/PaymentMethodConsent.md#paymentmethodconsent) or null | Recorded consent for the card save. Null when Flint has no recorded wording for this card. |
| `created_at` | Required | string | RFC3339 timestamp. Format: `date-time`. |
| `customer` | Optional | [ExpandedCustomerSummary](../models/ExpandedCustomerSummary.md#expandedcustomersummary) or null | Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. |
| `customer_id` | Required | string | Customer this payment method belongs to. |
| `fingerprint` | Optional | string | A value that is the same for every saved copy of one card number at this merchant and environment, so you can spot duplicates. It doesn't identify the card anywhere else. A card added through Apple Pay or Google Pay can have a different fingerprint from the same card typed in. |
| `is_default` | Required | boolean | Whether this is the customer's default payment method, the one Customer.default_payment_method_id names. Change the default with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method event. Existing subscriptions keep their payment_method_id. |
| `is_removing` | Required | boolean | Removal is in progress. Show this card as Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment, subscription, or default. Flint retries abandoned removals automatically. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `origin` | Optional | string | `imported` for a saved card migrated from another processor account or imported from your own payment provider account. Omitted for other cards. Values: `"imported"`. |
| `payment_method_id` | Required | string | Unique identifier for this payment method, prefixed `pm_`. |
| `saved_with` | Optional | string | Where the buyer saved this payment method. Returned on /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future values. Values: `"flint"`, `"store"`. |
| `status` | Required | string | The saved card lifecycle. Offer the card for a new payment only when status is active and is_removing is false. Treat any other status as not chargeable, including values added later. Values: `"pending"`, `"active"`, `"expired"`, `"archived"`, `"failed"`. |
| `type` | Required | string | Kind of payment method. Values: `"card"`. |
| `updated_at` | Required | string | RFC3339 timestamp. Format: `date-time`. |
| `usage` | Required | string | When Flint may charge the payment method. off_session payment methods can pay subscriptions, automatic invoices, and other charges without the buyer, and can be a customer's default. on_session payment methods were saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only in checkouts the buyer completes and refuses them for any charge without the buyer and as a default. Payment methods saved before usage existed are off_session. Values: `"on_session"`, `"off_session"`. |
| `client_setup` | Optional | [StripeClientSetup](../models/StripeClientSetup.md#stripeclientsetup) | Stripe.js collection configuration or an issuer authentication action. Stripe.js setup authority returned while saving a payment method. Follow its stripe_js_call now. setup_collection is guidance instead and never carries a secret. |
| `last_payment_error` | Optional | [PaymentErrorSummary](../models/PaymentErrorSummary.md#paymenterrorsummary) | The reason a card confirmation failed. Present when the card was declined. A summary of why a payment attempt failed, with a normalized error code, a message, the failure time, and remediation. `last_payment_error`: [field definitions](../models/SavePaymentMethodResponse.md#savepaymentmethodresponsedatalast_payment_error). |
| `setup_consent_text` | Optional | string | Wording to show the buyer before they submit this card setup. Present when Flint supplies the wording. After the card becomes active, consent records the wording and when the buyer submitted it. |

### PaymentMethodWithSetup.last_payment_error

Field definitions: [SavePaymentMethodResponse.data.last_payment_error](../models/SavePaymentMethodResponse.md#savepaymentmethodresponsedatalast_payment_error).

