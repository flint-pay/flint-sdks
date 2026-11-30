[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreview

The estimated amounts an order refund would return to the original tenders.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `original_gift_card_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total that would return to the original gift cards. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `original_payment_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total that would return to the original payments. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |

