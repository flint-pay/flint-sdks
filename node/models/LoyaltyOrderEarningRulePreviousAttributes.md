[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyOrderEarningRulePreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Optional | ([PromotionRuleGroupPreviousAttributes](../models/PromotionRuleGroupPreviousAttributes.md#promotionrulegrouppreviousattributes) or null) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. |
| `loyalty_earning_rule_id` | Optional | string or null | The owned rule ID. Omit on update to add a new rule. `loyalty_earning_rule_id`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesloyalty_earning_rule_id). |
| `name` | Optional | string or null | Name shown to buyers. Null when the rule has no name. `name`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesname). |
| `points` | Optional | integer or null | Number of points earned each time this rule awards points. `points`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributespoints). |
| `schedule` | Optional | [PromotionSchedulePreviousAttributes](../models/PromotionSchedulePreviousAttributes.md#promotionschedulepreviousattributes) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule). |
| `type` | Optional | string or null | Selects how the rule earns points. Values: `"order"`. `type`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-2type). |

### LoyaltyOrderEarningRulePreviousAttributes.loyalty_earning_rule_id

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.loyalty_earning_rule_id](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesloyalty_earning_rule_id).

### LoyaltyOrderEarningRulePreviousAttributes.name

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.name](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesname).

### LoyaltyOrderEarningRulePreviousAttributes.points

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.points](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributespoints).

### LoyaltyOrderEarningRulePreviousAttributes.schedule

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.schedule](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule).

### LoyaltyOrderEarningRulePreviousAttributes.type

Declared alternatives: [LoyaltyEarningRulePreviousAttributes variant 2.type](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-2type).

