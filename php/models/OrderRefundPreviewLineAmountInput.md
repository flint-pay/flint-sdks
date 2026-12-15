[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreviewLineAmountInput

The current refund amount for one selected order line.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The total for the selected line, including refunded tax. For a quantity target, use this as expected_amount_money when confirming the same quantity. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `order_line_item_id` | Required | string | ID of the selected order line. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. |

