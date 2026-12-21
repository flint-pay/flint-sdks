[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePolicyRollingInput

Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `hold_days` | Required | integer | Number of days each new amount is scheduled to stay in reserve under the rolling policy. Format: `int32`. minimum: `3`. maximum: `180`. |
| `percent` | Required | integer | Whole percentage of each eligible payment set aside under the rolling policy. Format: `int32`. minimum: `1`. maximum: `100`. multipleOf: `0.0001`. |
| `type` | Required | string | How the reserve is funded. Values: `"rolling"`. |

