[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerLoyaltySpendEarningRuleInput

The `spend` variant of `BuyerLoyaltyEarningRule`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `item_rules` | Required | [PromotionRuleGroupInput](../models/PromotionRuleGroupInput.md#promotionrulegroupinput) or null | Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions. `item_rules`: [declared alternatives](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1item_rules). |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [LoyaltyEarningScheduleInput](../models/LoyaltyEarningScheduleInput.md#loyaltyearningscheduleinput) or null | When the rule applies. Null when there is no schedule. |
| `spend_money` | Required | object | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [field definitions](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1spend_money). |
| `type` | Required | string | Selects how the rule earns points. Values: `"spend"`. |

### BuyerLoyaltySpendEarningRuleInput.item_rules

Declared alternatives: [BuyerLoyaltyEarningRuleInput variant 1.item_rules](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1item_rules).

### BuyerLoyaltySpendEarningRuleInput.spend_money

Field definitions: [BuyerLoyaltyEarningRuleInput variant 1.spend_money](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1spend_money).

