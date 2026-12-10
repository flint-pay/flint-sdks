[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardPreviewEntryInput

The result for one active reward.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `can_apply` | Required | boolean | Whether the customer can apply the reward now. |
| `decline_reason` | Required | string or null | Why the reward cannot be applied. Null when it can be applied. Values: `"insufficient_points"`, `"not_eligible"`, `"already_applied"`, `"reward_limit_reached"`, `"not_offered"`, `"not_enrolled"`, `null`. |
| `description` | Required | string or null | Catalog description. Null when the merchant has not provided one. |
| `discount_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) or null | The discount this reward would apply. Null when the reward cannot be applied. |
| `loyalty_reward_id` | Required | string | The reward being evaluated. pattern: `^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyr_01KEZF7C00GZKT1QDMQAHRE08N"`. |
| `name` | Required | string | The reward name shown to the customer. |
| `points_cost` | Required | integer | Points the reward costs. Format: `int64`. |

