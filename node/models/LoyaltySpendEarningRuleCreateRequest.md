[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltySpendEarningRuleCreateRequest

The `spend` variant of `LoyaltyEarningRuleCreateInput`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Optional | [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. `eligibility_rules`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules). |
| `item_rules` | Optional | [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest) or null | Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. `item_rules`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1item_rules). |
| `name` | Optional | string or null | Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Optional | [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequestschedule). |
| `spend_money` | Required | object | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [field definitions](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1spend_money). |
| `type` | Required | string | Selects how the rule earns points. Values: `"spend"`. |

### LoyaltySpendEarningRuleCreateRequest.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules).

### LoyaltySpendEarningRuleCreateRequest.item_rules

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.item_rules](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1item_rules).

### LoyaltySpendEarningRuleCreateRequest.schedule

Declared alternatives: [LoyaltyEarningRuleCreateRequest.schedule](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequestschedule).

### LoyaltySpendEarningRuleCreateRequest.spend_money

Field definitions: [BuyerLoyaltyEarningRule variant 1.spend_money](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1spend_money).

