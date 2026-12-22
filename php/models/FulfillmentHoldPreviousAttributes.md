[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## FulfillmentHoldPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Optional | string or null | Time the hold became active. `created_at`: [declared alternatives](../models/FulfillmentHoldPreviousAttributes.md#fulfillmentholdpreviousattributescreated_at). |
| `display_reason` | Optional | string or null | Explanation of the hold suitable for display to the merchant. `display_reason`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1display_reason). |
| `held_by` | Optional | string or null | Actor that placed the fulfillment on hold. `held_by`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1held_by). |
| `initiated_by` | Optional | string or null | Who placed this hold: merchant for the merchant or its integration, or flint for a Flint payment hold. Values: `"merchant"`, `"flint"`. `initiated_by`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1initiated_by). |
| `previous_status` | Optional | string or null | Status before this hold. Never on_hold or terminal. Releasing this status hold restores the previous status. Release a separate refund hold afterward if needed. Values: `"pending"`, `"accepted"`, `"in_progress"`, `"ready"`, `"scheduled"`, `"preparing"`, `"picked"`, `"packed"`, `"dispatched"`. `previous_status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1previous_status). |
| `reason` | Optional | string or null | Machine-readable reason fulfillment work is paused. Values: `"payment_review"`, `"inventory_issue"`, `"address_issue"`, `"customer_request"`, `"provider_issue"`, `"scheduling_issue"`, `"fraud_review"`, `"other"`. `reason`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1reason). |
| `reason_notes` | Optional | string or null | Additional notes explaining the hold. `reason_notes`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1reason_notes). |

### FulfillmentHoldPreviousAttributes.created_at

### FulfillmentHoldPreviousAttributes.created_at variant 1

anyOf variant 1: Time the hold became active..

- Value shape: string. Time the hold became active. Time the hold became active. Format: `date-time`. 

### FulfillmentHoldPreviousAttributes.created_at variant 2

anyOf variant 2.

- Value shape: null. Time the hold became active. 

### FulfillmentHoldPreviousAttributes.display_reason

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.display_reason](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1display_reason).

### FulfillmentHoldPreviousAttributes.held_by

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.held_by](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1held_by).

### FulfillmentHoldPreviousAttributes.initiated_by

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.initiated_by](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1initiated_by).

### FulfillmentHoldPreviousAttributes.previous_status

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.previous_status](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1previous_status).

### FulfillmentHoldPreviousAttributes.reason

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.reason](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1reason).

### FulfillmentHoldPreviousAttributes.reason_notes

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.active_hold variant 1.reason_notes](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1active_hold-variant-1reason_notes).

