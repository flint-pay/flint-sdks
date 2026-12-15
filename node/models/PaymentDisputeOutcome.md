[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentDisputeOutcome

A buyer-visible dispute or bank return on a payment.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Principal disputed or returned in this case, in the case currency. Excludes fees. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `amount_money`: [field definitions](../models/PaymentDisputeOutcome.md#paymentdisputeoutcomeamount_money). |
| `opened_at` | Required | string | When the payment provider recorded the case, including any inquiry it escalated from. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `reversed_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Confirmed net principal finally reversed in this case, after any reinstatement of principal. Excludes fees and refunds. Zero means the confirmed net reversal is zero. Omitted when the net amount is not yet known. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `reversed_money`: [field definitions](../models/PaymentDisputeOutcome.md#paymentdisputeoutcomereversed_money). |
| `status` | Required | string | The issuer's case status, independent of the amount reversed. New values may be added. Read reversed_money for any confirmed amount. Values: `"open"`, `"won"`, `"lost"`, `"bank_return"`, `"prevented"`, `"other"`. |

### PaymentDisputeOutcome.amount_money

Principal disputed or returned in this case, in the case currency. Excludes fees. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### PaymentDisputeOutcome.reversed_money

Confirmed net principal finally reversed in this case, after any reinstatement of principal. Excludes fees and refunds. Zero means the confirmed net reversal is zero. Omitted when the net amount is not yet known. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

