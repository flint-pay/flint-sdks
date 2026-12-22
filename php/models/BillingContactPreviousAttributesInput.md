[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BillingContactPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Optional | [AddressPreviousAttributesInput](../models/AddressPreviousAttributesInput.md#addresspreviousattributesinput) or null | Billing address from the payment credential. Null when unavailable, such as an ACH bank debit, which records only the account holder's name. |
| `name` | Optional | string or null | Billing name from the payment credential. Null when unavailable, such as a credential that records only an address. `name`: [declared alternatives](../models/BillingContactPreviousAttributesInput.md#billingcontactpreviousattributesinputname). |

### BillingContactPreviousAttributesInput.name

### BillingContactPreviousAttributesInput.name variant 1

anyOf variant 1: Billing name from the payment credential. Null when unavailable, such as a credential that records only an address..

- Value shape: string. Billing name from the payment credential. Null when unavailable, such as a credential that records only an address. 

### BillingContactPreviousAttributesInput.name variant 2

anyOf variant 2.

- Value shape: null. Billing name from the payment credential. Null when unavailable, such as a credential that records only an address. 

