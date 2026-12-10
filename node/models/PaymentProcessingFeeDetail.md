[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentProcessingFeeDetail

An applied component of the processing fee. Amounts sum exactly to processing_fee_money. percent and basis_money show how a percentage part was calculated.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | This component's amount, in the payment currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `amount_money`: [field definitions](../models/PaymentProcessingFeeDetail.md#paymentprocessingfeedetailamount_money). |
| `basis_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The amount percent applied to, in the payment currency. Present exactly when percent is. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `basis_money`: [field definitions](../models/PaymentProcessingFeeDetail.md#paymentprocessingfeedetailbasis_money). |
| `percent` | Optional | number | The rate this component charged, in percent. A value of 3.79 means 3.79%. The rate comes from when Flint priced the payment and can differ from your current rates. Present only when amount_money equals basis_money times the rate divided by 100, rounded half up. Fixed components and tiered rates always omit percent and basis_money. Both fields are also absent when a minimum, cap, or split concession adjusted the component's amount. minimum: `0`. maximum: `100`. multipleOf: `0.0001`. |
| `type` | Required | string | Applied fee component: base percentage, international card, manual entry, currency conversion, fixed amount, or Tap to Pay. Values: `"base"`, `"international_card"`, `"manual_entry"`, `"currency_conversion"`, `"fixed"`, `"tap_to_pay"`. |

### PaymentProcessingFeeDetail.amount_money

This component's amount, in the payment currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### PaymentProcessingFeeDetail.basis_money

The amount percent applied to, in the payment currency. Present exactly when percent is. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

