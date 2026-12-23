[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SavePaymentMethodRequestInput

The request body for: Create a payment method.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `customer_id` | Required | string | The customer to save the payment method for. minLength: `1`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `payment_source` | Optional | [PaymentSourceCredentialStripePaymentMethodInput](../models/PaymentSourceCredentialStripePaymentMethodInput.md#paymentsourcecredentialstripepaymentmethodinput) | A card collected on the merchant's Stripe account. Send credential_type stripe_payment_method and the ID returned by stripe.createPaymentMethod in stripe.payment_method. Flint refuses Stripe test aliases such as pm_card_visa on this route, including in a sandbox. Omit to get Stripe.js collection configuration. The `stripe_payment_method` variant of `PaymentSourceCredential`. |
| `return_url` | Optional | string | HTTPS URL to return the buyer to after issuer authentication. minLength: `1`. |
| `type` | Optional | string | Kind of payment method to save. card is the only value and the default. Values: `"card"`. |

