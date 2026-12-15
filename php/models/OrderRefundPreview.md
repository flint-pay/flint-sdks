[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreview

The estimated refund amounts by original tender and by selected order line.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `line_items` | Optional | Array of [OrderRefundPreviewLineAmount](../models/OrderRefundPreviewLineAmount.md#orderrefundpreviewlineamount) | The amount for each line item in the request, in request order. Present when the request names line items. `line_items[]`: [field definitions](../models/OrderRefundPreview.md#orderrefundpreviewline_items). |
| `original_gift_card_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total that would return to the original gift cards. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `original_payment_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total that would return to the original payments. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |

### OrderRefundPreview.line_items[]

The current refund amount for one selected order line.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total for the selected line, including refunded tax. For a quantity target, use this as expected_amount_money when confirming the same quantity. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `order_line_item_id` | Required | string | ID of the selected order line. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. |

