[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReservePreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `explanation` | Optional | string or null | Flint's explanation to the merchant for the reserve. `explanation`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributesexplanation). |
| `policy` | Optional | object and Alternative shapes (see declared variants) or null | The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release. `policy`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributespolicy). |
| `reserved_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The portion of reserve_money held under this Flint-managed reserve. |
| `scheduled_releases` | Optional | Array of [BalanceReserveReleasePreviousAttributes](../models/BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributes) or null | Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. `scheduled_releases`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributesscheduled_releases). |

### BalanceReservePreviousAttributes.explanation

### BalanceReservePreviousAttributes.explanation variant 1

anyOf variant 1: Flint's explanation to the merchant for the reserve..

- Value shape: string. Flint's explanation to the merchant for the reserve. 

### BalanceReservePreviousAttributes.explanation variant 2

anyOf variant 2.

- Value shape: null. Flint's explanation to the merchant for the reserve. 

### BalanceReservePreviousAttributes.policy

The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Conditional | object and [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The positive amount specified by the fixed reserve policy. `amount_money`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributespolicy-variant-1amount_money). |
| `hold_days` | Conditional | integer or null | Number of days each new amount is scheduled to stay in reserve under the rolling policy. `hold_days`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributespolicy-variant-1hold_days). |
| `percent` | Conditional | integer or null | Whole percentage of each eligible payment set aside under the rolling policy. `percent`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributespolicy-variant-1percent). |
| `release_at` | Conditional | string or null | The fixed policy's scheduled release instant in UTC. `release_at`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributespolicy-variant-1release_at). |
| `type` | Conditional | (string or null) | How the reserve is funded. Values: `"fixed"`, `"rolling"`. `type`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributespolicy-variant-1type), [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributespolicy-variant-2type). |

### BalanceReservePreviousAttributes.policy variant 1: `type` = `"fixed"`

anyOf BalanceReservePolicyPreviousAttributes; anyOf BalanceReservePolicyFixedPreviousAttributes.

- Optional: `amount_money`, `hold_days`, `percent`, `release_at`, `type`.
- Constraints for `type`: Values: `"fixed"`.

### BalanceReservePreviousAttributes.policy variant 2: `type` = `"rolling"`

anyOf BalanceReservePolicyPreviousAttributes; anyOf BalanceReservePolicyRollingPreviousAttributes.

- Optional: `amount_money`, `hold_days`, `percent`, `release_at`, `type`.
- Constraints for `type`: Values: `"rolling"`.

### BalanceReservePreviousAttributes.policy variant 3

anyOf variant 2.

- Undeclared: `amount_money`, `hold_days`, `percent`, `release_at`, `type`.
- Value shape: null. The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release. 

### BalanceReservePreviousAttributes.policy variant 1.amount_money

The positive amount specified by the fixed reserve policy.

Field definitions: [shared fields](BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributesscheduled_amount_money).

### BalanceReservePreviousAttributes.policy variant 1.amount_money variant 1

anyOf variant 1.

- Optional: `amount`, `currency`.

### BalanceReservePreviousAttributes.policy variant 1.amount_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The positive amount specified by the fixed reserve policy. 

### BalanceReservePreviousAttributes.policy variant 1.amount_money variant 1.amount

Declared alternatives: [BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 1.amount](../models/BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributesscheduled_amount_money-variant-1amount).

### BalanceReservePreviousAttributes.policy variant 1.amount_money variant 1.currency

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.currency](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money-variant-1currency).

### BalanceReservePreviousAttributes.policy variant 1.hold_days

### BalanceReservePreviousAttributes.policy variant 1.hold_days variant 1

anyOf variant 1: Number of days each new amount is scheduled to stay in reserve under the rolling policy..

- Value shape: integer. Number of days each new amount is scheduled to stay in reserve under the rolling policy. Number of days each new amount is scheduled to stay in reserve under the rolling policy. Format: `int32`. minimum: `3`. maximum: `180`. 

### BalanceReservePreviousAttributes.policy variant 1.hold_days variant 2

anyOf variant 2.

- Value shape: null. Number of days each new amount is scheduled to stay in reserve under the rolling policy. 

### BalanceReservePreviousAttributes.policy variant 1.percent

### BalanceReservePreviousAttributes.policy variant 1.percent variant 1

anyOf variant 1: Whole percentage of each eligible payment set aside under the rolling policy..

- Value shape: integer. Whole percentage of each eligible payment set aside under the rolling policy. Whole percentage of each eligible payment set aside under the rolling policy. Format: `int32`. minimum: `1`. maximum: `100`. multipleOf: `0.0001`. 

### BalanceReservePreviousAttributes.policy variant 1.percent variant 2

anyOf variant 2.

- Value shape: null. Whole percentage of each eligible payment set aside under the rolling policy. 

### BalanceReservePreviousAttributes.policy variant 1.release_at

### BalanceReservePreviousAttributes.policy variant 1.release_at variant 1

anyOf variant 1: The fixed policy's scheduled release instant in UTC..

- Value shape: string. The fixed policy's scheduled release instant in UTC. The fixed policy's scheduled release instant in UTC. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### BalanceReservePreviousAttributes.policy variant 1.release_at variant 2

anyOf variant 2.

- Value shape: null. The fixed policy's scheduled release instant in UTC. 

### BalanceReservePreviousAttributes.policy variant 1.type

### BalanceReservePreviousAttributes.policy variant 1.type variant 1

anyOf group 1 variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"fixed"`, `"rolling"`.

### BalanceReservePreviousAttributes.policy variant 1.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. How the reserve is funded. 

### BalanceReservePreviousAttributes.policy variant 1.type variant 3

anyOf group 2 variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"fixed"`.

### BalanceReservePreviousAttributes.policy variant 2.amount_money

Declared alternatives: [BalanceReservePreviousAttributes.policy variant 1.amount_money](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributespolicy-variant-1amount_money).

### BalanceReservePreviousAttributes.policy variant 2.hold_days

Declared alternatives: [BalanceReservePreviousAttributes.policy variant 1.hold_days](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributespolicy-variant-1hold_days).

### BalanceReservePreviousAttributes.policy variant 2.percent

Declared alternatives: [BalanceReservePreviousAttributes.policy variant 1.percent](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributespolicy-variant-1percent).

### BalanceReservePreviousAttributes.policy variant 2.release_at

Declared alternatives: [BalanceReservePreviousAttributes.policy variant 1.release_at](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributespolicy-variant-1release_at).

### BalanceReservePreviousAttributes.policy variant 2.type

### BalanceReservePreviousAttributes.policy variant 2.type variant 1

anyOf group 1 variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"fixed"`, `"rolling"`.

### BalanceReservePreviousAttributes.policy variant 2.type variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. How the reserve is funded. 

### BalanceReservePreviousAttributes.policy variant 2.type variant 3

anyOf group 2 variant 1: How the reserve is funded..

- Value shape: string. How the reserve is funded. Values: `"rolling"`.

### BalanceReservePreviousAttributes.scheduled_releases

### BalanceReservePreviousAttributes.scheduled_releases variant 1

anyOf variant 1: Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled..

- Value shape: Array of [BalanceReserveReleasePreviousAttributes](../models/BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributes). Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. 

### BalanceReservePreviousAttributes.scheduled_releases variant 2

anyOf variant 2.

- Value shape: null. Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. 

### BalanceReservePreviousAttributes.scheduled_releases variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `release_at` | Optional | string or null | Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. `release_at`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributesscheduled_releases-variant-1-fields-1release_at). |
| `scheduled_amount_money` | Optional | object and [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount scheduled for release at this instant. `scheduled_amount_money`: [declared alternatives](../models/BalanceReservePreviousAttributes.md#balancereservepreviousattributesscheduled_releases-variant-1-fields-1scheduled_amount_money). |

### BalanceReservePreviousAttributes.scheduled_releases variant 1.[] fields 1.release_at

### BalanceReservePreviousAttributes.scheduled_releases variant 1.[] fields 1.release_at variant 1

anyOf variant 1: Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held..

- Value shape: string. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### BalanceReservePreviousAttributes.scheduled_releases variant 1.[] fields 1.release_at variant 2

anyOf variant 2.

- Value shape: null. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. 

### BalanceReservePreviousAttributes.scheduled_releases variant 1.[] fields 1.scheduled_amount_money

Amount scheduled for release at this instant.

Field definitions: [shared fields](BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributesscheduled_amount_money).

### BalanceReservePreviousAttributes.scheduled_releases variant 1.[] fields 1.scheduled_amount_money variant 1

anyOf variant 1.

- Optional: `amount`, `currency`.

### BalanceReservePreviousAttributes.scheduled_releases variant 1.[] fields 1.scheduled_amount_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Amount scheduled for release at this instant. 

### BalanceReservePreviousAttributes.scheduled_releases variant 1.[] fields 1.scheduled_amount_money variant 1.amount

Declared alternatives: [BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 1.amount](../models/BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributesscheduled_amount_money-variant-1amount).

### BalanceReservePreviousAttributes.scheduled_releases variant 1.[] fields 1.scheduled_amount_money variant 1.currency

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.currency](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money-variant-1currency).

