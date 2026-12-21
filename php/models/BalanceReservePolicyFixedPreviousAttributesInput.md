[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePolicyFixedPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | object and [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The positive amount specified by the fixed reserve policy. `amount_money`: [declared alternatives](../models/BalanceReservePolicyFixedPreviousAttributesInput.md#balancereservepolicyfixedpreviousattributesinputamount_money). |
| `release_at` | Optional | string or null | The fixed policy's scheduled release instant in UTC. `release_at`: [declared alternatives](../models/BalanceReservePolicyFixedPreviousAttributesInput.md#balancereservepolicyfixedpreviousattributesinputrelease_at). |
| `type` | Optional | string or null | How the reserve is funded. Values: `"fixed"`. `type`: [declared alternatives](../models/BalanceReservePolicyFixedPreviousAttributesInput.md#balancereservepolicyfixedpreviousattributesinputtype). |

### BalanceReservePolicyFixedPreviousAttributesInput.amount_money

The positive amount specified by the fixed reserve policy.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Conditional | (integer string or null) | Amount in the currency's minor unit, such as cents for USD. `amount`: [declared alternatives](../models/BalanceReservePolicyFixedPreviousAttributesInput.md#balancereservepolicyfixedpreviousattributesinputamount_money-variant-1amount). |
| `currency` | Conditional | string or null | Three-letter uppercase ISO 4217 currency code for this amount, such as USD. `currency`: [declared alternatives](../models/BalanceReservePolicyFixedPreviousAttributesInput.md#balancereservepolicyfixedpreviousattributesinputamount_money-variant-1currency). |

### BalanceReservePolicyFixedPreviousAttributesInput.amount_money variant 1

anyOf variant 1.

- Optional: `amount`, `currency`.

### BalanceReservePolicyFixedPreviousAttributesInput.amount_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The positive amount specified by the fixed reserve policy. 

### BalanceReservePolicyFixedPreviousAttributesInput.amount_money variant 1.amount

### BalanceReservePolicyFixedPreviousAttributesInput.amount_money variant 1.amount variant 1

anyOf group 1 variant 1.

- Value shape: integer string. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `1`. 

### BalanceReservePolicyFixedPreviousAttributesInput.amount_money variant 1.amount variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. Amount in the currency's minor unit, such as cents for USD. 

### BalanceReservePolicyFixedPreviousAttributesInput.amount_money variant 1.amount variant 3

anyOf group 2 variant 1: Amount in the currency's minor unit, such as cents for USD..

- Value shape: integer string. Amount in the currency's minor unit, such as cents for USD. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `0`. 

### BalanceReservePolicyFixedPreviousAttributesInput.amount_money variant 1.currency

### BalanceReservePolicyFixedPreviousAttributesInput.amount_money variant 1.currency variant 1

anyOf variant 1: Three-letter uppercase ISO 4217 currency code for this amount, such as USD..

- Value shape: string. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. 

### BalanceReservePolicyFixedPreviousAttributesInput.amount_money variant 1.currency variant 2

anyOf variant 2.

- Value shape: null. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. 

### BalanceReservePolicyFixedPreviousAttributesInput.release_at

### BalanceReservePolicyFixedPreviousAttributesInput.release_at variant 1

anyOf variant 1: The fixed policy's scheduled release instant in UTC..

- Value shape: string. The fixed policy's scheduled release instant in UTC. The fixed policy's scheduled release instant in UTC. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### BalanceReservePolicyFixedPreviousAttributesInput.release_at variant 2

anyOf variant 2.

- Value shape: null. The fixed policy's scheduled release instant in UTC. 

### BalanceReservePolicyFixedPreviousAttributesInput.type

### BalanceReservePolicyFixedPreviousAttributesInput.type variant 1

anyOf variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"fixed"`.

### BalanceReservePolicyFixedPreviousAttributesInput.type variant 2

anyOf variant 2.

- Value shape: null. How the reserve is funded. 

