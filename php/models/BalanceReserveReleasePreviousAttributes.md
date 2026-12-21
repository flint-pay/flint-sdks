[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReserveReleasePreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `release_at` | Optional | string or null | Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. `release_at`: [declared alternatives](../models/BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributesrelease_at). |
| `scheduled_amount_money` | Optional | [BalanceReserveReleasePreviousAttributesScheduledAmountMoney](../models/BalanceReserveReleasePreviousAttributesScheduledAmountMoney.md#balancereservereleasepreviousattributesscheduledamountmoney) or null | Amount scheduled for release at this instant. `scheduled_amount_money`: [declared alternatives](../models/BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributesscheduled_amount_money). |

### BalanceReserveReleasePreviousAttributes.release_at

### BalanceReserveReleasePreviousAttributes.release_at variant 1

anyOf variant 1: Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held..

- Value shape: string. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Format: `date-time`. 

### BalanceReserveReleasePreviousAttributes.release_at variant 2

anyOf variant 2.

- Value shape: null. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. 

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money

Amount scheduled for release at this instant.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Conditional | (integer string or null) | Amount in the currency's minor unit, such as cents for USD. `amount`: [declared alternatives](../models/BalanceReserveReleasePreviousAttributes.md#balancereservereleasepreviousattributesscheduled_amount_money-variant-1amount). |
| `currency` | Conditional | string or null | Three-letter uppercase ISO 4217 currency code for this amount, such as USD. `currency`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money-variant-1currency). |

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 1

anyOf BalanceReserveReleasePreviousAttributesScheduledAmountMoney.

- Optional: `amount`, `currency`.

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Amount scheduled for release at this instant. 

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 1.amount

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 1.amount variant 1

anyOf group 1 variant 1.

- Value shape: integer string. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `1`. 

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 1.amount variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. Amount in the currency's minor unit, such as cents for USD. 

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 1.amount variant 3

anyOf group 2 variant 1: Amount in the currency's minor unit, such as cents for USD..

- Value shape: integer string. Amount in the currency's minor unit, such as cents for USD. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `0`. 

### BalanceReserveReleasePreviousAttributes.scheduled_amount_money variant 1.currency

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.currency](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money-variant-1currency).

