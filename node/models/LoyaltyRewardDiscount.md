[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardDiscount

The discount buyers receive when they redeem a reward.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `application_method` | Required | [LoyaltyRewardApplicationMethod](../models/LoyaltyRewardApplicationMethod.md#loyaltyrewardapplicationmethod) | How the discount is calculated. A reward's discount effect. The type selects the fields required to calculate it. |
| `discount_class` | Required | string | Whether the deal discounts the order, line items, or service charges. Values: `"order"`, `"line_item"`, `"service_charge"`. |
| `eligibility_rules` | Required | [PromotionRuleGroup](../models/PromotionRuleGroup.md#promotionrulegroup) or null | Conditions for applying the deal. Null when there are no additional conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyRewardDiscount.md#loyaltyrewarddiscounteligibility_rules). |

### LoyaltyRewardDiscount.eligibility_rules

Conditions for applying the deal. Null when there are no additional conditions.

Field definitions: [shared fields](BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules).

### LoyaltyRewardDiscount.eligibility_rules variant 1

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyRewardDiscount.eligibility_rules variant 2

anyOf PromotionRuleGroup: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyRewardDiscount.eligibility_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Conditions for applying the deal. Null when there are no additional conditions. 

### LoyaltyRewardDiscount.eligibility_rules variant 1.all[]

Declared alternatives: [BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[]](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all).

### LoyaltyRewardDiscount.eligibility_rules variant 2.any[]

Declared alternatives: [BuyerLoyaltyEarningRule variant 1.item_rules variant 1.all[]](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1item_rules-variant-1all).

