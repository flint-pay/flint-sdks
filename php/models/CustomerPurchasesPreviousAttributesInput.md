[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomerPurchasesPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `currencies` | Optional | Array of string or null | Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at. `currencies`: [declared alternatives](../models/CustomerPurchasesPreviousAttributesInput.md#customerpurchasespreviousattributesinputcurrencies). |
| `currency` | Optional | string or null | Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. `currency`: [declared alternatives](../models/CustomerPurchasesPreviousAttributesInput.md#customerpurchasespreviousattributesinputcurrency). |
| `last_purchase_at` | Optional | string or null | When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. `last_purchase_at`: [declared alternatives](../models/CustomerPurchasesPreviousAttributesInput.md#customerpurchasespreviousattributesinputlast_purchase_at). |
| `net_collected_money` | Optional | [SignedMoneyPreviousAttributesInput](../models/SignedMoneyPreviousAttributesInput.md#signedmoneypreviousattributesinput) or null | paid_money minus refunded_money minus money lost to disputes. The sum of the orders' settlement_amounts.net_collected_money. Can be negative. |
| `observed_at` | Optional | string or null | UTC time the summary was computed, at second precision. `observed_at`: [declared alternatives](../models/CustomerPurchasesPreviousAttributesInput.md#customerpurchasespreviousattributesinputobserved_at). |
| `paid_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Collected on paid orders in currency, net of reversed payments, before refunds. The sum of their settlement_amounts.paid_money. |
| `paid_order_count` | Optional | integer or null | Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. `paid_order_count`: [declared alternatives](../models/CustomerPurchasesPreviousAttributesInput.md#customerpurchasespreviousattributesinputpaid_order_count). |
| `refunded_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Refunded on those orders, whenever the refund happened. |

### CustomerPurchasesPreviousAttributesInput.currencies

### CustomerPurchasesPreviousAttributesInput.currencies variant 1

anyOf variant 1: Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at..

- Value shape: Array of string. Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at. 

### CustomerPurchasesPreviousAttributesInput.currencies variant 2

anyOf variant 2.

- Value shape: null. Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at. 

### CustomerPurchasesPreviousAttributesInput.currency

### CustomerPurchasesPreviousAttributesInput.currency variant 1

anyOf variant 1: Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes..

- Value shape: string. Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Example: `"USD"`. 

### CustomerPurchasesPreviousAttributesInput.currency variant 2

anyOf variant 2.

- Value shape: null. Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. 

### CustomerPurchasesPreviousAttributesInput.last_purchase_at

### CustomerPurchasesPreviousAttributesInput.last_purchase_at variant 1

anyOf variant 1: When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order..

- Value shape: string. When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CustomerPurchasesPreviousAttributesInput.last_purchase_at variant 2

anyOf variant 2.

- Value shape: null. When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. 

### CustomerPurchasesPreviousAttributesInput.observed_at

### CustomerPurchasesPreviousAttributesInput.observed_at variant 1

anyOf variant 1: UTC time the summary was computed, at second precision..

- Value shape: string. UTC time the summary was computed, at second precision. UTC time the summary was computed, at second precision. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CustomerPurchasesPreviousAttributesInput.observed_at variant 2

anyOf variant 2.

- Value shape: null. UTC time the summary was computed, at second precision. 

### CustomerPurchasesPreviousAttributesInput.paid_order_count

### CustomerPurchasesPreviousAttributesInput.paid_order_count variant 1

anyOf variant 1: Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count..

- Value shape: integer. Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. Format: `int64`. minimum: `0`. 

### CustomerPurchasesPreviousAttributesInput.paid_order_count variant 2

anyOf variant 2.

- Value shape: null. Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. 

