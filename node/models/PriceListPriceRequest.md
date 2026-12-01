[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PriceListPriceRequest

A variant price to add to a price list.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `quantity_price_breaks` | Optional | Array of [QuantityPriceBreak](../models/QuantityPriceBreak.md#quantitypricebreak) | Complete quantity schedule, up to 10 breaks. Omit or send [] for no quantity breaks. Each price must be lower than the preceding one. maxItems: `10`. `quantity_price_breaks[]`: [field definitions](../models/ImportProductVariantRequest.md#importproductvariantrequestquantity_price_breaks). |
| `unit_price_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Base net unit price in the price list's currency. Use zero for a free line. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `unit_price_money`: [field definitions](../models/PriceListPriceRequest.md#pricelistpricerequestunit_price_money). |
| `variant_id` | Required | string | Product variant to price. Bundles and gift cards are refused. minLength: `1`. pattern: `^var_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. |

### PriceListPriceRequest.quantity_price_breaks[]

Field definitions: [ImportProductVariantRequest.quantity_price_breaks[]](../models/ImportProductVariantRequest.md#importproductvariantrequestquantity_price_breaks).

### PriceListPriceRequest.unit_price_money

Base net unit price in the price list's currency. Use zero for a free line. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

