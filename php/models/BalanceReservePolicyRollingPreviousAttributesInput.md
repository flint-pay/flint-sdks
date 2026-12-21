[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePolicyRollingPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `hold_days` | Optional | integer or null | Number of days each new amount is scheduled to stay in reserve under the rolling policy. `hold_days`: [declared alternatives](../models/BalanceReservePolicyPreviousAttributesInput.md#balancereservepolicypreviousattributesinputhold_days). |
| `percent` | Optional | integer or null | Whole percentage of each eligible payment set aside under the rolling policy. `percent`: [declared alternatives](../models/BalanceReservePolicyPreviousAttributesInput.md#balancereservepolicypreviousattributesinputpercent). |
| `type` | Optional | string or null | How the reserve is funded. Values: `"rolling"`. `type`: [declared alternatives](../models/BalanceReservePolicyRollingPreviousAttributesInput.md#balancereservepolicyrollingpreviousattributesinputtype). |

### BalanceReservePolicyRollingPreviousAttributesInput.hold_days

Declared alternatives: [BalanceReservePolicyPreviousAttributesInput.hold_days](../models/BalanceReservePolicyPreviousAttributesInput.md#balancereservepolicypreviousattributesinputhold_days).

### BalanceReservePolicyRollingPreviousAttributesInput.percent

Declared alternatives: [BalanceReservePolicyPreviousAttributesInput.percent](../models/BalanceReservePolicyPreviousAttributesInput.md#balancereservepolicypreviousattributesinputpercent).

### BalanceReservePolicyRollingPreviousAttributesInput.type

### BalanceReservePolicyRollingPreviousAttributesInput.type variant 1

anyOf variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"rolling"`.

### BalanceReservePolicyRollingPreviousAttributesInput.type variant 2

anyOf variant 2.

- Value shape: null. How the reserve is funded. 

