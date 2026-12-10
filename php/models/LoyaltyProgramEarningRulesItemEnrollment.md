[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyProgramEarningRulesItemEnrollment

An earning rule whose type determines what earns points.

The `enrollment` variant of `LoyaltyEarningRule`.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_earning_rule_id` | Required | string | The owned rule ID. Omit on update to add a new rule. minLength: `1`. pattern: `^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. |
| `name` | Required | string or null | Name shown to buyers. Null when the rule has no name. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Required | [LoyaltyEarningSchedule](../models/LoyaltyEarningSchedule.md#loyaltyearningschedule) or null | When the rule applies. Null when there is no schedule. |
| `type` | Required | string | Selects how the rule earns points. Values: `"enrollment"`. |

