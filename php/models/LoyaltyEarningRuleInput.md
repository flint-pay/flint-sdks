[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEarningRuleInput

An earning rule whose type determines what earns points.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Conditional | [PromotionRuleGroupInput](../models/PromotionRuleGroupInput.md#promotionrulegroupinput) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyEarningRuleInput.md#loyaltyearningruleinput-variant-1eligibility_rules). |
| `item_rules` | Conditional | Varies by condition | `item_rules`: [declared alternatives](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1item_rules). |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [LoyaltyEarningScheduleInput](../models/LoyaltyEarningScheduleInput.md#loyaltyearningscheduleinput) or null | When the rule applies. Null when there is no schedule. |
| `spend_money` | Conditional | object | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [field definitions](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1spend_money). |
| `type` | Required | string | Selects how the rule earns points. |

### LoyaltyEarningRuleInput variant 1: `type` = `"spend"`

oneOf with type: "spend": The `spend` variant of `LoyaltyEarningRule`..

- Required: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroupInput](../models/PromotionRuleGroupInput.md#promotionrulegroupinput) or null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.
- Constraints for `type`: Values: `"spend"`.

### LoyaltyEarningRuleInput variant 2: `type` = `"order"`

oneOf with type: "order": The `order` variant of `LoyaltyEarningRule`..

- Required: `eligibility_rules`.
- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"order"`.

### LoyaltyEarningRuleInput variant 3: `type` = `"item"`

oneOf with type: "item": The `item` variant of `LoyaltyEarningRule`..

- Required: `eligibility_rules`, `item_rules`.
- Undeclared: `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroupInput](../models/PromotionRuleGroupInput.md#promotionrulegroupinput). Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
- Constraints for `type`: Values: `"item"`.

### LoyaltyEarningRuleInput variant 4: `type` = `"enrollment"`

oneOf with type: "enrollment": The `enrollment` variant of `LoyaltyEarningRule`..

- Undeclared: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"enrollment"`.

### LoyaltyEarningRuleInput variant 1.eligibility_rules

Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions.

Field definitions: [shared fields](BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1item_rules).

### LoyaltyEarningRuleInput variant 1.eligibility_rules variant 1

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyEarningRuleInput variant 1.eligibility_rules variant 2

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyEarningRuleInput variant 1.eligibility_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. 

### LoyaltyEarningRuleInput variant 1.item_rules

Declared alternatives: [BuyerLoyaltyEarningRuleInput variant 1.item_rules](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1item_rules).

### LoyaltyEarningRuleInput variant 1.spend_money

Field definitions: [BuyerLoyaltyEarningRuleInput variant 1.spend_money](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1spend_money).

### LoyaltyEarningRuleInput variant 2.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleInput variant 1.eligibility_rules](../models/LoyaltyEarningRuleInput.md#loyaltyearningruleinput-variant-1eligibility_rules).

### LoyaltyEarningRuleInput variant 3.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleInput variant 1.eligibility_rules](../models/LoyaltyEarningRuleInput.md#loyaltyearningruleinput-variant-1eligibility_rules).

