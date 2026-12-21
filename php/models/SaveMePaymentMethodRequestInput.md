[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SaveMePaymentMethodRequestInput

The request body for: Create a payment method for the current buyer.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bind_subscription_id` | Optional | string | The buyer's past-due subscription to attach the collected card to after setup succeeds. Flint skips binding if the subscription is not past due when requested, is canceled before binding, has a newer card choice, or the confirmed card is unavailable for renewals. Starting a payment retry is a separate request. minLength: `1`. Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. |
| `payment_source` | Optional | [PaymentSourceCredentialStripePaymentMethodInput](../models/PaymentSourceCredentialStripePaymentMethodInput.md#paymentsourcecredentialstripepaymentmethodinput) | The `stripe_payment_method` variant of `PaymentSourceCredential`. |
| `return_url` | Optional | string | HTTPS URL to return the buyer to after issuer authentication. minLength: `1`. |
| `stripe_payment_method` | Optional | string | A card PaymentMethod collected on the merchant's Stripe account. Omit to prepare the Stripe.js collection configuration. minLength: `1`. |
| `subscription_id` | Optional | string | The buyer's past-due subscription to attach the collected card to after setup succeeds. Flint skips binding if the subscription is not past due when requested, is canceled before binding, has a newer card choice, or the confirmed card is unavailable for renewals. Starting a payment retry is a separate request. minLength: `1`. Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. |
| `type` | Optional | string | Kind of payment method to save. card is the only value and the default. Values: `"card"`. |

