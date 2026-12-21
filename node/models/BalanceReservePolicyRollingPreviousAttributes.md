[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePolicyRollingPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `hold_days` | Optional | integer or null | Number of days each new amount is scheduled to stay in reserve under the rolling policy. `hold_days`: [declared alternatives](../models/BalanceReservePolicyPreviousAttributes.md#balancereservepolicypreviousattributeshold_days). |
| `percent` | Optional | integer or null | Whole percentage of each eligible payment set aside under the rolling policy. `percent`: [declared alternatives](../models/BalanceReservePolicyPreviousAttributes.md#balancereservepolicypreviousattributespercent). |
| `type` | Optional | string or null | How the reserve is funded. Values: `"rolling"`. `type`: [declared alternatives](../models/BalanceReservePolicyRollingPreviousAttributes.md#balancereservepolicyrollingpreviousattributestype). |

### BalanceReservePolicyRollingPreviousAttributes.hold_days

Declared alternatives: [BalanceReservePolicyPreviousAttributes.hold_days](../models/BalanceReservePolicyPreviousAttributes.md#balancereservepolicypreviousattributeshold_days).

### BalanceReservePolicyRollingPreviousAttributes.percent

Declared alternatives: [BalanceReservePolicyPreviousAttributes.percent](../models/BalanceReservePolicyPreviousAttributes.md#balancereservepolicypreviousattributespercent).

### BalanceReservePolicyRollingPreviousAttributes.type

### BalanceReservePolicyRollingPreviousAttributes.type variant 1

anyOf variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"rolling"`.

### BalanceReservePolicyRollingPreviousAttributes.type variant 2

anyOf variant 2.

- Value shape: null. How the reserve is funded. 

