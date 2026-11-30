[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SaveMePaymentMethodRequestInput

The request body for: Create a payment method for the current buyer.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `return_url` | Optional | string | HTTPS URL to return the buyer to after issuer authentication. minLength: `1`. |
| `stripe_payment_method` | Optional | string | A card PaymentMethod collected on the merchant's Stripe account. Omit to prepare the Stripe.js collection configuration. minLength: `1`. |
| `type` | Optional | string | Kind of payment method to save. card is the only value and the default. Values: `"card"`. |

