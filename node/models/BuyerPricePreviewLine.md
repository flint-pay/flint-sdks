[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerPricePreviewLine

The buyer's price for one catalog line.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `price_schedule` | Required | [PricePreviewSchedule](../models/PricePreviewSchedule.md#pricepreviewschedule) | Base price and quantity breaks used to select this unit price. The schedule used to select the line's net unit price. |
| `quantity` | Required | integer | The requested whole-number quantity, since fractional quantities are not supported. Format: `int64`. |
| `unit_price_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Net unit price for the requested quantity, before modifiers, promotions, tax, and delivery. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `unit_price_money`: [field definitions](../models/BuyerPricePreviewLine.md#buyerpricepreviewlineunit_price_money). |
| `variant_id` | Required | string | The requested variant ID. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. |

### BuyerPricePreviewLine.unit_price_money

Net unit price for the requested quantity, before modifiers, promotions, tax, and delivery. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

