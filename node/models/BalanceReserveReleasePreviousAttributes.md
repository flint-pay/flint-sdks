[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReserveReleasePreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `release_at` | Optional | string or null | Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. `release_at`: [declared alternatives](../models/BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributesrelease_at). |
| `scheduled_amount_money` | Optional | object and [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount scheduled for release at this instant. `scheduled_amount_money`: [declared alternatives](../models/BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributesscheduled_amount_money). |

### BalanceReserveReleasePreviousAttributes.release_at

### BalanceReserveReleasePreviousAttributes.release_at variant 1

anyOf variant 1: Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held..

- Value shape: string. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### BalanceReserveReleasePreviousAttributes.release_at variant 2

anyOf variant 2.

- Value shape: null. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. 

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money

Amount scheduled for release at this instant.

Field definitions: [shared fields](BalanceReservePolicyFixedPreviousAttributes.md#balancereservepolicyfixedpreviousattributesamount_money).

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 1

anyOf variant 1.

- Optional: `amount`, `currency`.

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Amount scheduled for release at this instant. 

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 1.amount

Declared alternatives: [BalanceReservePolicyFixedPreviousAttributes.amount_money variant 1.amount](../models/BalanceReservePolicyFixedPreviousAttributes.md#balancereservepolicyfixedpreviousattributesamount_money-variant-1amount).

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 1.currency

Declared alternatives: [BalanceReservePolicyFixedPreviousAttributes.amount_money variant 1.currency](../models/BalanceReservePolicyFixedPreviousAttributes.md#balancereservepolicyfixedpreviousattributesamount_money-variant-1currency).

