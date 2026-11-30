[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## StripeClientAuthority

Client authority for the named Stripe object. The payload names the Stripe.js call and carries its client secret.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `client_secret` | Required | string | Stripe client secret for the named PaymentIntent or SetupIntent. |
| `stripe_js_call` | Required | string | Stripe.js operation to perform now. Use handle_next_action to complete issuer authentication after Flint confirms the card setup. Values: `"confirm_payment"`, `"confirm_setup"`, `"handle_next_action"`. |

