[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyOrderEarningRule

The `order` variant of `LoyaltyEarningRule`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Required | [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyEarningRule.md#loyaltyearningrule-variant-1eligibility_rules). |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningruleschedule). |
| `type` | Required | string | Selects how the rule earns points. Values: `"order"`. |

### LoyaltyOrderEarningRule.eligibility_rules

Declared alternatives: [LoyaltyEarningRule variant 1.eligibility_rules](../models/LoyaltyEarningRule.md#loyaltyearningrule-variant-1eligibility_rules).

### LoyaltyOrderEarningRule.schedule

Declared alternatives: [BuyerLoyaltyEarningRule.schedule](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningruleschedule).

