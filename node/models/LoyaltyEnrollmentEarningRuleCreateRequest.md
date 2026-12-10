[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEnrollmentEarningRuleCreateRequest

The `enrollment` variant of `LoyaltyEarningRuleCreateInput`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | string or null | Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Optional | [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule) or null | When the rule applies. Null when there is no schedule. `schedule`: [declared alternatives](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequestschedule). |
| `type` | Required | string | Selects how the rule earns points. Values: `"enrollment"`. |

### LoyaltyEnrollmentEarningRuleCreateRequest.schedule

Declared alternatives: [LoyaltyEarningRuleCreateRequest.schedule](../models/LoyaltyEarningRuleCreateRequest.md#loyaltyearningrulecreaterequestschedule).

