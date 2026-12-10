[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutBillingContactPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Optional | [AddressPreviousAttributesInput](../models/AddressPreviousAttributesInput.md#addresspreviousattributesinput) or null | Billing address from the payment credential. Null when unavailable. |
| `name` | Optional | string or null | Billing name from the payment credential. Empty when unavailable. `name`: [declared alternatives](../models/CheckoutBillingContactPreviousAttributesInput.md#checkoutbillingcontactpreviousattributesinputname). |

### CheckoutBillingContactPreviousAttributesInput.name

### CheckoutBillingContactPreviousAttributesInput.name variant 1

anyOf variant 1: Billing name from the payment credential. Empty when unavailable..

- Value shape: string. Billing name from the payment credential. Empty when unavailable. 

### CheckoutBillingContactPreviousAttributesInput.name variant 2

anyOf variant 2.

- Value shape: null. Billing name from the payment credential. Empty when unavailable. 

