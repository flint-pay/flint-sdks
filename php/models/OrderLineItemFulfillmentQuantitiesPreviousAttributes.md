[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderLineItemFulfillmentQuantitiesPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `assigned_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Quantity owned by a non-terminal fulfillment, including a fulfillment on hold. `assigned_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1assigned_quantity). |
| `bundle_component_id` | Optional | string or null | ID of the bundle component these quantities describe. `null` when the line isn't a bundle component. `bundle_component_id`: [declared alternatives](../models/OrderLineItemFulfillmentQuantitiesPreviousAttributes.md#orderlineitemfulfillmentquantitiespreviousattributesbundle_component_id). |
| `canceled_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Quantity owned by canceled or no_show fulfillments. `canceled_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1canceled_quantity). |
| `failed_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Quantity owned by failed fulfillments that kept their quantity. When a failed fulfillment releases quantity, its unrefunded units become unassigned again. `failed_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1failed_quantity). |
| `fulfilled_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Quantity owned by completed fulfillments. `fulfilled_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1fulfilled_quantity). |
| `removed_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Quantity removed by paid-order edits, in line units for a single item or component units for a bundle component. Removed units cannot be assigned to a fulfillment. `removed_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1removed_quantity). |
| `required_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Quantity requiring fulfillment, in line units for a single item or component units for a bundle component. Excludes units refunded before handoff and includes units removed by paid-order edits. Equals the sum of the other six quantity fields. `required_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1required_quantity). |
| `unassigned_quantity` | Optional | integer or null | Whole-number quantity; fractional quantities are not supported. Required quantity still available for assignment to a fulfillment, in any resolution mode. Includes unrefunded units released by a failed fulfillment. Units reserved by pending_order_edit_id's edit can't be assigned until that edit ends. `unassigned_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1unassigned_quantity). |

### OrderLineItemFulfillmentQuantitiesPreviousAttributes.assigned_quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.assigned_quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1assigned_quantity).

### OrderLineItemFulfillmentQuantitiesPreviousAttributes.bundle_component_id

### OrderLineItemFulfillmentQuantitiesPreviousAttributes.bundle_component_id variant 1

anyOf variant 1: ID of the bundle component these quantities describe. `null` when the line isn't a bundle component..

- Value shape: string. ID of the bundle component these quantities describe. `null` when the line isn't a bundle component. 

### OrderLineItemFulfillmentQuantitiesPreviousAttributes.bundle_component_id variant 2

anyOf variant 2.

- Value shape: null. ID of the bundle component these quantities describe. `null` when the line isn't a bundle component. 

### OrderLineItemFulfillmentQuantitiesPreviousAttributes.canceled_quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.canceled_quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1canceled_quantity).

### OrderLineItemFulfillmentQuantitiesPreviousAttributes.failed_quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.failed_quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1failed_quantity).

### OrderLineItemFulfillmentQuantitiesPreviousAttributes.fulfilled_quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.fulfilled_quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1fulfilled_quantity).

### OrderLineItemFulfillmentQuantitiesPreviousAttributes.removed_quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.removed_quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1removed_quantity).

### OrderLineItemFulfillmentQuantitiesPreviousAttributes.required_quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.required_quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1required_quantity).

### OrderLineItemFulfillmentQuantitiesPreviousAttributes.unassigned_quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.line_items variant 1.[] fields 1.fulfillment_quantities variant 1.[] fields 1.unassigned_quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesline_items-variant-1-fields-1fulfillment_quantities-variant-1-fields-1unassigned_quantity).

