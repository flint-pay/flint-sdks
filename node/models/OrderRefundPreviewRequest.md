[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreviewRequest

An order refund to estimate before creating it.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total to refund. Required for amount refunds and omitted for targets refunds. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `amount_money`: [field definitions](../models/OrderRefundPreviewRequest.md#orderrefundpreviewrequestamount_money). |
| `charges` | Optional | Array of [RefundCharge](../models/RefundCharge.md#refundcharge) | Order charges to refund. For a targets refund, send at least one line item or charge. Omit for amount refunds. |
| `line_items` | Optional | Array of [OrderRefundPreviewLine](../models/OrderRefundPreviewLine.md#orderrefundpreviewline) | Order lines to refund. For a targets refund, send at least one line item or charge. Omit for amount refunds. |
| `order_id` | Required | string | ID of the order to refund. minLength: `1`. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `refund_type` | Required | string | How you specify what to refund. Values: `"amount"`, `"targets"`. |

### OrderRefundPreviewRequest.amount_money

The total to refund. Required for amount refunds and omitted for targets refunds. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

