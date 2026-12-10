[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEarningRulePreviousAttributes

An earning rule whose type determines what earns points.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `eligibility_rules` | Conditional | ([PromotionRuleGroupPreviousAttributes](../models/PromotionRuleGroupPreviousAttributes.md#promotionrulegrouppreviousattributes) or null) or null | Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. |
| `item_rules` | Conditional | Varies by condition |  |
| `loyalty_earning_rule_id` | Optional | string or null | The owned rule ID. Omit on update to add a new rule. `loyalty_earning_rule_id`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesloyalty_earning_rule_id). |
| `name` | Optional | string or null | Name shown to buyers. Null when the rule has no name. `name`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesname). |
| `points` | Optional | integer or null | Number of points earned each time this rule awards points. `points`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributespoints). |
| `schedule` | Optional | [PromotionSchedulePreviousAttributes](../models/PromotionSchedulePreviousAttributes.md#promotionschedulepreviousattributes) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule). |
| `spend_money` | Conditional | Alternative shapes (see declared variants) | Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. `spend_money`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-1spend_money). |
| `type` | Optional | string or null | Selects how the rule earns points. `type`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-1type), [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-2type), [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-3type), [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-4type). |

### LoyaltyEarningRulePreviousAttributes variant 1: `type` = `"spend"`

anyOf LoyaltySpendEarningRulePreviousAttributes.

- Optional: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `item_rules`: ([PromotionRuleGroupPreviousAttributes](../models/PromotionRuleGroupPreviousAttributes.md#promotionrulegrouppreviousattributes) or null) or null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.
- Constraints for `type`: Values: `"spend"`.

### LoyaltyEarningRulePreviousAttributes variant 2: `type` = `"order"`

anyOf LoyaltyOrderEarningRulePreviousAttributes.

- Optional: `eligibility_rules`.
- Undeclared: `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"order"`.

### LoyaltyEarningRulePreviousAttributes variant 3: `type` = `"item"`

anyOf LoyaltyItemEarningRulePreviousAttributes.

- Optional: `eligibility_rules`, `item_rules`.
- Undeclared: `spend_money`.
- Constraints for `item_rules`: [PromotionRuleGroupPreviousAttributes](../models/PromotionRuleGroupPreviousAttributes.md#promotionrulegrouppreviousattributes) or null. Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
- Constraints for `type`: Values: `"item"`.

### LoyaltyEarningRulePreviousAttributes variant 4: `type` = `"enrollment"`

anyOf LoyaltyEnrollmentEarningRulePreviousAttributes.

- Undeclared: `eligibility_rules`, `item_rules`, `spend_money`.
- Constraints for `type`: Values: `"enrollment"`.

### LoyaltyEarningRulePreviousAttributes.loyalty_earning_rule_id

### LoyaltyEarningRulePreviousAttributes.loyalty_earning_rule_id variant 1

anyOf variant 1: The owned rule ID. Omit on update to add a new rule..

- Value shape: string. The owned rule ID. Omit on update to add a new rule. The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. 

### LoyaltyEarningRulePreviousAttributes.loyalty_earning_rule_id variant 2

anyOf variant 2.

- Value shape: null. The owned rule ID. Omit on update to add a new rule. 

### LoyaltyEarningRulePreviousAttributes.name

### LoyaltyEarningRulePreviousAttributes.name variant 1

anyOf variant 1: Name shown to buyers. Null when the rule has no name..

- Value shape: string. Name shown to buyers. Null when the rule has no name. Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. 

### LoyaltyEarningRulePreviousAttributes.name variant 2

anyOf variant 2.

- Value shape: null. Name shown to buyers. Null when the rule has no name. 

### LoyaltyEarningRulePreviousAttributes.points

### LoyaltyEarningRulePreviousAttributes.points variant 1

anyOf variant 1: Number of points earned each time this rule awards points..

- Value shape: integer. Number of points earned each time this rule awards points. Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. 

### LoyaltyEarningRulePreviousAttributes.points variant 2

anyOf variant 2.

- Value shape: null. Number of points earned each time this rule awards points. 

### LoyaltyEarningRulePreviousAttributes.schedule

When the rule applies. Null when there is no schedule.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `ends_at` | Conditional | string or null | Time when the rule stops applying. Omit for no end time. `ends_at`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule-variant-1ends_at). |
| `starts_at` | Conditional | string or null | Earliest time the rule applies. Omit for no start time. `starts_at`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule-variant-1starts_at). |
| `timezone` | Conditional | string or null | IANA timezone used for display. The timestamps are absolute. `timezone`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributesschedule-variant-1timezone). |

### LoyaltyEarningRulePreviousAttributes.schedule variant 1

anyOf LoyaltyEarningSchedulePreviousAttributes.

- Optional: `ends_at`, `starts_at`, `timezone`.

### LoyaltyEarningRulePreviousAttributes.schedule variant 2

anyOf variant 2.

- Undeclared: `ends_at`, `starts_at`, `timezone`.
- Value shape: null. When the rule applies. Null when there is no schedule. 

### LoyaltyEarningRulePreviousAttributes.schedule variant 1.ends_at

### LoyaltyEarningRulePreviousAttributes.schedule variant 1.ends_at variant 1

anyOf variant 1: Time when the rule stops applying. Omit for no end time..

- Value shape: string. Time when the rule stops applying. Omit for no end time. Time when the rule stops applying. Omit for no end time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### LoyaltyEarningRulePreviousAttributes.schedule variant 1.ends_at variant 2

anyOf variant 2.

- Value shape: null. Time when the rule stops applying. Omit for no end time. 

### LoyaltyEarningRulePreviousAttributes.schedule variant 1.starts_at

### LoyaltyEarningRulePreviousAttributes.schedule variant 1.starts_at variant 1

anyOf variant 1: Earliest time the rule applies. Omit for no start time..

- Value shape: string. Earliest time the rule applies. Omit for no start time. Earliest time the rule applies. Omit for no start time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### LoyaltyEarningRulePreviousAttributes.schedule variant 1.starts_at variant 2

anyOf variant 2.

- Value shape: null. Earliest time the rule applies. Omit for no start time. 

### LoyaltyEarningRulePreviousAttributes.schedule variant 1.timezone

### LoyaltyEarningRulePreviousAttributes.schedule variant 1.timezone variant 1

anyOf variant 1: IANA timezone used for display. The timestamps are absolute..

- Value shape: string. IANA timezone used for display. The timestamps are absolute. IANA timezone used for display. The timestamps are absolute. minLength: `1`. maxLength: `255`. 

### LoyaltyEarningRulePreviousAttributes.schedule variant 1.timezone variant 2

anyOf variant 2.

- Value shape: null. IANA timezone used for display. The timestamps are absolute. 

### LoyaltyEarningRulePreviousAttributes variant 1.spend_money

Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Conditional | integer string or null | Amount in cents required to earn one increment of points. `amount`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-1spend_money-variant-1amount). |
| `currency` | Conditional | string or null | Uses ISO 4217 currency codes. Values: `"USD"`. `currency`: [declared alternatives](../models/LoyaltyEarningRulePreviousAttributes.md#loyaltyearningrulepreviousattributes-variant-1spend_money-variant-1currency). |

### LoyaltyEarningRulePreviousAttributes variant 1.spend_money variant 1: `currency` = `"USD"`

anyOf variant 1.

- Optional: `amount`, `currency`.

### LoyaltyEarningRulePreviousAttributes variant 1.spend_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. 

### LoyaltyEarningRulePreviousAttributes variant 1.spend_money variant 1.amount

### LoyaltyEarningRulePreviousAttributes variant 1.spend_money variant 1.amount variant 1

anyOf variant 1: Amount in cents required to earn one increment of points..

- Value shape: integer string. Amount in cents required to earn one increment of points. Amount in cents required to earn one increment of points. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `1`. 

### LoyaltyEarningRulePreviousAttributes variant 1.spend_money variant 1.amount variant 2

anyOf variant 2.

- Value shape: null. Amount in cents required to earn one increment of points. 

### LoyaltyEarningRulePreviousAttributes variant 1.spend_money variant 1.currency

### LoyaltyEarningRulePreviousAttributes variant 1.spend_money variant 1.currency variant 1

anyOf variant 1: Uses ISO 4217 currency codes..

- Value shape: string. Uses ISO 4217 currency codes. Values: `"USD"`.

### LoyaltyEarningRulePreviousAttributes variant 1.spend_money variant 1.currency variant 2

anyOf variant 2.

- Value shape: null. Uses ISO 4217 currency codes. 

### LoyaltyEarningRulePreviousAttributes variant 1.type

### LoyaltyEarningRulePreviousAttributes variant 1.type variant 1

anyOf variant 1: Selects how the rule earns points..

- Value shape: string. Selects how the rule earns points. Values: `"spend"`.

### LoyaltyEarningRulePreviousAttributes variant 1.type variant 2

anyOf variant 2.

- Value shape: null. Selects how the rule earns points. 

### LoyaltyEarningRulePreviousAttributes variant 2.type

### LoyaltyEarningRulePreviousAttributes variant 2.type variant 1

anyOf variant 1: Selects how the rule earns points..

- Value shape: string. Selects how the rule earns points. Values: `"order"`.

### LoyaltyEarningRulePreviousAttributes variant 2.type variant 2

anyOf variant 2.

- Value shape: null. Selects how the rule earns points. 

### LoyaltyEarningRulePreviousAttributes variant 3.type

### LoyaltyEarningRulePreviousAttributes variant 3.type variant 1

anyOf variant 1: Selects how the rule earns points..

- Value shape: string. Selects how the rule earns points. Values: `"item"`.

### LoyaltyEarningRulePreviousAttributes variant 3.type variant 2

anyOf variant 2.

- Value shape: null. Selects how the rule earns points. 

### LoyaltyEarningRulePreviousAttributes variant 4.type

### LoyaltyEarningRulePreviousAttributes variant 4.type variant 1

anyOf variant 1: Selects how the rule earns points..

- Value shape: string. Selects how the rule earns points. Values: `"enrollment"`.

### LoyaltyEarningRulePreviousAttributes variant 4.type variant 2

anyOf variant 2.

- Value shape: null. Selects how the rule earns points. 

