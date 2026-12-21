[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReserveRelease

An amount scheduled for release from the Flint-managed reserve.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `release_at` | Required | string | Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Format: `date-time`. |
| `scheduled_amount_money` | Required | [BalanceReserveReleaseScheduledAmountMoney](../models/BalanceReserveReleaseScheduledAmountMoney.md#balancereservereleasescheduledamountmoney) | Amount scheduled for release at this instant. Monetary amount represented as integer minor units plus an ISO 4217 currency code. Amount scheduled for release at this instant. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |

