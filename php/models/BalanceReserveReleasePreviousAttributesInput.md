[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReserveReleasePreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `release_at` | Optional | string or null | Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. `release_at`: [declared alternatives](../models/BalanceReserveReleasePreviousAttributesInput.md#balancereservereleasepreviousattributesinputrelease_at). |
| `scheduled_amount_money` | Optional | object and [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Amount scheduled for release at this instant. `scheduled_amount_money`: [declared alternatives](../models/BalanceReserveReleasePreviousAttributesInput.md#balancereservereleasepreviousattributesinputscheduled_amount_money). |

### BalanceReserveReleasePreviousAttributesInput.release_at

### BalanceReserveReleasePreviousAttributesInput.release_at variant 1

anyOf variant 1: Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held..

- Value shape: string. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### BalanceReserveReleasePreviousAttributesInput.release_at variant 2

anyOf variant 2.

- Value shape: null. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. 

### BalanceReserveReleasePreviousAttributesInput.scheduled_amount_money

Amount scheduled for release at this instant.

Field definitions: [shared fields](BalanceReservePolicyFixedPreviousAttributesInput.md#balancereservepolicyfixedpreviousattributesinputamount_money).

### BalanceReserveReleasePreviousAttributesInput.scheduled_amount_money variant 1

anyOf variant 1.

- Optional: `amount`, `currency`.

### BalanceReserveReleasePreviousAttributesInput.scheduled_amount_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Amount scheduled for release at this instant. 

### BalanceReserveReleasePreviousAttributesInput.scheduled_amount_money variant 1.amount

Declared alternatives: [BalanceReservePolicyFixedPreviousAttributesInput.amount_money variant 1.amount](../models/BalanceReservePolicyFixedPreviousAttributesInput.md#balancereservepolicyfixedpreviousattributesinputamount_money-variant-1amount).

### BalanceReserveReleasePreviousAttributesInput.scheduled_amount_money variant 1.currency

Declared alternatives: [BalanceReservePolicyFixedPreviousAttributesInput.amount_money variant 1.currency](../models/BalanceReservePolicyFixedPreviousAttributesInput.md#balancereservepolicyfixedpreviousattributesinputamount_money-variant-1currency).

