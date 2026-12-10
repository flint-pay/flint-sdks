[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardRefRequestInput

Identifies the loyalty reward to apply.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_reward_id` | Required | string | The reward to apply. minLength: `1`. pattern: `^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyr_01KEZF7C00GZKT1QDMQAHRE08N"`. |

