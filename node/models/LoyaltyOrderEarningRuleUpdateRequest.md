[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyOrderEarningRuleUpdateRequest

The `order` variant of `LoyaltyEarningRuleUpdateInput`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Optional | [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. `eligibility_rules`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules). |
| `loyalty_earning_rule_id` | Optional | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Optional | string or null | Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Optional | [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequestschedule). |
| `type` | Required | string | Selects how the rule earns points. Values: `"order"`. |

### LoyaltyOrderEarningRuleUpdateRequest.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules).

### LoyaltyOrderEarningRuleUpdateRequest.schedule

Declared alternatives: [LoyaltyEarningRuleCreateRequest.schedule](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequestschedule).

