[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEarningRuleUpdateRequest

An earning rule whose type determines what earns points.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Conditional | [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. `eligibility_rules`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules). |
| `item_rules` | Conditional | Varies by condition | Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. `item_rules`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1item_rules). |
| `loyalty_earning_rule_id` | Optional | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Optional | string or null | Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Optional | [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequestschedule). |
| `spend_money` | Conditional | object | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [field definitions](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1spend_money). |
| `type` | Required | string | Selects how the rule earns points. |

### LoyaltyEarningRuleUpdateRequest variant 1: `type` = `"spend"`

oneOf with type: "spend": The `spend` variant of `LoyaltyEarningRuleUpdateInput`..

- Required: `spend_money`.
- Optional: `eligibility_rules`, `item_rules`.
- Constraints for `item_rules`: [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest) or null.
- Constraints for `type`: Values: `"spend"`.

### LoyaltyEarningRuleUpdateRequest variant 2: `type` = `"order"`

oneOf with type: "order": The `order` variant of `LoyaltyEarningRuleUpdateInput`..

- Optional: `eligibility_rules`.
- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"order"`.

### LoyaltyEarningRuleUpdateRequest variant 3: `type` = `"item"`

oneOf with type: "item": The `item` variant of `LoyaltyEarningRuleUpdateInput`..

- Required: `item_rules`.
- Optional: `eligibility_rules`.
- Undeclared: `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroupRequest](../models/PromotionRuleGroupRequest.md#promotionrulegrouprequest).
- Constraints for `type`: Values: `"item"`.

### LoyaltyEarningRuleUpdateRequest variant 4: `type` = `"enrollment"`

oneOf with type: "enrollment": The `enrollment` variant of `LoyaltyEarningRuleUpdateInput`..

- Undeclared: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"enrollment"`.

### LoyaltyEarningRuleUpdateRequest variant 1.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules).

### LoyaltyEarningRuleUpdateRequest variant 1.item_rules

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.item_rules](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1item_rules).

### LoyaltyEarningRuleUpdateRequest.schedule

Declared alternatives: [LoyaltyEarningRuleCreateRequest.schedule](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequestschedule).

### LoyaltyEarningRuleUpdateRequest variant 1.spend_money

Field definitions: [BuyerLoyaltyEarningRule variant 1.spend_money](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningrule-variant-1spend_money).

### LoyaltyEarningRuleUpdateRequest variant 2.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules).

### LoyaltyEarningRuleUpdateRequest variant 3.eligibility_rules

Declared alternatives: [LoyaltyEarningRuleCreateRequest variant 1.eligibility_rules](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequest-variant-1eligibility_rules).

