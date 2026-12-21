[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePolicyFixed

Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [BalanceReservePolicyFixedAmountMoney](../models/BalanceReservePolicyFixedAmountMoney.md#balancereservepolicyfixedamountmoney) | The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code. The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `hold_days` | Optional | integer | Number of days each new amount is scheduled to stay in reserve under the rolling policy. Format: `int32`. minimum: `3`. maximum: `180`. |
| `percent` | Optional | integer | Whole percentage of each eligible payment set aside under the rolling policy. Format: `int32`. minimum: `1`. maximum: `100`. multipleOf: `0.0001`. |
| `release_at` | Required | string | The fixed policy's scheduled release instant in UTC. Format: `date-time`. |
| `type` | Required | string | How the reserve is funded. Values: `"fixed"`. |

