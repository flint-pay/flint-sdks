[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardDiscountRequest

Replaced as a whole: send every field you want to keep. If you omit discount_class, the new deal uses order. Omitted or null eligibility_rules leaves the deal open to all qualifying items or orders.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `application_method` | Required | [LoyaltyRewardApplicationMethodRequest](../models/LoyaltyRewardApplicationMethodRequest.md#loyaltyrewardapplicationmethodrequest) | The complete discount effect to apply. A reward's discount effect. The type selects the fields required to calculate it. |
| `discount_class` | Optional | string | What the deal discounts. The default is order. Default: `"order"`. Values: `"order"`, `"line_item"`, `"service_charge"`. |
| `eligibility_rules` | Optional | [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest) or null | Conditions for applying the deal. Send null to clear all eligibility conditions. `eligibility_rules`: [declared alternatives](../models/LoyaltyRewardDiscountRequest.md#loyaltyrewarddiscountrequesteligibility_rules). |

### LoyaltyRewardDiscountRequest.eligibility_rules

Conditions for applying the deal. Send null to clear all eligibility conditions.

Field definitions: [shared fields](LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules).

### LoyaltyRewardDiscountRequest.eligibility_rules variant 1

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf All.

- Required: `all`.
- Undeclared: `any`.

### LoyaltyRewardDiscountRequest.eligibility_rules variant 2

anyOf PromotionRuleGroupRequest: A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups.; oneOf Any.

- Required: `any`.
- Undeclared: `all`.

### LoyaltyRewardDiscountRequest.eligibility_rules variant 3

anyOf variant 2.

- Undeclared: `all`, `any`.
- Value shape: null. Conditions for applying the deal. Send null to clear all eligibility conditions. 

### LoyaltyRewardDiscountRequest.eligibility_rules variant 1.all[]

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all).

### LoyaltyRewardDiscountRequest.eligibility_rules variant 2.any[]

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules variant 1.all[]](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules-variant-1all).

