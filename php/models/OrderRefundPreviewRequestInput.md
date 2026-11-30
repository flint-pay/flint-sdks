[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreviewRequestInput

An order refund to estimate before creating it.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The total to refund. Required for amount refunds and omitted for targets refunds. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `charges` | Optional | Array of [RefundChargeInput](../models/RefundChargeInput.md#refundchargeinput) | Order charges to refund. For a targets refund, send at least one line item or charge. Omit for amount refunds. |
| `line_items` | Optional | Array of [OrderRefundPreviewLineInput](../models/OrderRefundPreviewLineInput.md#orderrefundpreviewlineinput) | Order lines to refund. For a targets refund, send at least one line item or charge. Omit for amount refunds. |
| `order_id` | Required | string | ID of the order to refund. minLength: `1`. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `refund_type` | Required | string | How you specify what to refund. Values: `"amount"`, `"targets"`. |

