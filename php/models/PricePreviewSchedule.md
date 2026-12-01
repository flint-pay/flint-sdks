[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PricePreviewSchedule

The schedule used to select the line's net unit price.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `quantity_price_breaks` | Required | Array of [QuantityPriceBreak](../models/QuantityPriceBreak.md#quantitypricebreak) | Quantity breaks from smallest to largest minimum. An empty array means the base price applies at every quantity. |
| `unit_price_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Base net unit price, in the currency's smallest unit. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |

