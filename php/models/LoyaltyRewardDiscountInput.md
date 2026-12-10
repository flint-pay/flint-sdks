[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardDiscountInput

The discount buyers receive when they redeem a reward.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `application_method` | Required | [LoyaltyRewardApplicationMethodInput](../models/LoyaltyRewardApplicationMethodInput.md#loyaltyrewardapplicationmethodinput) | How the discount is calculated. A reward's discount effect. The type selects the fields required to calculate it. |
| `discount_class` | Required | string | Whether the deal discounts the order, line items, or service charges. Values: `"order"`, `"line_item"`, `"service_charge"`. |
| `eligibility_rules` | Required | [PromotionRuleGroupInput](../models/PromotionRuleGroupInput.md#promotionrulegroupinput) or null | Conditions for applying the deal. Null when there are no additional conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyRewardDiscountInput.md#loyaltyrewarddiscountinputeligibility_rules). |

### LoyaltyRewardDiscountInput.eligibility_rules

Conditions for applying the deal. Null when there are no additional conditions.

Field definitions: [shared fields](BuyerLoyaltyEarningRuleInput.md#buyerloyaltyearningruleinput-variant-1item_rules).

### LoyaltyRewardDiscountInput.eligibility_rules variant 1

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyRewardDiscountInput.eligibility_rules variant 2

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyRewardDiscountInput.eligibility_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Conditions for applying the deal. Null when there are no additional conditions. 

