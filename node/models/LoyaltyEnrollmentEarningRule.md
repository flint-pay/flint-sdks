[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEnrollmentEarningRule

Declared schema BuyerLoyaltyEnrollmentEarningRule: The `enrollment` variant of `BuyerLoyaltyEarningRule`.

Declared schema LoyaltyEnrollmentEarningRule: The `enrollment` variant of `LoyaltyEarningRule`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyer_01KEZF7C00DE33BV27G0AAT1KS"`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningruleschedule). |
| `type` | Required | string | Selects how the rule earns points. Values: `"enrollment"`. |

### LoyaltyEnrollmentEarningRule.schedule

Declared alternatives: [BuyerLoyaltyEarningRule.schedule](../models/BuyerLoyaltyEarningRule.md#buyerloyaltyearningruleschedule).

