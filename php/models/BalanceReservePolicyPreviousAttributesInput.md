[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePolicyPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | object and [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The positive amount specified by the fixed reserve policy. `amount_money`: [declared alternatives](../models/BalanceReservePolicyFixedPreviousAttributesInput.md#balancereservepolicyfixedpreviousattributesinputamount_money). |
| `hold_days` | Optional | integer or null | Number of days each new amount is scheduled to stay in reserve under the rolling policy. `hold_days`: [declared alternatives](../models/BalanceReservePolicyPreviousAttributesInput.md#balancereservepolicypreviousattributesinputhold_days). |
| `percent` | Optional | integer or null | Whole percentage of each eligible payment set aside under the rolling policy. `percent`: [declared alternatives](../models/BalanceReservePolicyPreviousAttributesInput.md#balancereservepolicypreviousattributesinputpercent). |
| `release_at` | Optional | string or null | The fixed policy's scheduled release instant in UTC. `release_at`: [declared alternatives](../models/BalanceReservePolicyFixedPreviousAttributesInput.md#balancereservepolicyfixedpreviousattributesinputrelease_at). |
| `type` | Optional | (string or null) | How the reserve is funded. Values: `"fixed"`, `"rolling"`. `type`: [declared alternatives](../models/BalanceReservePolicyPreviousAttributesInput.md#balancereservepolicypreviousattributesinput-variant-1type), [declared alternatives](../models/BalanceReservePolicyPreviousAttributesInput.md#balancereservepolicypreviousattributesinput-variant-2type). |

### BalanceReservePolicyPreviousAttributesInput variant 1: `type` = `"fixed"`

anyOf BalanceReservePolicyFixedPreviousAttributes.

- Constraints for `type`: Values: `"fixed"`.

### BalanceReservePolicyPreviousAttributesInput variant 2: `type` = `"rolling"`

anyOf BalanceReservePolicyRollingPreviousAttributes.

- Constraints for `type`: Values: `"rolling"`.

### BalanceReservePolicyPreviousAttributesInput.amount_money

Declared alternatives: [BalanceReservePolicyFixedPreviousAttributesInput.amount_money](../models/BalanceReservePolicyFixedPreviousAttributesInput.md#balancereservepolicyfixedpreviousattributesinputamount_money).

### BalanceReservePolicyPreviousAttributesInput.hold_days

### BalanceReservePolicyPreviousAttributesInput.hold_days variant 1

anyOf variant 1: Number of days each new amount is scheduled to stay in reserve under the rolling policy..

- Value shape: integer. Number of days each new amount is scheduled to stay in reserve under the rolling policy. Number of days each new amount is scheduled to stay in reserve under the rolling policy. Format: `int32`. minimum: `3`. maximum: `180`. 

### BalanceReservePolicyPreviousAttributesInput.hold_days variant 2

anyOf variant 2.

- Value shape: null. Number of days each new amount is scheduled to stay in reserve under the rolling policy. 

### BalanceReservePolicyPreviousAttributesInput.percent

### BalanceReservePolicyPreviousAttributesInput.percent variant 1

anyOf variant 1: Whole percentage of each eligible payment set aside under the rolling policy..

- Value shape: integer. Whole percentage of each eligible payment set aside under the rolling policy. Whole percentage of each eligible payment set aside under the rolling policy. Format: `int32`. minimum: `1`. maximum: `100`. multipleOf: `0.0001`. 

### BalanceReservePolicyPreviousAttributesInput.percent variant 2

anyOf variant 2.

- Value shape: null. Whole percentage of each eligible payment set aside under the rolling policy. 

### BalanceReservePolicyPreviousAttributesInput.release_at

Declared alternatives: [BalanceReservePolicyFixedPreviousAttributesInput.release_at](../models/BalanceReservePolicyFixedPreviousAttributesInput.md#balancereservepolicyfixedpreviousattributesinputrelease_at).

### BalanceReservePolicyPreviousAttributesInput variant 1.type

### BalanceReservePolicyPreviousAttributesInput variant 1.type variant 1

anyOf group 1 variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"fixed"`, `"rolling"`.

### BalanceReservePolicyPreviousAttributesInput variant 1.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. How the reserve is funded. 

### BalanceReservePolicyPreviousAttributesInput variant 1.type variant 3

anyOf group 2 variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"fixed"`.

### BalanceReservePolicyPreviousAttributesInput variant 2.type

### BalanceReservePolicyPreviousAttributesInput variant 2.type variant 1

anyOf group 1 variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"fixed"`, `"rolling"`.

### BalanceReservePolicyPreviousAttributesInput variant 2.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. How the reserve is funded. 

### BalanceReservePolicyPreviousAttributesInput variant 2.type variant 3

anyOf group 2 variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"rolling"`.

