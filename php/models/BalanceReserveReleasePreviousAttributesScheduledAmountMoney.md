[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReserveReleasePreviousAttributesScheduledAmountMoney

Amount scheduled for release at this instant.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Optional | (integer string or null) or null | `amount`: [declared alternatives](../models/BalanceReserveReleasePreviousAttributesScheduledAmountMoney.md#balancereservereleasepreviousattributesscheduledamountmoneyamount). |
| `currency` | Optional | string or null | Three-letter uppercase ISO 4217 currency code for this amount, such as USD. `currency`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money-variant-1currency). |

### BalanceReserveReleasePreviousAttributesScheduledAmountMoney.amount

### BalanceReserveReleasePreviousAttributesScheduledAmountMoney.amount variant 1

anyOf variant 1; anyOf group 1 variant 1.

- Value shape: integer string. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `1`. 

### BalanceReserveReleasePreviousAttributesScheduledAmountMoney.amount variant 2, 4

anyOf variant 1; anyOf group 1 variant 2; anyOf variant 1; anyOf group 2 variant 2.

- Value shape: null. Amount in the currency's minor unit, such as cents for USD. 

### BalanceReserveReleasePreviousAttributesScheduledAmountMoney.amount variant 3

anyOf variant 1; anyOf group 2 variant 1: Amount in the currency's minor unit, such as cents for USD..

- Value shape: integer string. Amount in the currency's minor unit, such as cents for USD. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `0`. 

### BalanceReserveReleasePreviousAttributesScheduledAmountMoney.amount variant 5

anyOf variant 2.

- Value shape: null.  

### BalanceReserveReleasePreviousAttributesScheduledAmountMoney.currency

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.platform_fee_rule variant 1.fixed_fee_money variant 1.currency](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesplatform_fee_rule-variant-1fixed_fee_money-variant-1currency).

