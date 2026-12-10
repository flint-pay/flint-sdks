[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderEditRemovalInput

The units of one order line that the preview would remove, with their refund.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `order_line_item_id` | Required | string | The order line the units come off. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. |
| `quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Whole line units requested for removal, including all components of a bundle unit. Format: `int64`. |
| `refund_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The part of total_money that would be refunded to the buyer. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `removable_quantity` | Required | integer | Line units available to remove before this edit, in whole units because fractional quantities are not supported. Includes unassigned units and units in pending fulfillments with no active shipment. Every component must be available for a bundle unit. Format: `int64`. |
| `total_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The value of these units at the price the buyer paid, including their share of discounts and tax. Original quantity and pricing remain unchanged. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |

