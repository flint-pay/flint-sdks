[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardPreviewEntry

The result for one active reward.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `can_apply` | Required | boolean | Whether the customer can apply the reward now. |
| `decline_reason` | Required | string or null | Why the reward cannot be applied. Null when it can be applied. Values: `"insufficient_points"`, `"not_eligible"`, `"already_applied"`, `"reward_limit_reached"`, `"not_offered"`, `"not_enrolled"`, `null`. |
| `description` | Required | string or null | Catalog description. Null when the merchant has not provided one. |
| `discount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) or null | The discount this reward would apply. Null when the reward cannot be applied. `discount_money`: [declared alternatives](../models/LoyaltyRewardPreviewEntry.md#loyaltyrewardpreviewentrydiscount_money). |
| `loyalty_reward_id` | Required | string | The reward being evaluated. pattern: `^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyr_01KEZF7C00GZKT1QDMQAHRE08N"`. |
| `name` | Required | string | The reward name shown to the customer. |
| `points_cost` | Required | integer | Points the reward costs. Format: `int64`. |

### LoyaltyRewardPreviewEntry.discount_money

The discount this reward would apply. Null when the reward cannot be applied.

Field definitions: [shared fields](PromotionRuleValue.md#promotionrulevalue).

### LoyaltyRewardPreviewEntry.discount_money variant 1

anyOf MoneyValue: Monetary amount represented as integer minor units plus an ISO 4217 currency code..

- Required: `amount`, `currency`.

### LoyaltyRewardPreviewEntry.discount_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The discount this reward would apply. Null when the reward cannot be applied. 

