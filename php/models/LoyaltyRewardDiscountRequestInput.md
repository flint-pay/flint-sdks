[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardDiscountRequestInput

Replaced as a whole: send every field you want to keep. If you omit discount_class, the new deal uses order. Omitted or null eligibility_rules leaves the deal open to all qualifying items or orders.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `application_method` | Required | [LoyaltyRewardApplicationMethodRequestInput](../models/LoyaltyRewardApplicationMethodRequestInput.md#loyaltyrewardapplicationmethodrequestinput) | The complete discount effect to apply. A reward's discount effect. The type selects the fields required to calculate it. |
| `discount_class` | Optional | string | What the deal discounts. The default is order. Default: `"order"`. Values: `"order"`, `"line_item"`, `"service_charge"`. |
| `eligibility_rules` | Optional | [PromotionRuleGroupRequestInput](../models/PromotionRuleGroupRequestInput.md#promotionrulegrouprequestinput) or null | Conditions for applying the deal. Send null to clear all eligibility conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyRewardDiscountRequestInput.md#loyaltyrewarddiscountrequestinputeligibility_rules). |

### LoyaltyRewardDiscountRequestInput.eligibility_rules

Conditions for applying the deal. Send null to clear all eligibility conditions.

Field definitions: [shared fields](LoyaltyEarningRuleCreateRequestInput.md#loyaltyearningrulecreaterequestinput-variant-1eligibility_rules).

### LoyaltyRewardDiscountRequestInput.eligibility_rules variant 1

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyRewardDiscountRequestInput.eligibility_rules variant 2

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyRewardDiscountRequestInput.eligibility_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Conditions for applying the deal. Send null to clear all eligibility conditions. 

