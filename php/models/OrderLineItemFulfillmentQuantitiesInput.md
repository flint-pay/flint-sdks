[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderLineItemFulfillmentQuantitiesInput

Counts of how much of an order line item is assigned, fulfilled, failed, canceled, removed, or still unassigned for fulfillment.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `assigned_quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Quantity owned by a non-terminal fulfillment, including a fulfillment on hold. Format: `int64`. |
| `bundle_component_id` | Required | string or null | ID of the bundle component these quantities describe. `null` when the line isn't a bundle component. Example: `"bunc_01KEZF7C00CQASEZGAPEANTGD1"`. |
| `canceled_quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Quantity owned by canceled or no_show fulfillments. Format: `int64`. |
| `failed_quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Quantity owned by failed fulfillments that kept their quantity. When a failed fulfillment releases quantity, its unrefunded units become unassigned again. Format: `int64`. |
| `fulfilled_quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Quantity owned by completed fulfillments. Format: `int64`. |
| `removed_quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Quantity removed by paid-order edits, in line units for a single item or component units for a bundle component. Removed units cannot be assigned to a fulfillment. Format: `int64`. |
| `required_quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Quantity requiring fulfillment, in line units for a single item or component units for a bundle component. Excludes units refunded before handoff and includes units removed by paid-order edits. Equals the sum of the other six quantity fields. Format: `int64`. |
| `unassigned_quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Required quantity still available for assignment to a fulfillment, in any resolution mode. Includes unrefunded units released by a failed fulfillment. Units reserved by pending_order_edit_id's edit can't be assigned until that edit ends. Format: `int64`. |

