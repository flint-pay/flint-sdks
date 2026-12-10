[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltySpendEarningRule

The `spend` variant of `LoyaltyEarningRule`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Required | [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyEarningRule.md#loyaltyearningrule-variant-1eligibility_rules). |
| `item_rules` | Required | [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup) or null | Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions. `item_rules`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules). |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningruleschedule). |
| `spend_money` | Required | object | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [field definitions](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1spend_money). |
| `type` | Required | string | Selects how the rule earns points. Values: `"spend"`. |

### LoyaltySpendEarningRule.eligibility_rules

Declared alternatives: [LoyaltyEarningRule variant 1.eligibility_rules](../models/LoyaltyEarningRule.md#loyaltyearningrule-variant-1eligibility_rules).

### LoyaltySpendEarningRule.item_rules

Declared alternatives: [BuyerLoyaltyEarningRule variant 1.item_rules](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules).

### LoyaltySpendEarningRule.schedule

Declared alternatives: [BuyerLoyaltyEarningRule.schedule](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningruleschedule).

### LoyaltySpendEarningRule.spend_money

Field definitions: [BuyerLoyaltyEarningRule variant 1.spend_money](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1spend_money).

