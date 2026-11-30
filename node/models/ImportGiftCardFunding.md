[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportGiftCardFunding

The value and source of the imported gift card.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `consideration_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) or null | The amount originally paid, if known. `consideration_money`: [declared alternatives](../models/ImportGiftCardFunding.md#importgiftcardfundingconsideration_money). |
| `source` | Required | [GiftCardFundingSource](../models/GiftCardFundingSource.md#giftcardfundingsource) | The import funding source and its reference in your old system. Where the value of a gift card load came from, such as an external payment, a Flint payment, an import, or an adjustment, with your reference for it. The import funding source and its reference in your old system. Where the value of a gift card load came from, such as an external payment, a Flint payment, an import, or an adjustment, with your reference for it. `source`: [declared alternatives](../models/ImportGiftCardFunding.md#importgiftcardfundingsource). |
| `source_created_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `value_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The positive USD balance to import. Monetary amount represented as integer minor units plus an ISO 4217 currency code. The positive USD balance to import. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `value_money`: [field definitions](../models/ImportGiftCardFunding.md#importgiftcardfundingvalue_money). |

### ImportGiftCardFunding.consideration_money

The amount originally paid, if known.

Field definitions: [shared fields](PromotionRuleValue.md#promotionrulevalue).

### ImportGiftCardFunding.consideration_money variant 1

anyOf variant 1.

- Required: `amount`, `currency`.

### ImportGiftCardFunding.consideration_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The amount originally paid, if known. 

### ImportGiftCardFunding.source

The import funding source and its reference in your old system. Where the value of a gift card load came from, such as an external payment, a Flint payment, an import, or an adjustment, with your reference for it.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `funding_source_type` | Required | string | Where the value came from. Values: `"import"`. |
| `customer_id` | Optional | string | ID of the customer the funding is attributed to. Required for `external_payment` and `flint_manual_payment`; optional for `import`. minLength: `1`. maxLength: `255`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `external_reference_id` | Required | string | Your reference for the payment or import record that funded this value, such as a POS sale ID. Required; 1 to 255 characters. minLength: `1`. maxLength: `255`. Example: `"warehouse-1842"`. |
| `order_id` | Optional | string | ID of the order that funded the value. Required for `flint_manual_payment` and `store_credit`; not accepted for `external_payment` or `import`. minLength: `1`. maxLength: `255`. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `order_manual_payment_id` | Optional | string | ID of the manual payment on the order that funded the value. Required for `flint_manual_payment`. minLength: `1`. maxLength: `255`. Example: `"omp_01KEZF7C007J18203RBJKB9TYE"`. Response only. |
| `payment_intent_id` | Optional | string | The original payment for flint_payment or store_credit value. For standalone paid funding, use a captured payment intent without an order_id. Order-linked payments fund purchased cards or store credit through their order. minLength: `1`. maxLength: `255`. Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. |
| `refund_id` | Optional | string | Refund that issued this value. Present only when funding_source_type is store_credit. minLength: `1`. Example: `"ref_01KEZF7C003DTD59WKYHEXYQ1K"`. Response only. |

### ImportGiftCardFunding.source variant 1: `funding_source_type` = `"import"`

oneOf with funding_source_type: "import": The `import` variant of `GiftCardFundingSource`..

- Condition: not (present(`order_manual_payment_id`)).
- Condition: not (at least one(present(`payment_intent_id`); present(`order_id`))).

### ImportGiftCardFunding.value_money

The positive USD balance to import. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Required | integer string | Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `1`. minimum: `0`. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `1`. minimum: `0`. |
| `currency` | Required | string | Uses ISO 4217 currency codes. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. Uses ISO 4217 currency codes. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. Values: `"USD"`. |

