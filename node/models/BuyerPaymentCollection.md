[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerPaymentCollection

What a client needs to collect payment for a buyer's order. The `stripe` field holds the Stripe values.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_outstanding_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Amount to send as expected_outstanding_money when starting this order payment. For an invoice checkout, this is the amount the session collects, which may be one installment. Includes any gift card share. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `expected_outstanding_money`: [field definitions](../models/BuyerPaymentCollection.md#buyerpaymentcollectionexpected_outstanding_money). |
| `stripe` | Optional | [BuyerPaymentCollectionStripe](../models/BuyerPaymentCollectionStripe.md#buyerpaymentcollectionstripe) | Client configuration for collecting the payment through Stripe. Stripe values for collecting payment on a buyer's order: the account ID, publishable key, return URL, and Elements settings. |

### BuyerPaymentCollection.expected_outstanding_money

Amount to send as expected_outstanding_money when starting this order payment. For an invoice checkout, this is the amount the session collects, which may be one installment. Includes any gift card share. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

