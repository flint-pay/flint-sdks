[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ProductSalesInput

Sales of one product, bundle, or custom item on orders completed in the period, in one currency. The orders are the ones the Orders report lists for the same interval and currency. Gift card purchases aren't included.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_id` | Optional | string | The bundle ID, present when product_sales_type is bundle. pattern: `^bun_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"bun_01KEZF7C00TQ6S76Z6CVQF5SVN"`. |
| `name` | Required | string | The current product or bundle name, or the most recent line name if the catalog entry is gone. Custom sales use the exact line name. |
| `net_quantity` | Required | integer | Quantity minus refunded_quantity. Whole-number quantity; fractional quantities are not supported. Format: `int64`. minimum: `0`. |
| `net_sales_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Sales_money minus refunded_money in the selected currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `orders_count` | Required | integer | Distinct completed orders that include a line in this group. Format: `int64`. minimum: `1`. |
| `product_id` | Optional | string | The product ID, present when product_sales_type is product. pattern: `^prod_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"prod_01KEZF7C00BVSHCNWVH528HB66"`. |
| `product_sales_type` | Required | string | Whether the sales are for one product, one bundle, or custom lines with the same name. Values: `"product"`, `"bundle"`, `"custom"`. |
| `quantity` | Required | integer | Total units on the original order lines, including units later refunded. Whole-number quantity; fractional quantities are not supported. Format: `int64`. minimum: `0`. |
| `refunded_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Sum of line refunded_money in the selected currency, whenever the refund happened. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `refunded_quantity` | Required | integer | Units refunded from those lines, whenever the refund happened. Whole-number quantity; fractional quantities are not supported. Format: `int64`. minimum: `0`. |
| `sales_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Sum of line total_money in the selected currency, after discounts and including tax charged on each line. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |

