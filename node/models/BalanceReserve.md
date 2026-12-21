[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReserve

The Flint-managed reserve for this balance currency.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `explanation` | Required | string | Flint's explanation to the merchant for the reserve. |
| `policy` | Optional | [BalanceReservePolicy](../models/BalanceReservePolicy.md#balancereservepolicy) | The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release. Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held. |
| `reserved_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The portion of reserve_money held under this Flint-managed reserve. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `reserved_money`: [field definitions](../models/BalanceReserve.md#balancereservereserved_money). |
| `scheduled_releases` | Required | Array of [BalanceReserveRelease](../models/BalanceReserveRelease.md#balancereserverelease) | Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. |

### BalanceReserve.reserved_money

The portion of reserve_money held under this Flint-managed reserve. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

