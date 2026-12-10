[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## WebhookSnapshotFulfillmentLineItemPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_component_id` | Optional | string or null | Bundle component this row counts, in component units. `null` when the line isn't a bundle component. Look it up in the order line's bundle_components. `bundle_component_id`: [declared alternatives](../models/WebhookSnapshotFulfillmentLineItemPreviousAttributes.md#webhooksnapshotfulfillmentlineitempreviousattributesbundle_component_id). |
| `modifiers` | Optional | Array of [OrderLineItemModifierPreviousAttributes](../models/OrderLineItemModifierPreviousAttributes.md#orderlineitemmodifierpreviousattributes) or null | Modifier selections snapshotted from the order line for fulfillment. `modifiers`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers). |
| `order_id` | Optional | string or null | Order that owns the referenced line item. `order_id`: [declared alternatives](../models/WebhookSnapshotFulfillmentLineItemPreviousAttributes.md#webhooksnapshotfulfillmentlineitempreviousattributesorder_id). |
| `order_line_item_id` | Optional | string or null | Order line whose quantity is allocated to the fulfillment. `order_line_item_id`: [declared alternatives](../models/WebhookSnapshotFulfillmentLineItemPreviousAttributes.md#webhooksnapshotfulfillmentlineitempreviousattributesorder_line_item_id). |
| `quantity` | Optional | integer or null | Whole-number quantity in component units for a bundle component, or line units otherwise; fractional quantities are not supported. `quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1quantity). |
| `refunded_quantity` | Optional | integer or null | Units on this fulfillment line that the buyer no longer paid for after a refund or order edit. Flint assigns these units to unsent fulfillments in creation order. Zero for sent or ended fulfillments, or when no units on this line were refunded. The count uses component units for bundle components, and fractional quantities are not supported. `refunded_quantity`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1refunded_quantity). |

### WebhookSnapshotFulfillmentLineItemPreviousAttributes.bundle_component_id

### WebhookSnapshotFulfillmentLineItemPreviousAttributes.bundle_component_id variant 1

anyOf variant 1: Bundle component this row counts, in component units. `null` when the line isn't a bundle component. Look it up in the order line's bundle_components..

- Value shape: string. Bundle component this row counts, in component units. `null` when the line isn't a bundle component. Look it up in the order line's bundle_components. 

### WebhookSnapshotFulfillmentLineItemPreviousAttributes.bundle_component_id variant 2

anyOf variant 2.

- Value shape: null. Bundle component this row counts, in component units. `null` when the line isn't a bundle component. Look it up in the order line's bundle_components. 

### WebhookSnapshotFulfillmentLineItemPreviousAttributes.modifiers

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers).

### WebhookSnapshotFulfillmentLineItemPreviousAttributes.order_id

### WebhookSnapshotFulfillmentLineItemPreviousAttributes.order_id variant 1

anyOf variant 1: Order that owns the referenced line item..

- Value shape: string. Order that owns the referenced line item. 

### WebhookSnapshotFulfillmentLineItemPreviousAttributes.order_id variant 2

anyOf variant 2.

- Value shape: null. Order that owns the referenced line item. 

### WebhookSnapshotFulfillmentLineItemPreviousAttributes.order_line_item_id

### WebhookSnapshotFulfillmentLineItemPreviousAttributes.order_line_item_id variant 1

anyOf variant 1: Order line whose quantity is allocated to the fulfillment..

- Value shape: string. Order line whose quantity is allocated to the fulfillment. 

### WebhookSnapshotFulfillmentLineItemPreviousAttributes.order_line_item_id variant 2

anyOf variant 2.

- Value shape: null. Order line whose quantity is allocated to the fulfillment. 

### WebhookSnapshotFulfillmentLineItemPreviousAttributes.quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1quantity).

### WebhookSnapshotFulfillmentLineItemPreviousAttributes.refunded_quantity

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.refunded_quantity](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1refunded_quantity).

