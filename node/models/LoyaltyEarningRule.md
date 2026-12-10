[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEarningRule

An earning rule whose type determines what earns points.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Conditional | [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyEarningRule.md#loyaltyearningrule-variant-1eligibility_rules). |
| `item_rules` | Conditional | Varies by condition | `item_rules`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules). |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningruleschedule). |
| `spend_money` | Conditional | object | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [field definitions](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1spend_money). |
| `type` | Required | string | Selects how the rule earns points. |

### LoyaltyEarningRule variant 1: `type` = `"spend"`

oneOf with type: "spend": The `spend` variant of `LoyaltyEarningRule`..

- Required: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup) or null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.
- Constraints for `type`: Values: `"spend"`.

### LoyaltyEarningRule variant 2: `type` = `"order"`

oneOf with type: "order": The `order` variant of `LoyaltyEarningRule`..

- Required: `eligibility_rules`.
- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"order"`.

### LoyaltyEarningRule variant 3: `type` = `"item"`

oneOf with type: "item": The `item` variant of `LoyaltyEarningRule`..

- Required: `eligibility_rules`, `item_rules`.
- Undeclared: `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup). Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
- Constraints for `type`: Values: `"item"`.

### LoyaltyEarningRule variant 4: `type` = `"enrollment"`

oneOf with type: "enrollment": The `enrollment` variant of `LoyaltyEarningRule`..

- Undeclared: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"enrollment"`.

### LoyaltyEarningRule variant 1.eligibility_rules

Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions.

Field definitions: [shared fields](BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules).

### LoyaltyEarningRule variant 1.eligibility_rules variant 1

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyEarningRule variant 1.eligibility_rules variant 2

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyEarningRule variant 1.eligibility_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. 

### LoyaltyEarningRule variant 1.eligibility_rules variant 1.all[]

Declared alternatives: [BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[]](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all).

### LoyaltyEarningRule variant 1.eligibility_rules variant 2.any[]

Declared alternatives: [BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[]](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all).

### LoyaltyEarningRule variant 1.item_rules

Declared alternatives: [BuyerLoyaltyEarningRule variant 1.item_rules](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules).

### LoyaltyEarningRule.schedule

Declared alternatives: [BuyerLoyaltyEarningRule.schedule](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningruleschedule).

### LoyaltyEarningRule variant 1.spend_money

Field definitions: [BuyerLoyaltyEarningRule variant 1.spend_money](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1spend_money).

### LoyaltyEarningRule variant 2.eligibility_rules

Declared alternatives: [LoyaltyEarningRule variant 1.eligibility_rules](../models/LoyaltyEarningRule.md#loyaltyearningrule-variant-1eligibility_rules).

### LoyaltyEarningRule variant 3.eligibility_rules

Declared alternatives: [LoyaltyEarningRule variant 1.eligibility_rules](../models/LoyaltyEarningRule.md#loyaltyearningrule-variant-1eligibility_rules).

