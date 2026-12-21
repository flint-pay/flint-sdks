[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreview

The estimated refund amounts by original tender and by selected order line.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `line_items` | Optional | Array of [OrderRefundPreviewLineAmount](../models/OrderRefundPreviewLineAmount.md#orderrefundpreviewlineamount) | The amount for each line item in the request, in request order. Present when the request names line items. |
| `original_gift_card_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total that would return to the original gift cards. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `original_gift_card_money`: [field definitions](../models/OrderRefundPreview.md#orderrefundprevieworiginal_gift_card_money). |
| `original_payment_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total that would return to the original payments. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `original_payment_money`: [field definitions](../models/OrderRefundPreview.md#orderrefundprevieworiginal_payment_money). |
| `tender_estimates` | Optional | Array of [RefundTenderEstimate](../models/RefundTenderEstimate.md#refundtenderestimate) |  |

### OrderRefundPreview.original_gift_card_money

The total that would return to the original gift cards. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### OrderRefundPreview.original_payment_money

The total that would return to the original payments. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

