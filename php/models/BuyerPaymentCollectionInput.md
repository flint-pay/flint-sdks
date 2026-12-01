[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerPaymentCollectionInput

What a client needs to collect payment for a buyer's order. The `stripe` field holds the Stripe values.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_outstanding_money` | Optional | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Amount to send as expected_outstanding_money when starting this order payment. For an invoice checkout, this is the amount the session collects, which may be one installment. Includes any gift card share. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `stripe` | Optional | [BuyerPaymentCollectionStripeInput](../models/BuyerPaymentCollectionStripeInput.md#buyerpaymentcollectionstripeinput) | Client configuration for collecting the payment through Stripe. Stripe values for collecting payment on a buyer's order: the account ID, publishable key, return URL, and Elements settings. |

