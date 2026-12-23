[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceTransactionFeeDetailPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | This source's share of the payment's original fee_money, in the same currency. |
| `platform_fee_id` | Optional | string or null | The platform fee charged on this payment. Present for platform_fee. The platform fee's partner_app_id names the partner app that charged it. `platform_fee_id`: [declared alternatives](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesplatform_fee_id). |
| `type` | Optional | string or null | Who charged this fee. Values: `"flint"`, `"platform_fee"`, `"processor_fee"`. `type`: [declared alternatives](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributestype). |

### BalanceTransactionFeeDetailPreviousAttributes.platform_fee_id

### BalanceTransactionFeeDetailPreviousAttributes.platform_fee_id variant 1

anyOf variant 1: The platform fee charged on this payment. Present for platform_fee. The platform fee's partner_app_id names the partner app that charged it..

- Value shape: string. The platform fee charged on this payment. Present for platform_fee. The platform fee's partner_app_id names the partner app that charged it. 

### BalanceTransactionFeeDetailPreviousAttributes.platform_fee_id variant 2

anyOf variant 2.

- Value shape: null. The platform fee charged on this payment. Present for platform_fee. The platform fee's partner_app_id names the partner app that charged it. 

### BalanceTransactionFeeDetailPreviousAttributes.type

### BalanceTransactionFeeDetailPreviousAttributes.type variant 1

anyOf variant 1: Who charged this fee..

- Value shape: string. Who charged this fee. Values: `"flint"`, `"platform_fee"`, `"processor_fee"`.

### BalanceTransactionFeeDetailPreviousAttributes.type variant 2

anyOf variant 2.

- Value shape: null. Who charged this fee. 

