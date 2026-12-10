[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutBillingContact

Billing details from the payment credential in Checkout or an embedded order payment.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Required | [Address](../models/Address.md#address) or null | Billing address from the payment credential. Null when unavailable. |
| `name` | Required | string | Billing name from the payment credential. Empty when unavailable. |

