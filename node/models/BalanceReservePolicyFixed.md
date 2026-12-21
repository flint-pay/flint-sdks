[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePolicyFixed

Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code. The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `amount_money`: [field definitions](../models/BalanceReservePolicy.md#balancereservepolicyamount_money). |
| `release_at` | Required | string | The fixed policy's scheduled release instant in UTC. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `type` | Required | string | How the reserve is funded. Values: `"fixed"`. |

### BalanceReservePolicyFixed.amount_money

Field definitions: [BalanceReservePolicy.amount_money](../models/BalanceReservePolicy.md#balancereservepolicyamount_money).

