[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentCollectionPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_outstanding_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Amount to send as expected_outstanding_money when starting this order payment. For an invoice checkout, this is the amount the session collects, which may be one installment. Includes any gift card share. `expected_outstanding_money`: [declared alternatives](../models/PaymentCollectionPreviousAttributes.md#paymentcollectionpreviousattributesexpected_outstanding_money). |
| `stripe` | Optional | [PaymentCollectionStripePreviousAttributes](../models/PaymentCollectionStripePreviousAttributes.md#paymentcollectionstripepreviousattributes) or null | Client configuration for collecting the payment through Stripe. |

### PaymentCollectionPreviousAttributes.expected_outstanding_money

Amount to send as expected_outstanding_money when starting this order payment. For an invoice checkout, this is the amount the session collects, which may be one installment. Includes any gift card share.

Field definitions: [shared fields](PromotionRuleValuePreviousAttributes.md#promotionrulevaluepreviousattributes).

### PaymentCollectionPreviousAttributes.expected_outstanding_money variant 1

anyOf MoneyValuePreviousAttributes.

- Optional: `amount`, `currency`.

### PaymentCollectionPreviousAttributes.expected_outstanding_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Amount to send as expected_outstanding_money when starting this order payment. For an invoice checkout, this is the amount the session collects, which may be one installment. Includes any gift card share. 

### PaymentCollectionPreviousAttributes.expected_outstanding_money variant 1.amount

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.amount](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1amount).

### PaymentCollectionPreviousAttributes.expected_outstanding_money variant 1.currency

Declared alternatives: [BalanceTransactionFeeDetailPreviousAttributes.amount_money variant 1.currency](../models/BalanceTransactionFeeDetailPreviousAttributes.md#balancetransactionfeedetailpreviousattributesamount_money-variant-1currency).

