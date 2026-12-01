[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PricePreviewScheduleInput

The schedule used to select the line's net unit price.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `quantity_price_breaks` | Required | Array of [QuantityPriceBreakInput](../models/QuantityPriceBreakInput.md#quantitypricebreakinput) | Quantity breaks from smallest to largest minimum. An empty array means the base price applies at every quantity. |
| `unit_price_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Base net unit price, in the currency's smallest unit. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |

