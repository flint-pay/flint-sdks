[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CatalogSalePrice

Pre-tax price previews for current automatic promotions that apply to this line on its own, before modifiers and other cart adjustments. Omitted when there is no preview. Checkout evaluates eligibility and totals for the full order.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `is_per_unit` | Optional | boolean | When true, multiply the preview by your line quantity if its current catalog unit price still matches original_price_money. When false, use it only for the given quantity and original price. |
| `original_price_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Catalog price before automatic promotions for the given quantity. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `original_price_money`: [field definitions](../models/CatalogSalePrice.md#catalogsalepriceoriginal_price_money). |
| `per_unit` | Optional | boolean | When true, multiply the preview by your line quantity if its current catalog unit price still matches original_price_money. When false, use it only for the given quantity and original price. |
| `promotion_names` | Required | Array of string | Buyer-facing names of the automatic promotions included in the sale price. |
| `quantity` | Required | integer | The line quantity this preview prices, or one when per_unit is true. Flint prices whole units because fractional quantities are not supported. Format: `int64`. |
| `sale_price_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Catalog price after eligible automatic line promotions for the given quantity. Equals the original price when this quantity has no savings. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `sale_price_money`: [field definitions](../models/CatalogSalePrice.md#catalogsalepricesale_price_money). |

### CatalogSalePrice.original_price_money

Catalog price before automatic promotions for the given quantity. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### CatalogSalePrice.sale_price_money

Catalog price after eligible automatic line promotions for the given quantity. Equals the original price when this quantity has no savings. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

