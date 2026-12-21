[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePolicyPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | object and [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The positive amount specified by the fixed reserve policy. `amount_money`: [declared alternatives](../models/BalanceReservePolicyFixedPreviousAttributes.md#balancereservepolicyfixedpreviousattributesamount_money). |
| `hold_days` | Optional | integer or null | Number of days each new amount is scheduled to stay in reserve under the rolling policy. `hold_days`: [declared alternatives](../models/BalanceReservePolicyPreviousAttributes.md#balancereservepolicypreviousattributeshold_days). |
| `percent` | Optional | integer or null | Whole percentage of each eligible payment set aside under the rolling policy. `percent`: [declared alternatives](../models/BalanceReservePolicyPreviousAttributes.md#balancereservepolicypreviousattributespercent). |
| `release_at` | Optional | string or null | The fixed policy's scheduled release instant in UTC. `release_at`: [declared alternatives](../models/BalanceReservePolicyFixedPreviousAttributes.md#balancereservepolicyfixedpreviousattributesrelease_at). |
| `type` | Optional | (string or null) | How the reserve is funded. Values: `"fixed"`, `"rolling"`. `type`: [declared alternatives](../models/BalanceReservePolicyPreviousAttributes.md#balancereservepolicypreviousattributes-variant-1type), [declared alternatives](../models/BalanceReservePolicyPreviousAttributes.md#balancereservepolicypreviousattributes-variant-2type). |

### BalanceReservePolicyPreviousAttributes variant 1: `type` = `"fixed"`

anyOf BalanceReservePolicyFixedPreviousAttributes.

- Constraints for `type`: Values: `"fixed"`.

### BalanceReservePolicyPreviousAttributes variant 2: `type` = `"rolling"`

anyOf BalanceReservePolicyRollingPreviousAttributes.

- Constraints for `type`: Values: `"rolling"`.

### BalanceReservePolicyPreviousAttributes.amount_money

Declared alternatives: [BalanceReservePolicyFixedPreviousAttributes.amount_money](../models/BalanceReservePolicyFixedPreviousAttributes.md#balancereservepolicyfixedpreviousattributesamount_money).

### BalanceReservePolicyPreviousAttributes.hold_days

### BalanceReservePolicyPreviousAttributes.hold_days variant 1

anyOf variant 1: Number of days each new amount is scheduled to stay in reserve under the rolling policy..

- Value shape: integer. Number of days each new amount is scheduled to stay in reserve under the rolling policy. Number of days each new amount is scheduled to stay in reserve under the rolling policy. Format: `int32`. minimum: `3`. maximum: `180`. 

### BalanceReservePolicyPreviousAttributes.hold_days variant 2

anyOf variant 2.

- Value shape: null. Number of days each new amount is scheduled to stay in reserve under the rolling policy. 

### BalanceReservePolicyPreviousAttributes.percent

### BalanceReservePolicyPreviousAttributes.percent variant 1

anyOf variant 1: Whole percentage of each eligible payment set aside under the rolling policy..

- Value shape: integer. Whole percentage of each eligible payment set aside under the rolling policy. Whole percentage of each eligible payment set aside under the rolling policy. Format: `int32`. minimum: `1`. maximum: `100`. multipleOf: `0.0001`. 

### BalanceReservePolicyPreviousAttributes.percent variant 2

anyOf variant 2.

- Value shape: null. Whole percentage of each eligible payment set aside under the rolling policy. 

### BalanceReservePolicyPreviousAttributes.release_at

Declared alternatives: [BalanceReservePolicyFixedPreviousAttributes.release_at](../models/BalanceReservePolicyFixedPreviousAttributes.md#balancereservepolicyfixedpreviousattributesrelease_at).

### BalanceReservePolicyPreviousAttributes variant 1.type

### BalanceReservePolicyPreviousAttributes variant 1.type variant 1

anyOf group 1 variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"fixed"`, `"rolling"`.

### BalanceReservePolicyPreviousAttributes variant 1.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. How the reserve is funded. 

### BalanceReservePolicyPreviousAttributes variant 1.type variant 3

anyOf group 2 variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"fixed"`.

### BalanceReservePolicyPreviousAttributes variant 2.type

### BalanceReservePolicyPreviousAttributes variant 2.type variant 1

anyOf group 1 variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"fixed"`, `"rolling"`.

### BalanceReservePolicyPreviousAttributes variant 2.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. How the reserve is funded. 

### BalanceReservePolicyPreviousAttributes variant 2.type variant 3

anyOf group 2 variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"rolling"`.

