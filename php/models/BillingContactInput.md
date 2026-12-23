[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BillingContactInput

Billing details from the payment credential in Checkout or an embedded order payment.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Required | [AddressInput](../models/AddressInput.md#addressinput) or null | Billing address from the payment credential. Null when unavailable, such as an ACH bank debit, which records only the account holder's name. |
| `name` | Required | string or null | Billing name from the payment credential. Null when unavailable, such as a credential that records only an address. |

