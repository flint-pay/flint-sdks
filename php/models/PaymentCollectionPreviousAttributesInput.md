[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentCollectionPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_outstanding_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Amount to send as expected_outstanding_money when starting this order payment. For an invoice checkout, this is the amount the session collects, which may be one installment. Includes any gift card share. |
| `stripe` | Optional | [PaymentCollectionStripePreviousAttributesInput](../models/PaymentCollectionStripePreviousAttributesInput.md#paymentcollectionstripepreviousattributesinput) or null | Client configuration for collecting the payment through Stripe. |

