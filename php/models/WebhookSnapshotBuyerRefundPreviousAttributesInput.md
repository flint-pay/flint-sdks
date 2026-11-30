[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## WebhookSnapshotBuyerRefundPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Total refunded across all tenders, including `refunded_tip_money`. |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `credit_adjustment_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Money paid for Return resolution credits, included in amount_money. It carries no merchandise, shipping, tax, or tip allocation. Zero for refunds without credits. |
| `credit_note_id` | Optional | string or null | The credit note that requested the refund or whose balance the direct refund claimed. Omitted if a direct refund claimed more than one note. `credit_note_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributescredit_note_id). |
| `customer` | Optional | [ExpandedCustomerSummaryPreviousAttributesInput](../models/ExpandedCustomerSummaryPreviousAttributesInput.md#expandedcustomersummarypreviousattributesinput) or null | The customer summary for `customer_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. |
| `customer_id` | Optional | string or null | ID of the customer on the refunded order or payment. Absent when neither has one. `customer_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributescustomer_id). |
| `failure_reason` | Optional | string or null | A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure. Values: `"refund_failed"`, `"refund_abandoned"`. `failure_reason`: [declared alternatives](../models/WebhookSnapshotBuyerRefundPreviousAttributesInput.md#webhooksnapshotbuyerrefundpreviousattributesinputfailure_reason). |
| `invoice_id` | Optional | string or null | The invoice for a refund issued through a credit note or a direct refund that claimed credit from a note. `invoice_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesinvoice_id). |
| `line_item_allocations` | Optional | Array of [RefundLineItemAllocationPreviousAttributesInput](../models/RefundLineItemAllocationPreviousAttributesInput.md#refundlineitemallocationpreviousattributesinput) or null | How the refund applied to each order line item it covered, with quantity, tax, and adjustments. `line_item_allocations`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesline_item_allocations). |
| `order` | Optional | [BuyerExpandedOrderSummaryPreviousAttributesInput](../models/BuyerExpandedOrderSummaryPreviousAttributesInput.md#buyerexpandedordersummarypreviousattributesinput) or null | The order summary for `order_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. |
| `order_edit_id` | Optional | string or null | ID of the paid-order edit that created this refund. Present only on refunds issued through an order edit. `order_edit_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesorder_edit_id). |
| `order_id` | Optional | string or null | ID of the order the refund was issued against. For a refund with `reason` `payment_returned`, the order the returned payment was for; the order never received this money. Absent for a refund of a payment that has no order, and for a standalone gift card refund. `order_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesorder_id). |
| `origin` | Optional | string or null | `flint` for a refund created in Flint, or `provider_dashboard` for a refund made outside Flint on a payment Flint created. Values: `"flint"`, `"provider_dashboard"`, `"imported"`. `origin`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesorigin). |
| `payment_intent` | Optional | [BuyerExpandedPaymentIntentSummaryPreviousAttributesInput](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributesInput.md#buyerexpandedpaymentintentsummarypreviousattributesinput) or null | The payment summary for `payment_intent_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded. |
| `payment_intent_id` | Optional | string or null | ID of the payment the refund was issued against, when it targeted one payment. `payment_refunds` lists every payment it returned money through. `payment_intent_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributespayment_intent_id). |
| `payment_refunds` | Optional | Array of [BuyerPaymentRefundPreviousAttributesInput](../models/BuyerPaymentRefundPreviousAttributesInput.md#buyerpaymentrefundpreviousattributesinput) or null | The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit. `payment_refunds`: [declared alternatives](../models/WebhookSnapshotBuyerRefundPreviousAttributesInput.md#webhooksnapshotbuyerrefundpreviousattributesinputpayment_refunds). |
| `pending_reason` | Optional | string or null | Why a pending refund is waiting. `null` when the refund has no reported hold or its status is no longer `pending`. Values: `"manual_review"`, `"awaiting_split_recovery"`, `null`. `pending_reason`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributespending_reason). |
| `processed_by` | Optional | string or null | Who moved or is moving the money for this refund. Flint processes refunds through a processor or a gift card; merchant means the merchant returned the money outside Flint and recorded it here. Existing refunds are processed by Flint. Values: `"flint"`, `"merchant"`. `processed_by`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesprocessed_by). |
| `reason` | Optional | string or null | `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers. Values: `"payment_returned"`, `null`. `reason`: [declared alternatives](../models/WebhookSnapshotBuyerRefundPreviousAttributesInput.md#webhooksnapshotbuyerrefundpreviousattributesinputreason). |
| `reason_message` | Optional | string or null | Note explaining the refund, up to 1,024 characters. `reason_message`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesreason_message). |
| `refund_id` | Optional | string or null | Unique identifier for this refund, prefixed `ref_`. `refund_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesrefund_id). |
| `refund_reference` | Optional | string or null | The merchant's opaque check, wire, or other reference for money returned outside Flint, preserved exactly. Present only when processed_by is merchant and a reference was supplied. external_reference_id is the merchant's own refund ID. `refund_reference`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesrefund_reference). |
| `refunded_at` | Optional | string or null | When the merchant reports that the money was returned outside Flint. Present only when processed_by is merchant. `refunded_at`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesrefunded_at). |
| `refunded_tip_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | Share of `amount_money` that refunds tips. |
| `return_id` | Optional | string or null | ID of the return this refund paid out. Present only on refunds issued by a return. `return_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesreturn_id). |
| `return_resolution_id` | Optional | string or null | ID of the return resolution that issued this refund. Present only on refunds issued by a return. `return_resolution_id`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesreturn_resolution_id). |
| `status` | Optional | string or null | Summary of payment_refunds and tender_allocations. Only failed is final: succeeded and partially_succeeded can still change when a bank rejects a refund after accepting it. A refund Flint made to return a payment it couldn't accept goes from succeeded back to pending, with pending_reason manual_review, when a bank reverses it. Follow refund.created when it is accepted, refund.succeeded, refund.partially_succeeded, or refund.failed when its outcome changes, and refund.updated for other changes. Values: `"pending"`, `"succeeded"`, `"partially_succeeded"`, `"failed"`. `status`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesstatus). |
| `succeeded_at` | Optional | string or null | When `status` first became `succeeded`. For a refund with `payment_refunds` or `tender_allocations`, it's when the last of them first succeeded, so it equals the latest `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while `status` is `succeeded`; absent for every other status, including `partially_succeeded` and a refund that failed after it succeeded. A refund that succeeds again shows its first success time. `succeeded_at`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributessucceeded_at). |
| `tax_breakdown_refunds` | Optional | Array of [RefundTaxBreakdownRefundPreviousAttributesInput](../models/RefundTaxBreakdownRefundPreviousAttributesInput.md#refundtaxbreakdownrefundpreviousattributesinput) or null | Tax reversed on order-level charges and flat taxes, one entry per tax breakdown. Tax reversed on line items is in `line_item_allocations[].tax_breakdown_refunds`. `tax_breakdown_refunds`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributestax_breakdown_refunds). |
| `tender_allocations` | Optional | Array of [RefundTenderAllocationPreviousAttributesInput](../models/RefundTenderAllocationPreviousAttributesInput.md#refundtenderallocationpreviousattributesinput) or null | Every tender the refund drew from, payment or gift card, with its amount, tip share, status, and destination. `tender_allocations`: [declared alternatives](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributestender_allocations). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `version` | Optional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributesInput.md#buyerexpandedpaymentintentsummarypreviousattributesinputversion). |

### WebhookSnapshotBuyerRefundPreviousAttributesInput.created_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.credit_note_id

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.credit_note_id](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributescredit_note_id).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.customer_id

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.customer_id](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributescustomer_id).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.failure_reason

### WebhookSnapshotBuyerRefundPreviousAttributesInput.failure_reason variant 1

anyOf variant 1: A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure..

- Value shape: string. A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure. Values: `"refund_failed"`, `"refund_abandoned"`.

### WebhookSnapshotBuyerRefundPreviousAttributesInput.failure_reason variant 2

anyOf variant 2.

- Value shape: null. A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure. 

### WebhookSnapshotBuyerRefundPreviousAttributesInput.invoice_id

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.invoice_id](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesinvoice_id).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.line_item_allocations

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.line_item_allocations](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesline_item_allocations).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.order_edit_id

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.order_edit_id](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesorder_edit_id).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.order_id

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.order_id](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesorder_id).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.origin

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.origin](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesorigin).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.payment_intent_id

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.payment_intent_id](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributespayment_intent_id).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.payment_refunds

### WebhookSnapshotBuyerRefundPreviousAttributesInput.payment_refunds variant 1

anyOf variant 1: The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit..

- Value shape: Array of [BuyerPaymentRefundPreviousAttributesInput](../models/BuyerPaymentRefundPreviousAttributesInput.md#buyerpaymentrefundpreviousattributesinput). The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit. 

### WebhookSnapshotBuyerRefundPreviousAttributesInput.payment_refunds variant 2

anyOf variant 2.

- Value shape: null. The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit. 

### WebhookSnapshotBuyerRefundPreviousAttributesInput.pending_reason

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.pending_reason](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributespending_reason).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.processed_by

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.processed_by](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesprocessed_by).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.reason

### WebhookSnapshotBuyerRefundPreviousAttributesInput.reason variant 1

anyOf variant 1: `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers..

- Value shape: string. `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers. Values: `"payment_returned"`, `null`.

### WebhookSnapshotBuyerRefundPreviousAttributesInput.reason variant 2

anyOf variant 2.

- Value shape: null. `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers. 

### WebhookSnapshotBuyerRefundPreviousAttributesInput.reason_message

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.reason_message](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesreason_message).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.refund_id

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.refund_id](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesrefund_id).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.refund_reference

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.refund_reference](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesrefund_reference).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.refunded_at

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.refunded_at](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesrefunded_at).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.return_id

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.return_id](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesreturn_id).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.return_resolution_id

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.return_resolution_id](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesreturn_resolution_id).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.status

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.status](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributesstatus).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.succeeded_at

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.succeeded_at](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributessucceeded_at).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.tax_breakdown_refunds

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.tax_breakdown_refunds](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributestax_breakdown_refunds).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.tender_allocations

Declared alternatives: [RefundFailedInstalledMerchantsEventInput.data.previous_attributes.tender_allocations](../models/RefundFailedInstalledMerchantsEventInput.md#refundfailedinstalledmerchantseventinputdataprevious_attributestender_allocations).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.updated_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### WebhookSnapshotBuyerRefundPreviousAttributesInput.version

Declared alternatives: [BuyerExpandedPaymentIntentSummaryPreviousAttributesInput.version](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributesInput.md#buyerexpandedpaymentintentsummarypreviousattributesinputversion).

