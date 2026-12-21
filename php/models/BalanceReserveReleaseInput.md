[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReserveReleaseInput

An amount scheduled for release from the Flint-managed reserve.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `release_at` | Required | string | Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `scheduled_amount_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Amount scheduled for release at this instant. Monetary amount represented as integer minor units plus an ISO 4217 currency code. Amount scheduled for release at this instant. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `scheduled_amount_money`: [field definitions](../models/BalanceReserveReleaseInput.md#balancereservereleaseinputscheduled_amount_money). |

### BalanceReserveReleaseInput.scheduled_amount_money

Amount scheduled for release at this instant. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](BalanceReservePolicyRollingAmountMoney.md#balancereservepolicyrollingamountmoney).

