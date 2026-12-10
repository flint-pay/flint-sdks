[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEarningRulePreviousAttributesInput

An earning rule whose type determines what earns points.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Conditional | ([PromotionRuleGroupPreviousAttributesInput](../models/PromotionRuleGroupPreviousAttributesInput.md#promotionrulegrouppreviousattributesinput) or null) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. |
| `item_rules` | Conditional | Varies by condition |  |
| `loyalty_earning_rule_id` | Optional | string or null | The owned rule ID. Omit on update to add a new rule. `loyalty_earning_rule_id`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputloyalty_earning_rule_id). |
| `name` | Optional | string or null | Name shown to buyers. Null when the rule has no name. `name`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputname). |
| `points` | Optional | integer or null | Number of points earned each time this rule awards points. `points`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinputpoints). |
| `schedule` | Optional | [LoyaltyEarningSchedulePreviousAttributesInput](../models/LoyaltyEarningSchedulePreviousAttributesInput.md#loyaltyearningschedulepreviousattributesinput) or null | When the rule applies. Null when there is no schedule. |
| `spend_money` | Conditional | Alternative shapes (see declared variants) | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinput-variant-1spend_money). |
| `type` | Optional | string or null | Selects how the rule earns points. `type`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinput-variant-1type), [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinput-variant-2type), [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinput-variant-3type), [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinput-variant-4type). |

### LoyaltyEarningRulePreviousAttributesInput variant 1: `type` = `"spend"`

anyOf LoyaltySpendEarningRulePreviousAttributes.

- Optional: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `item_rules`: ([PromotionRuleGroupPreviousAttributesInput](../models/PromotionRuleGroupPreviousAttributesInput.md#promotionrulegrouppreviousattributesinput) or null) or null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.
- Constraints for `type`: Values: `"spend"`.

### LoyaltyEarningRulePreviousAttributesInput variant 2: `type` = `"order"`

anyOf LoyaltyOrderEarningRulePreviousAttributes.

- Optional: `eligibility_rules`.
- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"order"`.

### LoyaltyEarningRulePreviousAttributesInput variant 3: `type` = `"item"`

anyOf LoyaltyItemEarningRulePreviousAttributes.

- Optional: `eligibility_rules`, `item_rules`.
- Undeclared: `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroupPreviousAttributesInput](../models/PromotionRuleGroupPreviousAttributesInput.md#promotionrulegrouppreviousattributesinput) or null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
- Constraints for `type`: Values: `"item"`.

### LoyaltyEarningRulePreviousAttributesInput variant 4: `type` = `"enrollment"`

anyOf LoyaltyEnrollmentEarningRulePreviousAttributes.

- Undeclared: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"enrollment"`.

### LoyaltyEarningRulePreviousAttributesInput.loyalty_earning_rule_id

### LoyaltyEarningRulePreviousAttributesInput.loyalty_earning_rule_id variant 1

anyOf variant 1: The owned rule ID. Omit on update to add a new rule..

- Value shape: string. The owned rule ID. Omit on update to add a new rule. The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. 

### LoyaltyEarningRulePreviousAttributesInput.loyalty_earning_rule_id variant 2

anyOf variant 2.

- Value shape: null. The owned rule ID. Omit on update to add a new rule. 

### LoyaltyEarningRulePreviousAttributesInput.name

### LoyaltyEarningRulePreviousAttributesInput.name variant 1

anyOf variant 1: Name shown to buyers. Null when the rule has no name..

- Value shape: string. Name shown to buyers. Null when the rule has no name. Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. 

### LoyaltyEarningRulePreviousAttributesInput.name variant 2

anyOf variant 2.

- Value shape: null. Name shown to buyers. Null when the rule has no name. 

### LoyaltyEarningRulePreviousAttributesInput.points

### LoyaltyEarningRulePreviousAttributesInput.points variant 1

anyOf variant 1: Number of points earned each time this rule awards points..

- Value shape: integer. Number of points earned each time this rule awards points. Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. 

### LoyaltyEarningRulePreviousAttributesInput.points variant 2

anyOf variant 2.

- Value shape: null. Number of points earned each time this rule awards points. 

### LoyaltyEarningRulePreviousAttributesInput variant 1.spend_money

Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Conditional | integer string or null | Amount in cents required to earn one increment of points. `amount`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinput-variant-1spend_money-variant-1amount). |
| `currency` | Conditional | string or null | Uses ISO 4217 currency codes. Values: `"USD"`. `currency`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributesInput.md#loyaltyearningrulepreviousattributesinput-variant-1spend_money-variant-1currency). |

### LoyaltyEarningRulePreviousAttributesInput variant 1.spend_money variant 1: `currency` = `"USD"`

anyOf variant 1.

- Optional: `amount`, `currency`.

### LoyaltyEarningRulePreviousAttributesInput variant 1.spend_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. 

### LoyaltyEarningRulePreviousAttributesInput variant 1.spend_money variant 1.amount

### LoyaltyEarningRulePreviousAttributesInput variant 1.spend_money variant 1.amount variant 1

anyOf variant 1: Amount in cents required to earn one increment of points..

- Value shape: integer string. Amount in cents required to earn one increment of points. Amount in cents required to earn one increment of points. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `1`. 

### LoyaltyEarningRulePreviousAttributesInput variant 1.spend_money variant 1.amount variant 2

anyOf variant 2.

- Value shape: null. Amount in cents required to earn one increment of points. 

### LoyaltyEarningRulePreviousAttributesInput variant 1.spend_money variant 1.currency

### LoyaltyEarningRulePreviousAttributesInput variant 1.spend_money variant 1.currency variant 1

anyOf variant 1: Uses ISO 4217 currency codes..

- Value shape: string. Uses ISO 4217 currency codes. Values: `"USD"`.

### LoyaltyEarningRulePreviousAttributesInput variant 1.spend_money variant 1.currency variant 2

anyOf variant 2.

- Value shape: null. Uses ISO 4217 currency codes. 

### LoyaltyEarningRulePreviousAttributesInput variant 1.type

### LoyaltyEarningRulePreviousAttributesInput variant 1.type variant 1

anyOf variant 1: Selects how the rule earns points..

- Value shape: string. Selects how the rule earns points. Values: `"spend"`.

### LoyaltyEarningRulePreviousAttributesInput variant 1.type variant 2

anyOf variant 2.

- Value shape: null. Selects how the rule earns points. 

### LoyaltyEarningRulePreviousAttributesInput variant 2.type

### LoyaltyEarningRulePreviousAttributesInput variant 2.type variant 1

anyOf variant 1: Selects how the rule earns points..

- Value shape: string. Selects how the rule earns points. Values: `"order"`.

### LoyaltyEarningRulePreviousAttributesInput variant 2.type variant 2

anyOf variant 2.

- Value shape: null. Selects how the rule earns points. 

### LoyaltyEarningRulePreviousAttributesInput variant 3.type

### LoyaltyEarningRulePreviousAttributesInput variant 3.type variant 1

anyOf variant 1: Selects how the rule earns points..

- Value shape: string. Selects how the rule earns points. Values: `"item"`.

### LoyaltyEarningRulePreviousAttributesInput variant 3.type variant 2

anyOf variant 2.

- Value shape: null. Selects how the rule earns points. 

### LoyaltyEarningRulePreviousAttributesInput variant 4.type

### LoyaltyEarningRulePreviousAttributesInput variant 4.type variant 1

anyOf variant 1: Selects how the rule earns points..

- Value shape: string. Selects how the rule earns points. Values: `"enrollment"`.

### LoyaltyEarningRulePreviousAttributesInput variant 4.type variant 2

anyOf variant 2.

- Value shape: null. Selects how the rule earns points. 

