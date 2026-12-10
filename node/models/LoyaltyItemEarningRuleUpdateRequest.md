[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyItemEarningRuleUpdateRequest

The `item` variant of `LoyaltyEarningRuleUpdateInput`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Optional | [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. `eligibility_rules`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules). |
| `item_rules` | Required | [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest) | Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups. |
| `loyalty_earning_rule_id` | Optional | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Optional | string or null | Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Optional | [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequestschedule). |
| `type` | Required | string | Selects how the rule earns points. Values: `"item"`. |

### LoyaltyItemEarningRuleUpdateRequest.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules).

### LoyaltyItemEarningRuleUpdateRequest.schedule

Declared alternatives: [LoyaltyEarningRuleCreateRequest.schedule](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequestschedule).

