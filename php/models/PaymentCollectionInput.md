[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentCollectionInput

Client-side details for collecting payment from the buyer, such as the Stripe settings to initialize Stripe.js.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_outstanding_money` | Optional | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Amount to send as expected_outstanding_money when starting this order payment. For an invoice checkout, this is the amount the session collects, which may be one installment. Includes any gift card share. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `stripe` | Optional | [PaymentCollectionStripeInput](../models/PaymentCollectionStripeInput.md#paymentcollectionstripeinput) | Client configuration for collecting the payment through Stripe. Stripe details for collecting payment in the browser: account ID, publishable key, return URL, and Elements options. |

