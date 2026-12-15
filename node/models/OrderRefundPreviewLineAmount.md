[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreviewLineAmount

The current refund amount for one selected order line.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total for the selected line, including refunded tax. For a quantity target, use this as expected_amount_money when confirming the same quantity. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `amount_money`: [field definitions](../models/OrderRefundPreviewLineAmount.md#orderrefundpreviewlineamountamount_money). |
| `order_line_item_id` | Required | string | ID of the selected order line. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. |

### OrderRefundPreviewLineAmount.amount_money

The total for the selected line, including refunded tax. For a quantity target, use this as expected_amount_money when confirming the same quantity. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

