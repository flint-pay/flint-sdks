[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReserveInput

The Flint-managed reserve for this balance currency.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `explanation` | Required | string | Flint's explanation to the merchant for the reserve. |
| `policy` | Optional | [BalanceReservePolicyInput](../models/BalanceReservePolicyInput.md#balancereservepolicyinput) | The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release. Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held. |
| `reserved_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The portion of reserve_money held under this Flint-managed reserve. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `scheduled_releases` | Required | Array of [BalanceReserveReleaseInput](../models/BalanceReserveReleaseInput.md#balancereservereleaseinput) | Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. |

