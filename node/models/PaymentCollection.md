[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentCollection

Client-side details for collecting payment from the buyer, such as the Stripe settings to initialize Stripe.js.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_outstanding_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Amount to send as expected_outstanding_money when starting this order payment. For an invoice checkout, this is the amount the session collects, which may be one installment. Includes any gift card share. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `expected_outstanding_money`: [field definitions](../models/BuyerPaymentCollection.md#buyerpaymentcollectionexpected_outstanding_money). |
| `stripe` | Optional | [PaymentCollectionStripe](../models/PaymentCollectionStripe.md#paymentcollectionstripe) | Client configuration for collecting the payment through Stripe. Stripe details for collecting payment in the browser: account ID, publishable key, return URL, and Elements options. |

### PaymentCollection.expected_outstanding_money

Field definitions: [BuyerPaymentCollection.expected_outstanding_money](../models/BuyerPaymentCollection.md#buyerpaymentcollectionexpected_outstanding_money).

