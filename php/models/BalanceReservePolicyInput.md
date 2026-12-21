[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePolicyInput

Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Conditional | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code. The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `amount_money`: [field definitions](../models/BalanceReservePolicyInput.md#balancereservepolicyinputamount_money). |
| `hold_days` | Conditional | integer | Number of days each new amount is scheduled to stay in reserve under the rolling policy. Format: `int32`. minimum: `3`. maximum: `180`. |
| `percent` | Conditional | integer | Whole percentage of each eligible payment set aside under the rolling policy. Format: `int32`. minimum: `1`. maximum: `100`. multipleOf: `0.0001`. |
| `release_at` | Conditional | string | The fixed policy's scheduled release instant in UTC. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `type` | Required | string | How the reserve is funded. Values: `"fixed"`, `"rolling"`. |

### BalanceReservePolicyInput variant 1: `type` = `"fixed"`

oneOf with type: "fixed": Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held..

- Required: `amount_money`, `release_at`.
- Optional: `hold_days`, `percent`.
- Constraints for `type`: Values: `"fixed"`.

### BalanceReservePolicyInput variant 2: `type` = `"rolling"`

oneOf with type: "rolling": Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held..

- Required: `hold_days`, `percent`.
- Optional: `amount_money`, `release_at`.
- Constraints for `type`: Values: `"rolling"`.

### BalanceReservePolicyInput.amount_money

The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](BalanceReservePolicyRollingAmountMoney.md#balancereservepolicyrollingamountmoney).

