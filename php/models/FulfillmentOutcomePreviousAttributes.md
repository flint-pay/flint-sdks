[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## FulfillmentOutcomePreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `notes` | Optional | string or null | Additional notes about the fulfillment outcome. `notes`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1outcome-variant-1notes). |
| `occurred_at` | Optional | string or null | Time the terminal outcome occurred. `occurred_at`: [declared alternatives](../models/FulfillmentOutcomePreviousAttributes.md#fulfillmentoutcomepreviousattributesoccurred_at). |
| `outcome_type` | Optional | string or null | Recorded fulfillment outcome, such as a missed service appointment. Values: `"no_show"`. `outcome_type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1outcome-variant-1outcome_type). |
| `reason` | Optional | string or null | Machine-readable reason for the recorded outcome. Values: `"customer_no_show"`, `"provider_no_show"`, `"location_unavailable"`, `"scheduling_error"`, `"other"`. `reason`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1outcome-variant-1reason). |

### FulfillmentOutcomePreviousAttributes.notes

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.notes](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1outcome-variant-1notes).

### FulfillmentOutcomePreviousAttributes.occurred_at

### FulfillmentOutcomePreviousAttributes.occurred_at variant 1

anyOf variant 1: Time the terminal outcome occurred..

- Value shape: string. Time the terminal outcome occurred. Time the terminal outcome occurred. Format: `date-time`. 

### FulfillmentOutcomePreviousAttributes.occurred_at variant 2

anyOf variant 2.

- Value shape: null. Time the terminal outcome occurred. 

### FulfillmentOutcomePreviousAttributes.outcome_type

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.outcome_type](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1outcome-variant-1outcome_type).

### FulfillmentOutcomePreviousAttributes.reason

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.outcome variant 1.reason](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1outcome-variant-1reason).

