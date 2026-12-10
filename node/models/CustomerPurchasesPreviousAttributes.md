[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomerPurchasesPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `currencies` | Optional | Array of string or null | Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at. `currencies`: [declared alternatives](../models/CustomerPurchasesPreviousAttributes.md#customerpurchasespreviousattributescurrencies). |
| `currency` | Optional | string or null | Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. `currency`: [declared alternatives](../models/CustomerPurchasesPreviousAttributes.md#customerpurchasespreviousattributescurrency). |
| `last_purchase_at` | Optional | string or null | When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. `last_purchase_at`: [declared alternatives](../models/CustomerPurchasesPreviousAttributes.md#customerpurchasespreviousattributeslast_purchase_at). |
| `net_collected_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | paid_money minus refunded_money minus money lost to disputes. The sum of the orders' settlement_amounts.net_collected_money. Can be negative. `net_collected_money`: [declared alternatives](../models/CustomerPurchasesPreviousAttributes.md#customerpurchasespreviousattributesnet_collected_money). |
| `observed_at` | Optional | string or null | UTC time the summary was computed, at second precision. `observed_at`: [declared alternatives](../models/CustomerPurchasesPreviousAttributes.md#customerpurchasespreviousattributesobserved_at). |
| `paid_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Collected on paid orders in currency, net of reversed payments, before refunds. The sum of their settlement_amounts.paid_money. `paid_money`: [declared alternatives](../models/CustomerPurchasesPreviousAttributes.md#customerpurchasespreviousattributespaid_money). |
| `paid_order_count` | Optional | integer or null | Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. `paid_order_count`: [declared alternatives](../models/CustomerPurchasesPreviousAttributes.md#customerpurchasespreviousattributespaid_order_count). |
| `refunded_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Refunded on those orders, whenever the refund happened. `refunded_money`: [declared alternatives](../models/CustomerPurchasesPreviousAttributes.md#customerpurchasespreviousattributesrefunded_money). |

### CustomerPurchasesPreviousAttributes.currencies

### CustomerPurchasesPreviousAttributes.currencies variant 1

anyOf variant 1: Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at..

- Value shape: Array of string. Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at. 

### CustomerPurchasesPreviousAttributes.currencies variant 2

anyOf variant 2.

- Value shape: null. Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at. 

### CustomerPurchasesPreviousAttributes.currency

### CustomerPurchasesPreviousAttributes.currency variant 1

anyOf variant 1: Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes..

- Value shape: string. Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Example: `"USD"`. 

### CustomerPurchasesPreviousAttributes.currency variant 2

anyOf variant 2.

- Value shape: null. Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes. 

### CustomerPurchasesPreviousAttributes.last_purchase_at

### CustomerPurchasesPreviousAttributes.last_purchase_at variant 1

anyOf variant 1: When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order..

- Value shape: string. When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CustomerPurchasesPreviousAttributes.last_purchase_at variant 2

anyOf variant 2.

- Value shape: null. When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order. 

### CustomerPurchasesPreviousAttributes.net_collected_money

paid_money minus refunded_money minus money lost to disputes. The sum of the orders' settlement_amounts.net_collected_money. Can be negative.

Field definitions: [shared fields](BalanceTransactionUpdatedInstalledMerchantsEvent.md#balancetransactionupdatedinstalledmerchantseventdataprevious_attributesamount_money).

### CustomerPurchasesPreviousAttributes.net_collected_money variant 1

anyOf SignedMoneyPreviousAttributes.

- Optional: `amount`, `currency`.

### CustomerPurchasesPreviousAttributes.net_collected_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. paid_money minus refunded_money minus money lost to disputes. The sum of the orders' settlement_amounts.net_collected_money. Can be negative. 

### CustomerPurchasesPreviousAttributes.net_collected_money variant 1.amount

Declared alternatives: [BalanceTransactionUpdatedInstalledMerchantsEvent.data.previous_attributes.amount_money variant 1.amount](../models/BalanceTransactionUpdatedInstalledMerchantsEvent.md#balancetransactionupdatedinstalledmerchantseventdataprevious_attributesamount_money-variant-1amount).

### CustomerPurchasesPreviousAttributes.net_collected_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

### CustomerPurchasesPreviousAttributes.observed_at

### CustomerPurchasesPreviousAttributes.observed_at variant 1

anyOf variant 1: UTC time the summary was computed, at second precision..

- Value shape: string. UTC time the summary was computed, at second precision. UTC time the summary was computed, at second precision. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### CustomerPurchasesPreviousAttributes.observed_at variant 2

anyOf variant 2.

- Value shape: null. UTC time the summary was computed, at second precision. 

### CustomerPurchasesPreviousAttributes.paid_money

Collected on paid orders in currency, net of reversed payments, before refunds. The sum of their settlement_amounts.paid_money.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### CustomerPurchasesPreviousAttributes.paid_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### CustomerPurchasesPreviousAttributes.paid_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Collected on paid orders in currency, net of reversed payments, before refunds. The sum of their settlement_amounts.paid_money. 

### CustomerPurchasesPreviousAttributes.paid_money variant 1.amount

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.amount](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1amount).

### CustomerPurchasesPreviousAttributes.paid_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

### CustomerPurchasesPreviousAttributes.paid_order_count

### CustomerPurchasesPreviousAttributes.paid_order_count variant 1

anyOf variant 1: Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count..

- Value shape: integer. Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. Format: `int64`. minimum: `0`. 

### CustomerPurchasesPreviousAttributes.paid_order_count variant 2

anyOf variant 2.

- Value shape: null. Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count. 

### CustomerPurchasesPreviousAttributes.refunded_money

Refunded on those orders, whenever the refund happened.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### CustomerPurchasesPreviousAttributes.refunded_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### CustomerPurchasesPreviousAttributes.refunded_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Refunded on those orders, whenever the refund happened. 

### CustomerPurchasesPreviousAttributes.refunded_money variant 1.amount

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.amount](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1amount).

### CustomerPurchasesPreviousAttributes.refunded_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

