[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerLoyaltyEarningRuleInput

The earning rule details visible to buyers.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `item_rules` | Conditional | Varies by condition | `item_rules`: [declared alternatives](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1item_rules). |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [LoyaltyEarningScheduleInput](../models/LoyaltyEarningScheduleInput.md#loyaltyearningscheduleinput) or null | When the rule applies. Null when there is no schedule. |
| `spend_money` | Conditional | object | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [field definitions](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1spend_money). |
| `type` | Required | string | Selects how the rule earns points. |

### BuyerLoyaltyEarningRuleInput variant 1: `type` = `"spend"`

oneOf with type: "spend": The `spend` variant of `BuyerLoyaltyEarningRule`..

- Required: `item_rules`, `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroupInput](../models/PromotionRuleGroupInput.md#promotionrulegroupinput) or null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.
- Constraints for `type`: Values: `"spend"`.

### BuyerLoyaltyEarningRuleInput variant 2: `type` = `"order"`

oneOf with type: "order": The `order` variant of `BuyerLoyaltyEarningRule`..

- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"order"`.

### BuyerLoyaltyEarningRuleInput variant 3: `type` = `"item"`

oneOf with type: "item": The `item` variant of `BuyerLoyaltyEarningRule`..

- Required: `item_rules`.
- Undeclared: `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroupInput](../models/PromotionRuleGroupInput.md#promotionrulegroupinput). Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
- Constraints for `type`: Values: `"item"`.

### BuyerLoyaltyEarningRuleInput variant 4: `type` = `"enrollment"`

oneOf with type: "enrollment": The `enrollment` variant of `BuyerLoyaltyEarningRule`..

- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"enrollment"`.

### BuyerLoyaltyEarningRuleInput variant 1.item_rules

Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `all` | Conditional | Array of ([PromotionRuleInput](../models/PromotionRuleInput.md#promotionruleinput) or [PromotionRuleGroupInput](../models/PromotionRuleGroupInput.md#promotionrulegroupinput)) | Rules and nested groups that must all match. minItems: `1`. |
| `any` | Conditional | Array of ([PromotionRuleInput](../models/PromotionRuleInput.md#promotionruleinput) or [PromotionRuleGroupInput](../models/PromotionRuleGroupInput.md#promotionrulegroupinput)) | Rules and nested groups of which at least one must match. minItems: `1`. |

### BuyerLoyaltyEarningRuleInput variant 1.item_rules variant 1

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### BuyerLoyaltyEarningRuleInput variant 1.item_rules variant 2

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### BuyerLoyaltyEarningRuleInput variant 1.item_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions. 

### BuyerLoyaltyEarningRuleInput variant 1.spend_money

Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points.

Field definitions: [shared fields](LoyaltyProgramEarningRulesItemSpendSpendMoney.md#loyaltyprogramearningrulesitemspendspendmoney).

