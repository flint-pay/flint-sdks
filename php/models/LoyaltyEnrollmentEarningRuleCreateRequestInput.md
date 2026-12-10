[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEnrollmentEarningRuleCreateRequestInput

The `enrollment` variant of `LoyaltyEarningRuleCreateInput`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | string or null | Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `points` | Required | integer | Number of points earned each time this rule awards points. Format: `int64`. minimum: `1`. maximum: `1000000`. |
| `schedule` | Optional | [LoyaltyEarningScheduleRequestInput](../models/LoyaltyEarningScheduleRequestInput.md#loyaltyearningschedulerequestinput) or null | When the rule applies. Null when there is no schedule. |
| `type` | Required | string | Selects how the rule earns points. Values: `"enrollment"`. |

