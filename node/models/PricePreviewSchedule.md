[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PricePreviewSchedule

The schedule used to select the line's net unit price.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `quantity_price_breaks` | Required | Array of [QuantityPriceBreak](../models/QuantityPriceBreak.md#quantitypricebreak) | Quantity breaks from smallest to largest minimum. An empty array means the base price applies at every quantity. `quantity_price_breaks[]`: [field definitions](../models/PriceListPrice.md#pricelistpricequantity_price_breaks). |
| `unit_price_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Base net unit price, in the currency's smallest unit. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `unit_price_money`: [field definitions](../models/PricePreviewSchedule.md#pricepreviewscheduleunit_price_money). |

### PricePreviewSchedule.quantity_price_breaks[]

Field definitions: [PriceListPrice.quantity_price_breaks[]](../models/PriceListPrice.md#pricelistpricequantity_price_breaks).

### PricePreviewSchedule.unit_price_money

Base net unit price, in the currency's smallest unit. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

