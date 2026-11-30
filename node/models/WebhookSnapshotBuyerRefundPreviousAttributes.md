[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## WebhookSnapshotBuyerRefundPreviousAttributes







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Total refunded across all tenders, including `refunded_tip_money`. `amount_money`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesamount_money). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at). |
| `credit_adjustment_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Money paid for Return resolution credits, included in amount_money. It carries no merchandise, shipping, tax, or tip allocation. Zero for refunds without credits. `credit_adjustment_money`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributescredit_adjustment_money). |
| `credit_note_id` | Optional | string or null | The credit note that requested the refund or whose balance the direct refund claimed. Omitted if a direct refund claimed more than one note. `credit_note_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributescredit_note_id). |
| `customer` | Optional | [ExpandedCustomerSummaryPreviousAttributes](../models/ExpandedCustomerSummaryPreviousAttributes.md#expandedcustomersummarypreviousattributes) or null | The customer summary for `customer_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. |
| `customer_id` | Optional | string or null | ID of the customer on the refunded order or payment. Absent when neither has one. `customer_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributescustomer_id). |
| `failure_reason` | Optional | string or null | A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure. Values: `"refund_failed"`, `"refund_abandoned"`. `failure_reason`: [declared alternatives](../models/WebhookSnapshotBuyerRefundPreviousAttributes.md#webhooksnapshotbuyerrefundpreviousattributesfailure_reason). |
| `invoice_id` | Optional | string or null | The invoice for a refund issued through a credit note or a direct refund that claimed credit from a note. `invoice_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesinvoice_id). |
| `line_item_allocations` | Optional | Array of [RefundLineItemAllocationPreviousAttributes](../models/RefundLineItemAllocationPreviousAttributes.md#refundlineitemallocationpreviousattributes) or null | How the refund applied to each order line item it covered, with quantity, tax, and adjustments. `line_item_allocations`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesline_item_allocations). |
| `order` | Optional | [BuyerExpandedOrderSummaryPreviousAttributes](../models/BuyerExpandedOrderSummaryPreviousAttributes.md#buyerexpandedordersummarypreviousattributes) or null | The order summary for `order_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. |
| `order_edit_id` | Optional | string or null | ID of the paid-order edit that created this refund. Present only on refunds issued through an order edit. `order_edit_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesorder_edit_id). |
| `order_id` | Optional | string or null | ID of the order the refund was issued against. For a refund with `reason` `payment_returned`, the order the returned payment was for; the order never received this money. Absent for a refund of a payment that has no order, and for a standalone gift card refund. `order_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesorder_id). |
| `origin` | Optional | string or null | `flint` for a refund created in Flint, or `provider_dashboard` for a refund made outside Flint on a payment Flint created. Values: `"flint"`, `"provider_dashboard"`, `"imported"`. `origin`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesorigin). |
| `payment_intent` | Optional | [BuyerExpandedPaymentIntentSummaryPreviousAttributes](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributes.md#buyerexpandedpaymentintentsummarypreviousattributes) or null | The payment summary for `payment_intent_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. |
| `payment_intent_id` | Optional | string or null | ID of the payment the refund was issued against, when it targeted one payment. `payment_refunds` lists every payment it returned money through. `payment_intent_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributespayment_intent_id). |
| `payment_refunds` | Optional | Array of [BuyerPaymentRefundPreviousAttributes](../models/BuyerPaymentRefundPreviousAttributes.md#buyerpaymentrefundpreviousattributes) or null | The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit. `payment_refunds`: [declared alternatives](../models/WebhookSnapshotBuyerRefundPreviousAttributes.md#webhooksnapshotbuyerrefundpreviousattributespayment_refunds). |
| `pending_reason` | Optional | string or null | Why a pending refund is waiting. `null` when the refund has no reported hold or its status is no longer `pending`. Values: `"manual_review"`, `"awaiting_split_recovery"`, `null`. `pending_reason`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributespending_reason). |
| `processed_by` | Optional | string or null | Who moved or is moving the money for this refund. Flint processes refunds through a processor or a gift card; merchant means the merchant returned the money outside Flint and recorded it here. Existing refunds are processed by Flint. Values: `"flint"`, `"merchant"`. `processed_by`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesprocessed_by). |
| `reason` | Optional | string or null | `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers. Values: `"payment_returned"`, `null`. `reason`: [declared alternatives](../models/WebhookSnapshotBuyerRefundPreviousAttributes.md#webhooksnapshotbuyerrefundpreviousattributesreason). |
| `reason_message` | Optional | string or null | Note explaining the refund, up to 1,024 characters. `reason_message`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesreason_message). |
| `refund_id` | Optional | string or null | Unique identifier for this refund, prefixed `ref_`. `refund_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesrefund_id). |
| `refund_reference` | Optional | string or null | The merchant's opaque check, wire, or other reference for money returned outside Flint, preserved exactly. Present only when processed_by is merchant and a reference was supplied. external_reference_id is the merchant's own refund ID. `refund_reference`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesrefund_reference). |
| `refunded_at` | Optional | string or null | When the merchant reports that the money was returned outside Flint. Present only when processed_by is merchant. `refunded_at`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesrefunded_at). |
| `refunded_tip_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Share of `amount_money` that refunds tips. `refunded_tip_money`: [declared alternatives](../models/BuyerPaymentRefundPreviousAttributes.md#buyerpaymentrefundpreviousattributesrefunded_tip_money). |
| `return_id` | Optional | string or null | ID of the return this refund paid out. Present only on refunds issued by a return. `return_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesreturn_id). |
| `return_resolution_id` | Optional | string or null | ID of the return resolution that issued this refund. Present only on refunds issued by a return. `return_resolution_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesreturn_resolution_id). |
| `status` | Optional | string or null | Summary of payment_refunds and tender_allocations. Only failed is final: succeeded and partially_succeeded can still change when a bank rejects a refund after accepting it. A refund Flint made to return a payment it couldn't accept goes from succeeded back to pending, with pending_reason manual_review, when a bank reverses it. Follow refund.created when it is accepted, refund.succeeded, refund.partially_succeeded, or refund.failed when its outcome changes, and refund.updated for other changes. Values: `"pending"`, `"succeeded"`, `"partially_succeeded"`, `"failed"`. `status`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesstatus). |
| `succeeded_at` | Optional | string or null | When `status` first became `succeeded`. For a refund with `payment_refunds` or `tender_allocations`, it's when the last of them first succeeded, so it equals the latest `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while `status` is `succeeded`; absent for every other status, including `partially_succeeded` and a refund that failed after it succeeded. A refund that succeeds again shows its first success time. `succeeded_at`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributessucceeded_at). |
| `tax_breakdown_refunds` | Optional | Array of [RefundTaxBreakdownRefundPreviousAttributes](../models/RefundTaxBreakdownRefundPreviousAttributes.md#refundtaxbreakdownrefundpreviousattributes) or null | Tax reversed on order-level charges and flat taxes, one entry per tax breakdown. Tax reversed on line items is in `line_item_allocations[].tax_breakdown_refunds`. `tax_breakdown_refunds`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributestax_breakdown_refunds). |
| `tender_allocations` | Optional | Array of [RefundTenderAllocationPreviousAttributes](../models/RefundTenderAllocationPreviousAttributes.md#refundtenderallocationpreviousattributes) or null | Every tender the refund drew from, payment or gift card, with its amount, tip share, status, and destination. `tender_allocations`: [declared alternatives](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributestender_allocations). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at). |
| `version` | Optional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributes.md#buyerexpandedpaymentintentsummarypreviousattributesversion). |

### WebhookSnapshotBuyerRefundPreviousAttributes.amount_money

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.amount_money](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesamount_money).

### WebhookSnapshotBuyerRefundPreviousAttributes.created_at

Declared alternatives: [ApiKeyRevokedEvent.data.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at).

### WebhookSnapshotBuyerRefundPreviousAttributes.credit_adjustment_money

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.credit_adjustment_money](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributescredit_adjustment_money).

### WebhookSnapshotBuyerRefundPreviousAttributes.credit_note_id

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.credit_note_id](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributescredit_note_id).

### WebhookSnapshotBuyerRefundPreviousAttributes.customer_id

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.customer_id](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributescustomer_id).

### WebhookSnapshotBuyerRefundPreviousAttributes.failure_reason

### WebhookSnapshotBuyerRefundPreviousAttributes.failure_reason variant 1

anyOf variant 1: A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure..

- Value shape: string. A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure. Values: `"refund_failed"`, `"refund_abandoned"`.

### WebhookSnapshotBuyerRefundPreviousAttributes.failure_reason variant 2

anyOf variant 2.

- Value shape: null. A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure. 

### WebhookSnapshotBuyerRefundPreviousAttributes.invoice_id

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.invoice_id](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesinvoice_id).

### WebhookSnapshotBuyerRefundPreviousAttributes.line_item_allocations

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.line_item_allocations](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesline_item_allocations).

### WebhookSnapshotBuyerRefundPreviousAttributes.order_edit_id

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.order_edit_id](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesorder_edit_id).

### WebhookSnapshotBuyerRefundPreviousAttributes.order_id

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.order_id](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesorder_id).

### WebhookSnapshotBuyerRefundPreviousAttributes.origin

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.origin](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesorigin).

### WebhookSnapshotBuyerRefundPreviousAttributes.payment_intent_id

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.payment_intent_id](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributespayment_intent_id).

### WebhookSnapshotBuyerRefundPreviousAttributes.payment_refunds

### WebhookSnapshotBuyerRefundPreviousAttributes.payment_refunds variant 1

anyOf variant 1: The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit..

- Value shape: Array of [BuyerPaymentRefundPreviousAttributes](../models/BuyerPaymentRefundPreviousAttributes.md#buyerpaymentrefundpreviousattributes). The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit. 

### WebhookSnapshotBuyerRefundPreviousAttributes.payment_refunds variant 2

anyOf variant 2.

- Value shape: null. The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit. 

### WebhookSnapshotBuyerRefundPreviousAttributes.pending_reason

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.pending_reason](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributespending_reason).

### WebhookSnapshotBuyerRefundPreviousAttributes.processed_by

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.processed_by](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesprocessed_by).

### WebhookSnapshotBuyerRefundPreviousAttributes.reason

### WebhookSnapshotBuyerRefundPreviousAttributes.reason variant 1

anyOf variant 1: `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers..

- Value shape: string. `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers. Values: `"payment_returned"`, `null`.

### WebhookSnapshotBuyerRefundPreviousAttributes.reason variant 2

anyOf variant 2.

- Value shape: null. `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers. 

### WebhookSnapshotBuyerRefundPreviousAttributes.reason_message

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.reason_message](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesreason_message).

### WebhookSnapshotBuyerRefundPreviousAttributes.refund_id

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.refund_id](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesrefund_id).

### WebhookSnapshotBuyerRefundPreviousAttributes.refund_reference

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.refund_reference](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesrefund_reference).

### WebhookSnapshotBuyerRefundPreviousAttributes.refunded_at

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.refunded_at](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesrefunded_at).

### WebhookSnapshotBuyerRefundPreviousAttributes.refunded_tip_money

Declared alternatives: [BuyerPaymentRefundPreviousAttributes.refunded_tip_money](../models/BuyerPaymentRefundPreviousAttributes.md#buyerpaymentrefundpreviousattributesrefunded_tip_money).

### WebhookSnapshotBuyerRefundPreviousAttributes.return_id

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.return_id](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesreturn_id).

### WebhookSnapshotBuyerRefundPreviousAttributes.return_resolution_id

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.return_resolution_id](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesreturn_resolution_id).

### WebhookSnapshotBuyerRefundPreviousAttributes.status

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.status](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributesstatus).

### WebhookSnapshotBuyerRefundPreviousAttributes.succeeded_at

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.succeeded_at](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributessucceeded_at).

### WebhookSnapshotBuyerRefundPreviousAttributes.tax_breakdown_refunds

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.tax_breakdown_refunds](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributestax_breakdown_refunds).

### WebhookSnapshotBuyerRefundPreviousAttributes.tender_allocations

Declared alternatives: [RefundFailedInstalledMerchantsEvent.data.previous_attributes.tender_allocations](../models/RefundFailedInstalledMerchantsEvent.md#refundfailedinstalledmerchantseventdataprevious_attributestender_allocations).

### WebhookSnapshotBuyerRefundPreviousAttributes.updated_at

Declared alternatives: [ApiKeyRevokedEvent.data.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdataprevious_attributescreated_at).

### WebhookSnapshotBuyerRefundPreviousAttributes.version

Declared alternatives: [BuyerExpandedPaymentIntentSummaryPreviousAttributes.version](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributes.md#buyerexpandedpaymentintentsummarypreviousattributesversion).

