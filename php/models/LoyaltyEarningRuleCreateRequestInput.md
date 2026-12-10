[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEarningRuleCreateRequestInput

An earning rule whose type determines what earns points.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Conditional | [PromotionRuleGroupRequestInput](../models/PromotionRuleGroupRequestInput.md#promotionrulegrouprequestinput) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. `eligibility_rules`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequestInput.md#loyaltyearningrulecreaterequestinput-variant-1eligibility_rules). |
| `item_rules` | Conditional | Varies by condition | Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. `item_rules`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequestInput.md#loyaltyearningrulecreaterequestinput-variant-1item_rules). |
| `name` | Optional | string or null | Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Optional | [LoyaltyEarningScheduleRequestInput](../models/LoyaltyEarningScheduleRequestInput.md#loyaltyearningschedulerequestinput) or null | When the rule applies. Null when there is no schedule. |
| `spend_money` | Conditional | object | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [field definitions](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1spend_money). |
| `type` | Required | string | Selects how the rule earns points. |

### LoyaltyEarningRuleCreateRequestInput variant 1: `type` = `"spend"`

oneOf with type: "spend": The `spend` variant of `LoyaltyEarningRuleCreateInput`..

- Required: `spend_money`.
- Optional: `eligibility_rules`, `item_rules`.
- Constraints for `item_rules`: [PromotionRuleGroupRequestInput](../models/PromotionRuleGroupRequestInput.md#promotionrulegrouprequestinput) or null.
- Constraints for `type`: Values: `"spend"`.

### LoyaltyEarningRuleCreateRequestInput variant 2: `type` = `"order"`

oneOf with type: "order": The `order` variant of `LoyaltyEarningRuleCreateInput`..

- Optional: `eligibility_rules`.
- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"order"`.

### LoyaltyEarningRuleCreateRequestInput variant 3: `type` = `"item"`

oneOf with type: "item": The `item` variant of `LoyaltyEarningRuleCreateInput`..

- Required: `item_rules`.
- Optional: `eligibility_rules`.
- Undeclared: `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroupRequestInput](../models/PromotionRuleGroupRequestInput.md#promotionrulegrouprequestinput).
- Constraints for `type`: Values: `"item"`.

### LoyaltyEarningRuleCreateRequestInput variant 4: `type` = `"enrollment"`

oneOf with type: "enrollment": The `enrollment` variant of `LoyaltyEarningRuleCreateInput`..

- Undeclared: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"enrollment"`.

### LoyaltyEarningRuleCreateRequestInput variant 1.eligibility_rules

Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `all` | Conditional | Array of ([PromotionRuleRequestInput](../models/PromotionRuleRequestInput.md#promotionrulerequestinput) or [PromotionRuleGroupRequestInput](../models/PromotionRuleGroupRequestInput.md#promotionrulegrouprequestinput)) | Rules and nested groups that must all match. minItems: `1`. |
| `any` | Conditional | Array of ([PromotionRuleRequestInput](../models/PromotionRuleRequestInput.md#promotionrulerequestinput) or [PromotionRuleGroupRequestInput](../models/PromotionRuleGroupRequestInput.md#promotionrulegrouprequestinput)) | Rules and nested groups of which at least one must match. minItems: `1`. |

### LoyaltyEarningRuleCreateRequestInput variant 1.eligibility_rules variant 1

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyEarningRuleCreateRequestInput variant 1.eligibility_rules variant 2

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyEarningRuleCreateRequestInput variant 1.eligibility_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. 

### LoyaltyEarningRuleCreateRequestInput variant 1.item_rules

Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.

Field definitions: [shared fields](#loyaltyearningrulecreaterequestinput-variant-1eligibility_rules).

### LoyaltyEarningRuleCreateRequestInput variant 1.item_rules variant 1

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyEarningRuleCreateRequestInput variant 1.item_rules variant 2

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyEarningRuleCreateRequestInput variant 1.item_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. 

### LoyaltyEarningRuleCreateRequestInput variant 1.spend_money

Field definitions: [BuyerLoyaltyEarningRuleInput variant 1.spend_money](../models/BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1spend_money).

### LoyaltyEarningRuleCreateRequestInput variant 2.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleCreateRequestInput variant 1.eligibility_rules](../models/LoyaltyEarningRuleCreateRequestInput.md#loyaltyearningrulecreaterequestinput-variant-1eligibility_rules).

### LoyaltyEarningRuleCreateRequestInput variant 3.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleCreateRequestInput variant 1.eligibility_rules](../models/LoyaltyEarningRuleCreateRequestInput.md#loyaltyearningrulecreaterequestinput-variant-1eligibility_rules).

