[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltySpendEarningRulePreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Optional | ([PromotionRuleGroupPreviousAttributes](../models/PromotionRuleGroupPreviousAttributes.md#promotionrulegrouppreviousattributes) or null) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. |
| `item_rules` | Optional | ([PromotionRuleGroupPreviousAttributes](../models/PromotionRuleGroupPreviousAttributes.md#promotionrulegrouppreviousattributes) or null) or null | Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions. |
| `loyalty_earning_rule_id` | Optional | string or null | The owned rule ID. Omit on update to add a new rule. `loyalty_earning_rule_id`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesloyalty_earning_rule_id). |
| `name` | Optional | string or null | Name shown to buyers. Null when the rule has no name. `name`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesname). |
| `points` | Optional | integer or null | Number of points earned each time this rule awards points. `points`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributespoints). |
| `schedule` | Optional | [PromotionSchedulePreviousAttributes](../models/PromotionSchedulePreviousAttributes.md#promotionschedulepreviousattributes) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule). |
| `spend_money` | Optional | Alternative shapes (see declared variants) | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-1spend_money). |
| `type` | Optional | string or null | Selects how the rule earns points. Values: `"spend"`. `type`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-1type). |

### LoyaltySpendEarningRulePreviousAttributes.loyalty_earning_rule_id

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.loyalty_earning_rule_id](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesloyalty_earning_rule_id).

### LoyaltySpendEarningRulePreviousAttributes.name

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.name](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesname).

### LoyaltySpendEarningRulePreviousAttributes.points

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.points](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributespoints).

### LoyaltySpendEarningRulePreviousAttributes.schedule

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.schedule](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule).

### LoyaltySpendEarningRulePreviousAttributes.spend_money

Declared alternatives: [LoyaltyEarningRulePreviousAttributes variant 1.spend_money](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-1spend_money).

### LoyaltySpendEarningRulePreviousAttributes.type

Declared alternatives: [LoyaltyEarningRulePreviousAttributes variant 1.type](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-1type).

