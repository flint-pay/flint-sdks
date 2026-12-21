[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `explanation` | Optional | string or null | Flint's explanation to the merchant for the reserve. `explanation`: [declared alternatives](../models/BalanceReservePreviousAttributesInput.md#balancereservepreviousattributesinputexplanation). |
| `policy` | Optional | [BalanceReservePolicyPreviousAttributesInput](../models/BalanceReservePolicyPreviousAttributesInput.md#balancereservepolicypreviousattributesinput) or null | The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release. |
| `reserved_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The portion of reserve_money held under this Flint-managed reserve. |
| `scheduled_releases` | Optional | Array of [BalanceReserveReleasePreviousAttributesInput](../models/BalanceReserveReleasePreviousAttributesInput.md#balancereservereleasepreviousattributesinput) or null | Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. `scheduled_releases`: [declared alternatives](../models/BalanceReservePreviousAttributesInput.md#balancereservepreviousattributesinputscheduled_releases). |

### BalanceReservePreviousAttributesInput.explanation

### BalanceReservePreviousAttributesInput.explanation variant 1

anyOf variant 1: Flint's explanation to the merchant for the reserve..

- Value shape: string. Flint's explanation to the merchant for the reserve. 

### BalanceReservePreviousAttributesInput.explanation variant 2

anyOf variant 2.

- Value shape: null. Flint's explanation to the merchant for the reserve. 

### BalanceReservePreviousAttributesInput.scheduled_releases

### BalanceReservePreviousAttributesInput.scheduled_releases variant 1

anyOf variant 1: Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled..

- Value shape: Array of [BalanceReserveReleasePreviousAttributesInput](../models/BalanceReserveReleasePreviousAttributesInput.md#balancereservereleasepreviousattributesinput). Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. 

### BalanceReservePreviousAttributesInput.scheduled_releases variant 2

anyOf variant 2.

- Value shape: null. Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. 

