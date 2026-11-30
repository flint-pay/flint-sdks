[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreviewInput

The estimated amounts an order refund would return to the original tenders.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `original_gift_card_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The total that would return to the original gift cards. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `original_payment_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The total that would return to the original payments. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |

