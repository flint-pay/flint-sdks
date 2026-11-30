[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerFulfillmentLineItemInput

An order line item and quantity included in a buyer's fulfillment, with the line's modifiers.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_component_id` | Required | string or null | Bundle component this row counts, in component units. `null` when the line isn't a bundle component. Look it up in the order line's bundle_components. Example: `"bunc_01KEZF7C00CQASEZGAPEANTGD1"`. |
| `modifiers` | Optional | Array of [BuyerOrderLineItemModifierInput](../models/BuyerOrderLineItemModifierInput.md#buyerorderlineitemmodifierinput) | Modifier selections snapshotted from the order line for fulfillment. |
| `order_id` | Required | string | Order that owns the referenced line item. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `order_line_item_id` | Required | string | Order line whose quantity is allocated to the fulfillment. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. |
| `quantity` | Required | integer | Whole-number quantity in component units for a bundle component, or line units otherwise; fractional quantities are not supported. Format: `int64`. |
| `refunded_quantity` | Required | integer | Units on this fulfillment line that the buyer no longer paid for after a refund or order edit. Flint assigns these units to unsent fulfillments in creation order. Zero for sent or ended fulfillments, or when no units on this line were refunded. The count uses component units for bundle components, and fractional quantities are not supported. Format: `int64`. minimum: `0`. |

