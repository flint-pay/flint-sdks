[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PromotionAmountOffMethodPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allocation` | Optional | string or null | How the effect is applied across the matched items or charges. each applies the effect to every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items discounts 30 USD, each capped at the item price), and a percent_off is taken from each item. across applies the effect once to the matched set as a whole: a fixed amount_off is the whole amount one time (10 USD off the group total, not prorated per item), and a percent_off is taken from the combined subtotal. For percent_off the two produce the same total and differ only in how the discount is attributed to individual line items; for amount_off they differ by the number of matched items, so set it deliberately. Defaults to each for line_item and service_charge promotions and across for order promotions. max_discounted_quantity requires each. Values: `"each"`, `"across"`. `allocation`: [declared alternatives](../models/LoyaltyRewardAmountOffMethodPreviousAttributes.md#loyaltyrewardamountoffmethodpreviousattributesallocation). |
| `amount_off_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Positive fixed discount in the primary currency. allocation determines whether it applies to each matched item or once across the matched set. `amount_off_money`: [declared alternatives](../models/LoyaltyRewardAmountOffMethodPreviousAttributes.md#loyaltyrewardamountoffmethodpreviousattributesamount_off_money). |
| `calculation_basis` | Optional | string or null | What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. Values: `"subtotal_pre_tax"`, `"subtotal_post_tax"`. `calculation_basis`: [declared alternatives](../models/LoyaltyRewardAmountOffMethodPreviousAttributes.md#loyaltyrewardamountoffmethodpreviousattributescalculation_basis). |
| `currency_options` | Optional | Map of [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Alternative positive fixed discounts, keyed by currency code. Each Money currency must match its key. `currency_options`: [declared alternatives](../models/LoyaltyRewardAmountOffMethodPreviousAttributes.md#loyaltyrewardamountoffmethodpreviousattributescurrency_options). |
| `discounted_item_rules` | Optional | [PromotionRuleGroupPreviousAttributes](../models/PromotionRuleGroupPreviousAttributes.md#promotionrulegrouppreviousattributes) or null | Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field. |
| `recurrence` | Optional | [PromotionRecurrencePreviousAttributes](../models/PromotionRecurrencePreviousAttributes.md#promotionrecurrencepreviousattributes) or null | Optional recurrence for subscription payments: once applies to the first charged payment, repeating applies for period_count charged payments, and forever applies to every payment. One-time orders apply the promotion once. |
| `type` | Optional | string or null | Selects the amount_off discount effect and its allowed fields. Values: `"amount_off"`. `type`: [declared alternatives](../models/LoyaltyRewardAmountOffMethodPreviousAttributes.md#loyaltyrewardamountoffmethodpreviousattributestype). |

### PromotionAmountOffMethodPreviousAttributes.allocation

Declared alternatives: [LoyaltyRewardAmountOffMethodPreviousAttributes.allocation](../models/LoyaltyRewardAmountOffMethodPreviousAttributes.md#loyaltyrewardamountoffmethodpreviousattributesallocation).

### PromotionAmountOffMethodPreviousAttributes.amount_off_money

Declared alternatives: [LoyaltyRewardAmountOffMethodPreviousAttributes.amount_off_money](../models/LoyaltyRewardAmountOffMethodPreviousAttributes.md#loyaltyrewardamountoffmethodpreviousattributesamount_off_money).

### PromotionAmountOffMethodPreviousAttributes.calculation_basis

Declared alternatives: [LoyaltyRewardAmountOffMethodPreviousAttributes.calculation_basis](../models/LoyaltyRewardAmountOffMethodPreviousAttributes.md#loyaltyrewardamountoffmethodpreviousattributescalculation_basis).

### PromotionAmountOffMethodPreviousAttributes.currency_options

Declared alternatives: [LoyaltyRewardAmountOffMethodPreviousAttributes.currency_options](../models/LoyaltyRewardAmountOffMethodPreviousAttributes.md#loyaltyrewardamountoffmethodpreviousattributescurrency_options).

### PromotionAmountOffMethodPreviousAttributes.type

Declared alternatives: [LoyaltyRewardAmountOffMethodPreviousAttributes.type](../models/LoyaltyRewardAmountOffMethodPreviousAttributes.md#loyaltyrewardamountoffmethodpreviousattributestype).

