[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `explanation` | Optional | string or null | Flint's explanation to the merchant for the reserve. `explanation`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributesexplanation). |
| `policy` | Optional | [BalanceReservePolicyPreviousAttributes](../models/BalanceReservePolicyPreviousAttributes.md#balancereservepolicypreviousattributes) or null | The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release. |
| `reserved_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The portion of reserve_money held under this Flint-managed reserve. `reserved_money`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributesreserved_money). |
| `scheduled_releases` | Optional | Array of [BalanceReserveReleasePreviousAttributes](../models/BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributes) or null | Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. `scheduled_releases`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributesscheduled_releases). |

### BalanceReservePreviousAttributes.explanation

### BalanceReservePreviousAttributes.explanation variant 1

anyOf variant 1: Flint's explanation to the merchant for the reserve..

- Value shape: string. Flint's explanation to the merchant for the reserve. 

### BalanceReservePreviousAttributes.explanation variant 2

anyOf variant 2.

- Value shape: null. Flint's explanation to the merchant for the reserve. 

### BalanceReservePreviousAttributes.reserved_money

The portion of reserve_money held under this Flint-managed reserve.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### BalanceReservePreviousAttributes.reserved_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### BalanceReservePreviousAttributes.reserved_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The portion of reserve_money held under this Flint-managed reserve. 

### BalanceReservePreviousAttributes.reserved_money variant 1.amount

### BalanceReservePreviousAttributes.reserved_money variant 1.amount variant 1

anyOf variant 1: Amount in the currency's minor unit, such as cents for USD..

- Value shape: integer string. Amount in the currency's minor unit, such as cents for USD. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `0`. 

### BalanceReservePreviousAttributes.reserved_money variant 1.amount variant 2

anyOf variant 2.

- Value shape: null. Amount in the currency's minor unit, such as cents for USD. 

### BalanceReservePreviousAttributes.reserved_money variant 1.currency

Declared alternatives: [BalanceReservePolicyFixedPreviousAttributes.amount_money variant 1.currency](../models/BalanceReservePolicyFixedPreviousAttributes.md#balancereservepolicyfixedpreviousattributesamount_money-variant-1currency).

### BalanceReservePreviousAttributes.scheduled_releases

### BalanceReservePreviousAttributes.scheduled_releases variant 1

anyOf variant 1: Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled..

- Value shape: Array of [BalanceReserveReleasePreviousAttributes](../models/BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributes). Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. 

### BalanceReservePreviousAttributes.scheduled_releases variant 2

anyOf variant 2.

- Value shape: null. Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. 

