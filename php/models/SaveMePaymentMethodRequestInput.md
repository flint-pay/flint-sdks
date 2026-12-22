[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SaveMePaymentMethodRequestInput

The request body for: Create a payment method for the current buyer.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `payment_source` | Optional | [PaymentSourceCredentialStripePaymentMethodInput](../models/PaymentSourceCredentialStripePaymentMethodInput.md#paymentsourcecredentialstripepaymentmethodinput) | A card collected on the merchant's Stripe account. Send credential_type stripe_payment_method and the ID returned by stripe.createPaymentMethod in stripe.payment_method. Flint refuses Stripe test aliases such as pm_card_visa on this route, including in a sandbox. Omit to get Stripe.js collection configuration. The `stripe_payment_method` variant of `PaymentSourceCredential`. |
| `return_url` | Optional | string | HTTPS URL to return the buyer to after issuer authentication. minLength: `1`. |
| `subscription_id` | Optional | string | The buyer's past-due subscription to attach the card to after setup succeeds. Requires payment_source. If the subscription is outside past_due at submission, Flint returns 409 ACTION_NOT_ALLOWED before saving the card. When Flint attempts attachment, it skips a canceled subscription or a confirmed card that is unavailable for renewals. It also skips attachment if the subscription's payment_method_id differs from the one recorded at submission and the new card is not already attached. Read payment_method_id to verify attachment. Starting a payment retry is a separate request. minLength: `1`. Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. |
| `type` | Optional | string | Kind of payment method to save. card is the only value and the default. Values: `"card"`. |

