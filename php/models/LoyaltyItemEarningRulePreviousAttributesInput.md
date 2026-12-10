[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyItemEarningRulePreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Optional | ([PromotionRuleGroupPreviousAttributesInput](../models/PromotionRuleGroupPreviousAttributesInput.md#promotionrulegrouppreviousattributesinput) or null) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. |
| `item_rules` | Optional | [PromotionRuleGroupPreviousAttributesInput](../models/PromotionRuleGroupPreviousAttributesInput.md#promotionrulegrouppreviousattributesinput) or null | Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. |
| `loyalty_earning_rule_id` | Optional | string or null | The owned rule ID. Omit on update to add a new rule. `loyalty_earning_rule_id`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputloyalty_earning_rule_id). |
| `name` | Optional | string or null | Name shown to buyers. Null when the rule has no name. `name`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputname). |
| `points` | Optional | integer or null | Number of points earned each time this rule awards points. `points`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputpoints). |
| `schedule` | Optional | [LoyaltyEarningSchedulePreviousAttributesInput](../models/LoyaltyEarningSchedulePreviousAttributesInput.md#loyaltyearningschedulepreviousattributesinput) or null | When the rule applies. Null when there is no schedule. |
| `type` | Optional | string or null | Selects how the rule earns points. Values: `"item"`. `type`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinput-variant-3type). |

### LoyaltyItemEarningRulePreviousAttributesInput.loyalty_earning_rule_id

Declared alternatives: [LoyaltyEarningRulePreviousAttributesInput.loyalty_earning_rule_id](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputloyalty_earning_rule_id).

### LoyaltyItemEarningRulePreviousAttributesInput.name

Declared alternatives: [LoyaltyEarningRulePreviousAttributesInput.name](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputname).

### LoyaltyItemEarningRulePreviousAttributesInput.points

Declared alternatives: [LoyaltyEarningRulePreviousAttributesInput.points](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputpoints).

### LoyaltyItemEarningRulePreviousAttributesInput.type

Declared alternatives: [LoyaltyEarningRulePreviousAttributesInput variant 3.type](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinput-variant-3type).

