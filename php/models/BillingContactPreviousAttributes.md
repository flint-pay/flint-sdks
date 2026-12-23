[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BillingContactPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Optional | [AddressPreviousAttributes](../models/AddressPreviousAttributes.md#addresspreviousattributes) or null | Billing address from the payment credential. Null when unavailable, such as an ACH bank debit, which records only the account holder's name. `address`: [declared alternatives](../models/BillingContactPreviousAttributes.md#billingcontactpreviousattributesaddress). |
| `name` | Optional | string or null | Billing name from the payment credential. Null when unavailable, such as a credential that records only an address. `name`: [declared alternatives](../models/BillingContactPreviousAttributes.md#billingcontactpreviousattributesname). |

### BillingContactPreviousAttributes.address

Billing address from the payment credential. Null when unavailable, such as an ACH bank debit, which records only the account holder's name.

Field definitions: [shared fields](OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address).

### BillingContactPreviousAttributes.address variant 1

anyOf AddressPreviousAttributes.

- Optional: `city`, `country`, `line1`, `line2`, `postal_code`, `state`.

### BillingContactPreviousAttributes.address variant 2

anyOf variant 2.

- Undeclared: `city`, `country`, `line1`, `line2`, `postal_code`, `state`.
- Value shape: null. Billing address from the payment credential. Null when unavailable, such as an ACH bank debit, which records only the account holder's name. 

### BillingContactPreviousAttributes.address variant 1.city

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.city](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1city).

### BillingContactPreviousAttributes.address variant 1.country

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.country](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1country).

### BillingContactPreviousAttributes.address variant 1.line1

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.line1](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1line1).

### BillingContactPreviousAttributes.address variant 1.line2

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.line2](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1line2).

### BillingContactPreviousAttributes.address variant 1.postal_code

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.postal_code](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1postal_code).

### BillingContactPreviousAttributes.address variant 1.state

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.state](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1state).

### BillingContactPreviousAttributes.name

### BillingContactPreviousAttributes.name variant 1

anyOf variant 1: Billing name from the payment credential. Null when unavailable, such as a credential that records only an address..

- Value shape: string. Billing name from the payment credential. Null when unavailable, such as a credential that records only an address. 

### BillingContactPreviousAttributes.name variant 2

anyOf variant 2.

- Value shape: null. Billing name from the payment credential. Null when unavailable, such as a credential that records only an address. 

