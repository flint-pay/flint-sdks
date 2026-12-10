[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyOrderEarningRuleInput

The `order` variant of `LoyaltyEarningRule`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Required | [PromotionRuleGroupInput](../models/PromotionRuleGroupInput.md#promotionrulegroupinput) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyEarningRuleInput.md#loyaltyearningruleinput-variant-1eligibility_rules). |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [LoyaltyEarningScheduleInput](../models/LoyaltyEarningScheduleInput.md#loyaltyearningscheduleinput) or null | When the rule applies. Null when there is no schedule. |
| `type` | Required | string | Selects how the rule earns points. Values: `"order"`. |

### LoyaltyOrderEarningRuleInput.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleInput variant 1.eligibility_rules](../models/LoyaltyEarningRuleInput.md#loyaltyearningruleinput-variant-1eligibility_rules).

