[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyItemEarningRule

The `item` variant of `LoyaltyEarningRule`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Required | [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyEarningRule.md#loyaltyearningrule-variant-1eligibility_rules). |
| `item_rules` | Required | [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup) | Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups. |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningruleschedule). |
| `type` | Required | string | Selects how the rule earns points. Values: `"item"`. |

### LoyaltyItemEarningRule.eligibility_rules

Declared alternatives: [LoyaltyEarningRule variant 1.eligibility_rules](../models/LoyaltyEarningRule.md#loyaltyearningrule-variant-1eligibility_rules).

### LoyaltyItemEarningRule.schedule

Declared alternatives: [BuyerLoyaltyEarningRule.schedule](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningruleschedule).

