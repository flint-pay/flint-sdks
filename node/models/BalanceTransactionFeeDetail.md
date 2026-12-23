[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceTransactionFeeDetail

One fee source on a payment's balance transaction, with its original charged amount and, for a platform fee, the platform fee's identifier.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | This source's share of the payment's original fee_money, in the same currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `amount_money`: [field definitions](../models/BalanceTransactionFeeDetail.md#balancetransactionfeedetailamount_money). |
| `platform_fee_id` | Optional | string | The platform fee charged on this payment. Present for platform_fee. The platform fee's partner_app_id names the partner app that charged it. Example: `"pfee_01KEZF7C00JHAZN19B3MMW0R3A"`. |
| `type` | Required | string | Who charged this fee. Values: `"flint"`, `"platform_fee"`, `"processor_fee"`. |

### BalanceTransactionFeeDetail.amount_money

This source's share of the payment's original fee_money, in the same currency. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

