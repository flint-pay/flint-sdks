[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderSettlementDetails

Order settlement amounts with the net dispute loss available to eligible buyer credentials.

The bill settlement amounts plus order overpayments, settled tips, debt discharged by final capture, and value order edits removed.

Money collected, returned, waived, and still owed on a bill.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `net_dispute_lost_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Principal lost to disputes and bank returns on counted order payments, less confirmed reinstatements. An unverified case contributes its full counted loss. Available on buyer order reads with a recorded loss. Use dispute_lost_money when this field is absent. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `dispute_lost_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Principal lost to chargebacks on counted order payments. A later win removes that dispute from this amount. Excludes dispute fees and does not reopen outstanding_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `disputed_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Principal of open chargebacks on counted order payments. Inquiries and disputes on payment_returned payments contribute zero. Open disputes do not reduce net_collected_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `exchange_refundable_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Remaining money available for an order refund when an exchange affects the order. Excludes return credit and payments reserved for processing refunds or applied to the exchange. Present on affected order reads, including when the amount is zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `net_collected_money` | Required | [SignedMoney](../models/SignedMoney.md#signedmoney) | Collected principal: paid_money minus refunded_money minus dispute_lost_money. Can be negative when refunds and lost disputes exceed payments. Excludes processing and dispute fees; open disputes do not reduce this amount. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `overpaid_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Money collected beyond what the order is owed and still held: not refunded and not taken back by a lost dispute or bank return. Write-offs do not create overpayments, and neither does value order edits removed: an edit's unrefunded_money reports what it still owes the buyer. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `pending_refund_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Collected order money reserved for refunds that are still processing. It reduces what can be refunded as soon as Flint records the refund. Present when the amount is greater than zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `released_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Authorized money a final capture released instead of collecting, which the order no longer owes. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `remaining_refundable_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `removed_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Value order edits removed from the order, which it no longer owes: removed units' value plus each edit's charge_refunds[].amount_money, whether that value was refunded or applied to lines the edit added. This reduces outstanding_money without changing paid_money or refunded_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `settled_tip_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Portion of the collected money settled as tips. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `subscription_credit_refundable_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Remaining money available for an order refund while the order funds a subscription renewal or change. Excludes money reserved for the credit, exchanges, and processing refunds. Present on affected order reads, including when the amount is zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `outstanding_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Money still owed on the bill, never below zero. Refunds return money already collected and do not add to it. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `paid_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Money collected toward the bill, net of reversed payments. Excludes written-off debt. On orders, dispute losses do not reduce this amount. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `refunded_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Money returned to the buyer from what was collected toward the bill. On orders, this counts successful refunds. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `written_off_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Owed money waived as uncollectible. Reduces outstanding_money without increasing paid_money or net_collected_money. Cannot be refunded or used to fund an exchange. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |

