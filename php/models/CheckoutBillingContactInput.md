[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutBillingContactInput

Billing details from the payment credential in Checkout or an embedded order payment.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Required | [AddressInput](../models/AddressInput.md#addressinput) or null | Billing address from the payment credential. Null when unavailable. |
| `name` | Required | string | Billing name from the payment credential. Empty when unavailable. |

