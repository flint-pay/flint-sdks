[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutBillingContactPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Optional | [AddressPreviousAttributes](../models/AddressPreviousAttributes.md#addresspreviousattributes) or null | Billing address from the payment credential. Null when unavailable. `address`: [declared alternatives](../models/CheckoutBillingContactPreviousAttributes.md#checkoutbillingcontactpreviousattributesaddress). |
| `name` | Optional | string or null | Billing name from the payment credential. Empty when unavailable. `name`: [declared alternatives](../models/CheckoutBillingContactPreviousAttributes.md#checkoutbillingcontactpreviousattributesname). |

### CheckoutBillingContactPreviousAttributes.address

Billing address from the payment credential. Null when unavailable.

Field definitions: [shared fields](OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address).

### CheckoutBillingContactPreviousAttributes.address variant 1

anyOf AddressPreviousAttributes.

- Optional: `city`, `country`, `line1`, `line2`, `postal_code`, `state`.

### CheckoutBillingContactPreviousAttributes.address variant 2

anyOf variant 2.

- Undeclared: `city`, `country`, `line1`, `line2`, `postal_code`, `state`.
- Value shape: null. Billing address from the payment credential. Null when unavailable. 

### CheckoutBillingContactPreviousAttributes.address variant 1.city

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.city](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1city).

### CheckoutBillingContactPreviousAttributes.address variant 1.country

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.country](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1country).

### CheckoutBillingContactPreviousAttributes.address variant 1.line1

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.line1](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1line1).

### CheckoutBillingContactPreviousAttributes.address variant 1.line2

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.line2](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1line2).

### CheckoutBillingContactPreviousAttributes.address variant 1.postal_code

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.postal_code](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1postal_code).

### CheckoutBillingContactPreviousAttributes.address variant 1.state

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery_destination variant 1.address variant 1.state](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery_destination-variant-1address-variant-1state).

### CheckoutBillingContactPreviousAttributes.name

### CheckoutBillingContactPreviousAttributes.name variant 1

anyOf variant 1: Billing name from the payment credential. Empty when unavailable..

- Value shape: string. Billing name from the payment credential. Empty when unavailable. 

### CheckoutBillingContactPreviousAttributes.name variant 2

anyOf variant 2.

- Value shape: null. Billing name from the payment credential. Empty when unavailable. 

