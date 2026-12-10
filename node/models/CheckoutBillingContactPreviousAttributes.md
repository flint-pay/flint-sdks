[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutBillingContactPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Optional | [AddressPreviousAttributes](../models/AddressPreviousAttributes.md#addresspreviousattributes) or null | Billing address from the payment credential. Null when unavailable. |
| `name` | Optional | string or null | Billing name from the payment credential. Empty when unavailable. `name`: [declared alternatives](../models/CheckoutBillingContactPreviousAttributes.md#checkoutbillingcontactpreviousattributesname). |

### CheckoutBillingContactPreviousAttributes.name

### CheckoutBillingContactPreviousAttributes.name variant 1

anyOf variant 1: Billing name from the payment credential. Empty when unavailable..

- Value shape: string. Billing name from the payment credential. Empty when unavailable. 

### CheckoutBillingContactPreviousAttributes.name variant 2

anyOf variant 2.

- Value shape: null. Billing name from the payment credential. Empty when unavailable. 

