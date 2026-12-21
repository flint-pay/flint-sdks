[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentSourceSummary

A summary of the payment source used for a payment, by funding-method family, with card or bank account display details.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `ach_debit` | Optional | [PaymentSourceAchDebitSummary](../models/PaymentSourceAchDebitSummary.md#paymentsourceachdebitsummary) | Bank account details. Present when type is ach_debit. Display details for a bank account payment source: account type, bank name, and last four digits. |
| `card` | Optional | [PaymentSourceCardSummary](../models/PaymentSourceCardSummary.md#paymentsourcecardsummary) | Card details. Present when type is card. Display details for a card payment source: brand, last four digits, issuing country, funding type, and payment method ID. `card`: [field definitions](../models/PaymentSourceSummary.md#paymentsourcesummarycard). |
| `type` | Required | string | Funding-method family. Wallet payment options use card because their underlying funding source is a card. Values: `"card"`, `"ach_debit"`, `"affirm"`. |

### PaymentSourceSummary.card

Card details. Present when type is card. Display details for a card payment source: brand, last four digits, issuing country, funding type, and payment method ID.

Field definitions: [shared fields](PaymentIntentResponse.md#paymentintentresponsedatafailed_attemptscard).

### PaymentSourceSummary.card.card_present

Field definitions: [PaymentIntentResponse.data.failed_attempts[].card.card_present](../models/PaymentIntentResponse.md#paymentintentresponsedatafailed_attemptscardcard_present).

