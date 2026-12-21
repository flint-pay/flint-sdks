[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreviewInput

The estimated refund amounts by original tender and by selected order line.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `line_items` | Optional | Array of [OrderRefundPreviewLineAmountInput](../models/OrderRefundPreviewLineAmountInput.md#orderrefundpreviewlineamountinput) | The amount for each line item in the request, in request order. Present when the request names line items. |
| `original_gift_card_money` | Optional | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The total that would return to the original gift cards. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `original_payment_money` | Optional | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The total that would return to the original payments. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `tender_estimates` | Optional | Array of [RefundTenderEstimateInput](../models/RefundTenderEstimateInput.md#refundtenderestimateinput) |  |

