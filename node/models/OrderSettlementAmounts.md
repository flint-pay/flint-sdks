[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderSettlementAmounts

The bill settlement amounts plus order overpayments, settled tips, debt discharged by final capture, and value order edits removed.

Money collected, returned, waived, and still owed on a bill.



| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `dispute_lost_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Principal lost to chargebacks on counted order payments. A later win removes that dispute from this amount. Excludes dispute fees and does not reopen outstanding_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `dispute_lost_money`: [field definitions](../models/OrderSettlementAmounts.md#ordersettlementamountsdispute_lost_money). |
| `disputed_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Principal of open chargebacks on counted order payments. Inquiries and disputes on payment_returned payments contribute zero. Open disputes do not reduce net_collected_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `disputed_money`: [field definitions](../models/OrderSettlementAmounts.md#ordersettlementamountsdisputed_money). |
| `exchange_refundable_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Remaining money available for an order refund when an exchange affects the order. Excludes return credit and payments reserved for processing refunds or applied to the exchange. Present on affected order reads, including when the amount is zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `exchange_refundable_money`: [field definitions](../models/OrderSettlementAmounts.md#ordersettlementamountsexchange_refundable_money). |
| `net_collected_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Collected principal: paid_money minus refunded_money minus dispute_lost_money. Can be negative when refunds and lost disputes exceed payments. Excludes processing and dispute fees; open disputes do not reduce this amount. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code. `net_collected_money`: [field definitions](../models/OrderSettlementAmounts.md#ordersettlementamountsnet_collected_money). |
| `overpaid_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Money collected beyond what the order is owed and still held: not refunded and not taken back by a lost dispute or bank return. Write-offs do not create overpayments, and neither does value order edits removed: an edit's unrefunded_money reports what it still owes the buyer. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `overpaid_money`: [field definitions](../models/OrderSettlementAmounts.md#ordersettlementamountsoverpaid_money). |
| `pending_refund_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Collected order money reserved for refunds that are still processing. It reduces what can be refunded as soon as Flint records the refund. Present when the amount is greater than zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `pending_refund_money`: [field definitions](../models/OrderSettlementAmounts.md#ordersettlementamountspending_refund_money). |
| `released_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Authorized money a final capture released instead of collecting, which the order no longer owes. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `released_money`: [field definitions](../models/OrderSettlementAmounts.md#ordersettlementamountsreleased_money). |
| `remaining_refundable_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Monetary amount represented as integer minor units plus an ISO 4217 currency code. `remaining_refundable_money`: [field definitions](../models/BuyerCheckoutSession.md#buyercheckoutsessiontipsmart_tip_money_options). |
| `removed_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Value order edits removed from the order, which it no longer owes: removed units' value plus each edit's charge_refunds[].amount_money, whether that value was refunded or applied to lines the edit added. This reduces outstanding_money without changing paid_money or refunded_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `removed_money`: [field definitions](../models/OrderSettlementAmounts.md#ordersettlementamountsremoved_money). |
| `settled_tip_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Portion of the collected money settled as tips. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `settled_tip_money`: [field definitions](../models/OrderSettlementAmounts.md#ordersettlementamountssettled_tip_money). |
| `subscription_credit_refundable_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Remaining money available for an order refund while the order funds a subscription renewal or change. Excludes money reserved for the credit, exchanges, and processing refunds. Present on affected order reads, including when the amount is zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `subscription_credit_refundable_money`: [field definitions](../models/OrderSettlementAmounts.md#ordersettlementamountssubscription_credit_refundable_money). |
| `outstanding_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Money still owed on the bill, never below zero. Refunds return money already collected and do not add to it. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `outstanding_money`: [field definitions](../models/InvoiceSettlementAmounts.md#invoicesettlementamountsoutstanding_money). |
| `paid_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Money collected toward the bill, net of reversed payments. Excludes written-off debt. On orders, dispute losses do not reduce this amount. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `paid_money`: [field definitions](../models/InvoiceSettlementAmounts.md#invoicesettlementamountspaid_money). |
| `refunded_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Money returned to the buyer from what was collected toward the bill. On orders, this counts successful refunds. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `refunded_money`: [field definitions](../models/InvoiceSettlementAmounts.md#invoicesettlementamountsrefunded_money). |
| `written_off_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Owed money waived as uncollectible. Reduces outstanding_money without increasing paid_money or net_collected_money. Cannot be refunded or used to fund an exchange. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `written_off_money`: [field definitions](../models/InvoiceSettlementAmounts.md#invoicesettlementamountswritten_off_money). |

### OrderSettlementAmounts.dispute_lost_money

Principal lost to chargebacks on counted order payments. A later win removes that dispute from this amount. Excludes dispute fees and does not reopen outstanding_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### OrderSettlementAmounts.disputed_money

Principal of open chargebacks on counted order payments. Inquiries and disputes on payment_returned payments contribute zero. Open disputes do not reduce net_collected_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### OrderSettlementAmounts.exchange_refundable_money

Remaining money available for an order refund when an exchange affects the order. Excludes return credit and payments reserved for processing refunds or applied to the exchange. Present on affected order reads, including when the amount is zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### OrderSettlementAmounts.net_collected_money

Collected principal: paid_money minus refunded_money minus dispute_lost_money. Can be negative when refunds and lost disputes exceed payments. Excludes processing and dispute fees; open disputes do not reduce this amount. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](AnalyticsOverview.md#analyticsoverviewdisputed_money).

### OrderSettlementAmounts.overpaid_money

Money collected beyond what the order is owed and still held: not refunded and not taken back by a lost dispute or bank return. Write-offs do not create overpayments, and neither does value order edits removed: an edit's unrefunded_money reports what it still owes the buyer. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### OrderSettlementAmounts.pending_refund_money

Collected order money reserved for refunds that are still processing. It reduces what can be refunded as soon as Flint records the refund. Present when the amount is greater than zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### OrderSettlementAmounts.released_money

Authorized money a final capture released instead of collecting, which the order no longer owes. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### OrderSettlementAmounts.remaining_refundable_money

Field definitions: [BuyerCheckoutSession.tip.smart_tip_money_options[]](../models/BuyerCheckoutSession.md#buyercheckoutsessiontipsmart_tip_money_options).

### OrderSettlementAmounts.removed_money

Value order edits removed from the order, which it no longer owes: removed units' value plus each edit's charge_refunds[].amount_money, whether that value was refunded or applied to lines the edit added. This reduces outstanding_money without changing paid_money or refunded_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### OrderSettlementAmounts.settled_tip_money

Portion of the collected money settled as tips. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### OrderSettlementAmounts.subscription_credit_refundable_money

Remaining money available for an order refund while the order funds a subscription renewal or change. Excludes money reserved for the credit, exchanges, and processing refunds. Present on affected order reads, including when the amount is zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### OrderSettlementAmounts.outstanding_money

Field definitions: [InvoiceSettlementAmounts.outstanding_money](../models/InvoiceSettlementAmounts.md#invoicesettlementamountsoutstanding_money).

### OrderSettlementAmounts.paid_money

Field definitions: [InvoiceSettlementAmounts.paid_money](../models/InvoiceSettlementAmounts.md#invoicesettlementamountspaid_money).

### OrderSettlementAmounts.refunded_money

Field definitions: [InvoiceSettlementAmounts.refunded_money](../models/InvoiceSettlementAmounts.md#invoicesettlementamountsrefunded_money).

### OrderSettlementAmounts.written_off_money

Field definitions: [InvoiceSettlementAmounts.written_off_money](../models/InvoiceSettlementAmounts.md#invoicesettlementamountswritten_off_money).

