[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePolicyFixedInput

Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code. The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `amount_money`: [field definitions](../models/BalanceReservePolicyInput.md#balancereservepolicyinputamount_money). |
| `release_at` | Required | string | The fixed policy's scheduled release instant in UTC. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `type` | Required | string | How the reserve is funded. Values: `"fixed"`. |

### BalanceReservePolicyFixedInput.amount_money

Field definitions: [BalanceReservePolicyInput.amount_money](../models/BalanceReservePolicyInput.md#balancereservepolicyinputamount_money).

