[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderDeliverySummaryPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `delivery_method_id` | Optional | string or null | Method used by governing_delivery_selection_id. `delivery_method_id`: [declared alternatives](../models/OrderDeliverySummaryPreviousAttributes.md#orderdeliverysummarypreviousattributesdelivery_method_id). |
| `recipient` | Optional | [DeliveryRecipientResourcePreviousAttributes](../models/DeliveryRecipientResourcePreviousAttributes.md#deliveryrecipientresourcepreviousattributes) or null | Name, email and phone of the recipient recorded by the governing selection. |
| `type` | Optional | string or null | How the governing selection delivers this order. Values: `"shipment"`, `"local_delivery"`. `type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery-variant-1type). |

### OrderDeliverySummaryPreviousAttributes.delivery_method_id

### OrderDeliverySummaryPreviousAttributes.delivery_method_id variant 1

anyOf variant 1: Method used by governing_delivery_selection_id..

- Value shape: string. Method used by governing_delivery_selection_id. 

### OrderDeliverySummaryPreviousAttributes.delivery_method_id variant 2

anyOf variant 2.

- Value shape: null. Method used by governing_delivery_selection_id. 

### OrderDeliverySummaryPreviousAttributes.type

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.delivery variant 1.type](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesdelivery-variant-1type).

