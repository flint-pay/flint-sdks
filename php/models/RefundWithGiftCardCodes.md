[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## RefundWithGiftCardCodes

A refund with newly issued gift card codes available during the command recovery window.

Money returned against a collected payment.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [RefundWithGiftCardCodesAmountMoney](../models/RefundWithGiftCardCodesAmountMoney.md#refundwithgiftcardcodesamountmoney) | Total refunded across all tenders, including `refunded_tip_money`. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `canceled_shipment_fulfillment_ids` | Optional | Array of string | Canceled shipment fulfillment IDs on a fully refunded subscription renewal with reason out_of_stock. Present when the caller can read the order and shipment cancellations have been recorded. Read the order for later changes. |
| `charge_allocations` | Optional | Array of ([RefundWithGiftCardCodesChargeAllocationsItem](../models/RefundWithGiftCardCodesChargeAllocationsItem.md#refundwithgiftcardcodeschargeallocationsitem) and [RefundChargeAllocation](../models/RefundChargeAllocation.md#refundchargeallocation)) | Money returned for each order charge, including subtotal, discount, and tax, combined across payment refunds. |
| `claimed_credit_note_ids` | Optional | Array of string | Credit notes whose balances the direct refund claimed. Omitted when the refund was issued through a credit note. |
| `created_at` | Required | string | RFC3339 timestamp. Format: `date-time`. |
| `credit_adjustment_money` | Required | [RefundWithGiftCardCodesCreditAdjustmentMoney](../models/RefundWithGiftCardCodesCreditAdjustmentMoney.md#refundwithgiftcardcodescreditadjustmentmoney) | Money paid for Return resolution credits, included in amount_money. It carries no merchandise, shipping, tax, or tip allocation. Zero for refunds without credits. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `credit_note_id` | Optional | string | The credit note that requested the refund or whose balance the direct refund claimed. Omitted if a direct refund claimed more than one note. |
| `customer` | Optional | [ExpandedCustomerSummary](../models/ExpandedCustomerSummary.md#expandedcustomersummary) or null |  |
| `customer_id` | Optional | string | ID of the customer on the refunded order or payment. Absent when neither has one. |
| `external_reference_id` | Optional | string | Caller-owned identifier for this resource in an external system. maxLength: `255`. |
| `failure_reason` | Optional | string | Why a refund failed or a payment refund was canceled. Failed and canceled amounts become refundable again, except a refund with reason payment_returned that failed with payment_disputed: the buyer won a dispute on the charge, so nothing is left to refund. A payment_returned refund that failed with refund_abandoned can't be retried through Flint either: the money is in your balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix the cause, then create a new refund with a new idempotency key. Unknown provider values are returned as refund_failed. Values: [11 declared values](BuyerPaymentRefundInput.md#buyerpaymentrefundinput-failure_reason-values). |
| `gift_card_codes` | Optional | Array of ([RefundWithGiftCardCodesGiftCardCodesItem](../models/RefundWithGiftCardCodesGiftCardCodesItem.md#refundwithgiftcardcodesgiftcardcodesitem) and object) | New gift card codes recovered only within 24 hours of the original command and only while each code remains current. Omitted after the recovery window and never returned by ordinary refund reads or events. |
| `idempotency_key` | Required | (string or null) or null | `idempotency_key`: [declared alternatives](../models/RefundWithGiftCardCodes.md#refundwithgiftcardcodesidempotency_key). |
| `initiated_by` | Required | string | Who decided to make this refund: `merchant` for you or your integration, `flint` for a refund Flint made on its own to return a payment it couldn't accept. Unlike a Return's `initiated_by`, it doesn't say which credential asked. Read-only. Values: `"merchant"`, `"flint"`. |
| `invoice_id` | Optional | string | The invoice for a refund issued through a credit note or a direct refund that claimed credit from a note. |
| `line_item_allocations` | Optional | Array of ([RefundWithGiftCardCodesLineItemAllocationsItem](../models/RefundWithGiftCardCodesLineItemAllocationsItem.md#refundwithgiftcardcodeslineitemallocationsitem) and [RefundLineItemAllocation](../models/RefundLineItemAllocation.md#refundlineitemallocation)) | How the refund applied to each order line item it covered, with quantity, tax, and adjustments. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `metadata` | Optional | Map of string | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. `metadata`: [field definitions](../models/RefundWithGiftCardCodes.md#refundwithgiftcardcodesmetadata). |
| `order` | Optional | [ExpandedOrderSummary](../models/ExpandedOrderSummary.md#expandedordersummary) or null |  |
| `order_edit_id` | Optional | string | ID of the paid-order edit that created this refund. Present only on refunds issued through an order edit. |
| `order_id` | Optional | string | ID of the order the refund was issued against. For a refund with `reason` `payment_returned`, the order the returned payment was for; the order never received this money. Absent for a refund of a payment that has no order, and for a standalone gift card refund. |
| `origin` | Required | string | `flint` for a refund created in Flint, or `provider_dashboard` for a refund made outside Flint on a payment Flint created. Values: `"flint"`, `"provider_dashboard"`, `"imported"`. |
| `payment_intent` | Optional | [ExpandedPaymentIntentSummary](../models/ExpandedPaymentIntentSummary.md#expandedpaymentintentsummary) or null |  |
| `payment_intent_id` | Optional | string | ID of the payment the refund was issued against, when it targeted one payment. `payment_refunds` lists every payment it returned money through. |
| `payment_refunds` | Optional | Array of ([RefundWithGiftCardCodesPaymentRefundsItem](../models/RefundWithGiftCardCodesPaymentRefundsItem.md#refundwithgiftcardcodespaymentrefundsitem) and [PaymentRefund](../models/PaymentRefund.md#paymentrefund)) | The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit. |
| `payment_review_id` | Optional | string | ID of the payment review whose decline created this refund. Present only on refunds issued for a declined review. |
| `pending_reason` | Required | (string or null) or null | Values: `"manual_review"`, `"awaiting_split_recovery"`, `null`. `pending_reason`: [declared alternatives](../models/RefundWithGiftCardCodes.md#refundwithgiftcardcodespending_reason). |
| `processed_by` | Required | string | Who moved or is moving the money for this refund. Flint processes refunds through a processor or a gift card; merchant means the merchant returned the money outside Flint and recorded it here. Existing refunds are processed by Flint. Values: `"flint"`, `"merchant"`. |
| `reason` | Required | (string or null) or null | Values: [15 declared values](RefundInput.md#refundinput-reason-values). `reason`: [declared alternatives](../models/RefundWithGiftCardCodes.md#refundwithgiftcardcodesreason). |
| `reason_message` | Optional | string | Note explaining the refund, up to 1,024 characters. |
| `refund_id` | Required | string | Unique identifier for this refund, prefixed `ref_`. |
| `refund_platform_fee` | Required | boolean | Whether the request asked to return the platform fee on the payments this refund refunds (refund_platform_fee). Each payment refund's refunded_platform_fee_money is what it returns. |
| `refund_reference` | Optional | string | The merchant's opaque check, wire, or other reference for money returned outside Flint, preserved exactly. Present only when processed_by is merchant and a reference was supplied. external_reference_id is the merchant's own refund ID. minLength: `1`. maxLength: `255`. |
| `refunded_at` | Optional | string | When the merchant reports that the money was returned outside Flint. Present only when processed_by is merchant. Format: `date-time`. |
| `refunded_tip_money` | Required | [RefundWithGiftCardCodesRefundedTipMoney](../models/RefundWithGiftCardCodesRefundedTipMoney.md#refundwithgiftcardcodesrefundedtipmoney) | Share of `amount_money` that refunds tips. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `return_id` | Optional | string | ID of the return this refund paid out. Present only on refunds issued by a return. |
| `return_resolution_id` | Optional | string | ID of the return resolution that issued this refund. Present only on refunds issued by a return. |
| `status` | Required | string | Summary of payment_refunds and tender_allocations. Only failed is final: succeeded and partially_succeeded can still change when a bank rejects a refund after accepting it. A refund Flint made to return a payment it couldn't accept goes from succeeded back to pending, with pending_reason manual_review, when a bank reverses it. Follow refund.created when it is accepted, refund.succeeded, refund.partially_succeeded, or refund.failed when its outcome changes, and refund.updated for other changes. Values: `"pending"`, `"succeeded"`, `"partially_succeeded"`, `"failed"`. |
| `succeeded_at` | Optional | string | When `status` first became `succeeded`. For a refund with `payment_refunds` or `tender_allocations`, it's when the last of them first succeeded, so it equals the latest `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while `status` is `succeeded`; absent for every other status, including `partially_succeeded` and a refund that failed after it succeeded. A refund that succeeds again shows its first success time. Format: `date-time`. |
| `tax_breakdown_refunds` | Optional | Array of ([RefundWithGiftCardCodesTaxBreakdownRefundsItem](../models/RefundWithGiftCardCodesTaxBreakdownRefundsItem.md#refundwithgiftcardcodestaxbreakdownrefundsitem) and [RefundTaxBreakdownRefund](../models/RefundTaxBreakdownRefund.md#refundtaxbreakdownrefund)) | Tax reversed on order-level charges and flat taxes, one entry per tax breakdown. Tax reversed on line items is in `line_item_allocations[].tax_breakdown_refunds`. |
| `tender_allocations` | Optional | Array of ([RefundWithGiftCardCodesTenderAllocationsItem](../models/RefundWithGiftCardCodesTenderAllocationsItem.md#refundwithgiftcardcodestenderallocationsitem) and [RefundTenderAllocation](../models/RefundTenderAllocation.md#refundtenderallocation)) | Every tender the refund drew from, payment or gift card, with its amount, tip share, status, and destination. |
| `unissued_gift_card_recoveries` | Optional | Array of ([RefundWithGiftCardCodesUnissuedGiftCardRecoveriesItem](../models/RefundWithGiftCardCodesUnissuedGiftCardRecoveriesItem.md#refundwithgiftcardcodesunissuedgiftcardrecoveriesitem) and [RefundUnissuedGiftCardRecovery](../models/RefundUnissuedGiftCardRecovery.md#refundunissuedgiftcardrecovery)) | Cash returned after an unissued gift card purchase refund failed. Return it through a new refund against payment_intent_id and order_line_item_id. It does not issue another card. Source remaining and pending amounts describe the entire original settlement allocation; repeated entries for that source are not additive. |
| `updated_at` | Required | string | RFC3339 timestamp. Format: `date-time`. |
| `version` | Required | integer | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: `uint64`. minimum: `1`. |

### RefundWithGiftCardCodes.idempotency_key

### RefundWithGiftCardCodes.idempotency_key variant 1

anyOf variant 1.

- Value shape: (string or null). The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. 

### RefundWithGiftCardCodes.idempotency_key variant 2

anyOf variant 2.

- Value shape: null.  

### RefundWithGiftCardCodes.metadata

Value shape: Map of string. Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. Map values: maxLength: `4096`. 

### RefundWithGiftCardCodes.pending_reason

### RefundWithGiftCardCodes.pending_reason variant 1

anyOf variant 1.

- Value shape: (string or null). Why a pending refund is waiting. `null` when the refund has no reported hold or its status is no longer `pending`. Values: `"manual_review"`, `"awaiting_split_recovery"`, `null`.

### RefundWithGiftCardCodes.pending_reason variant 2

anyOf variant 2.

- Value shape: null.  

### RefundWithGiftCardCodes.reason

### RefundWithGiftCardCodes.reason variant 1

anyOf variant 1.

- Value shape: (string or null). Why the refund was issued. It never changes how the money moves. The buyer's refund receipt shows it only for `requested_by_customer`, `duplicate`, `defective_product`, `wrong_item_shipped`, `never_received`, `not_as_described`, `arrived_too_late`, `accidental_order`, and `out_of_stock`. Only Flint sets `payment_returned`, and it can't be sent in requests. `null` when no reason was recorded. Values: `"duplicate"`, `"fraudulent"`, `"requested_by_customer"`, `"defective_product"`, `"wrong_item_shipped"`, `"never_received"`, `"not_as_described"`, `"arrived_too_late"`, `"customer_changed_mind"`, `"better_price_found"`, `"accidental_order"`, `"other"`, `"out_of_stock"`, `"payment_returned"`, `null`.

### RefundWithGiftCardCodes.reason variant 2

anyOf variant 2.

- Value shape: null.  

