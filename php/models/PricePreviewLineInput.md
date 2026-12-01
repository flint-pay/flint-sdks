[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PricePreviewLineInput

The price and source for one catalog line.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `catalog_pricing` | Required | [CatalogPricingInput](../models/CatalogPricingInput.md#catalogpricinginput) | The source of the selected schedule and the applied quantity break. The source of a catalog variant line's selected net unit price. |
| `price_schedule` | Required | [PricePreviewScheduleInput](../models/PricePreviewScheduleInput.md#pricepreviewscheduleinput) | Base price and quantity breaks used to select this unit price. The schedule used to select the line's net unit price. |
| `quantity` | Required | integer | The requested whole-number quantity, since fractional quantities are not supported. Format: `int64`. |
| `unit_price_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Net unit price for the requested quantity, before modifiers, promotions, tax, and delivery. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `variant_id` | Required | string | The requested variant ID. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. |

