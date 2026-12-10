[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyItemEarningRulePreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Optional | ([PromotionRuleGroupPreviousAttributes](../models/PromotionRuleGroupPreviousAttributes.md#promotionrulegrouppreviousattributes) or null) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. |
| `item_rules` | Optional | [PromotionRuleGroupPreviousAttributes](../models/PromotionRuleGroupPreviousAttributes.md#promotionrulegrouppreviousattributes) or null | Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. |
| `loyalty_earning_rule_id` | Optional | string or null | The owned rule ID. Omit on update to add a new rule. `loyalty_earning_rule_id`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesloyalty_earning_rule_id). |
| `name` | Optional | string or null | Name shown to buyers. Null when the rule has no name. `name`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesname). |
| `points` | Optional | integer or null | Number of points earned each time this rule awards points. `points`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributespoints). |
| `schedule` | Optional | [PromotionSchedulePreviousAttributes](../models/PromotionSchedulePreviousAttributes.md#promotionschedulepreviousattributes) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule). |
| `type` | Optional | string or null | Selects how the rule earns points. Values: `"item"`. `type`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-3type). |

### LoyaltyItemEarningRulePreviousAttributes.loyalty_earning_rule_id

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.loyalty_earning_rule_id](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesloyalty_earning_rule_id).

### LoyaltyItemEarningRulePreviousAttributes.name

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.name](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesname).

### LoyaltyItemEarningRulePreviousAttributes.points

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.points](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributespoints).

### LoyaltyItemEarningRulePreviousAttributes.schedule

Declared alternatives: [LoyaltyEarningRulePreviousAttributes.schedule](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule).

### LoyaltyItemEarningRulePreviousAttributes.type

Declared alternatives: [LoyaltyEarningRulePreviousAttributes variant 3.type](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-3type).

