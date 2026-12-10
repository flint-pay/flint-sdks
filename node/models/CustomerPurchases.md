[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomerPurchases

A customer’s paid order activity and settlement totals, computed when read.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `currencies` | Required | Array of string | Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at. |
| `currency` | Required | string | Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Example: `"USD"`. |
| `last_purchase_at` | Required | string or null | When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `net_collected_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | paid_money minus refunded_money minus money lost to disputes. The sum of the orders' settlement_amounts.net_collected_money. Can be negative. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code. `net_collected_money`: [field definitions](../models/CustomerPurchases.md#customerpurchasesnet_collected_money). |
| `observed_at` | Required | string | UTC time the summary was computed, at second precision. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `paid_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Collected on paid orders in currency, net of reversed payments, before refunds. The sum of their settlement_amounts.paid_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `paid_money`: [field definitions](../models/CustomerPurchases.md#customerpurchasespaid_money). |
| `paid_order_count` | Required | integer | Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. Format: `int64`. minimum: `0`. |
| `refunded_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Refunded on those orders, whenever the refund happened. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `refunded_money`: [field definitions](../models/CustomerPurchases.md#customerpurchasesrefunded_money). |

### CustomerPurchases.net_collected_money

paid_money minus refunded_money minus money lost to disputes. The sum of the orders' settlement_amounts.net_collected_money. Can be negative. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](AnalyticsOverview.md#analyticsoverviewdisputed_money).

### CustomerPurchases.paid_money

Collected on paid orders in currency, net of reversed payments, before refunds. The sum of their settlement_amounts.paid_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### CustomerPurchases.refunded_money

Refunded on those orders, whenever the refund happened. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

