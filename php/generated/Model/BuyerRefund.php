<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Total refunded across all tenders, including `refunded_tip_money`.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\Money $credit_adjustment_money Money paid for Return resolution credits, included in amount_money. It carries no merchandise, shipping, tax, or tip allocation. Zero for refunds without credits.
 * @property-read string|null $credit_note_id The credit note that requested the refund or whose balance the direct refund claimed. Omitted if a direct refund claimed more than one note.
 * @property-read \Flint\Model\ExpandedCustomerSummary|null $customer The customer summary for `customer_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded.
 * @property-read string|null $customer_id ID of the customer on the refunded order or payment. Absent when neither has one.
 * @property-read 'refund_failed'|'refund_abandoned'|string|null $failure_reason A coarse buyer-visible failure category. refund_abandoned means the refund could not be completed; contact the store to get your money back. refund_failed means the refund failed. Omitted when there is no failure.
 * @property-read string|null $invoice_id The invoice for a refund issued through a credit note or a direct refund that claimed credit from a note.
 * @property-read list<\Flint\Model\RefundLineItemAllocation>|null $line_item_allocations How the refund applied to each order line item it covered, with quantity, tax, and adjustments.
 * @property-read \Flint\Model\BuyerExpandedOrderSummary|null $order The order summary for `order_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded.
 * @property-read string|null $order_edit_id ID of the paid-order edit that created this refund. Present only on refunds issued through an order edit.
 * @property-read string|null $order_id ID of the order the refund was issued against. For a refund with `reason` `payment_returned`, the order the returned payment was for; the order never received this money. Absent for a refund of a payment that has no order, and for a standalone gift card refund.
 * @property-read 'flint'|'provider_dashboard'|'imported'|string $origin `flint` for a refund created in Flint, or `provider_dashboard` for a refund made outside Flint on a payment Flint created.
 * @property-read \Flint\Model\BuyerExpandedPaymentIntentSummary|null $payment_intent The payment summary for `payment_intent_id`. Buyer refund endpoints take no `expand` parameter, so it is never expanded here. `null` when the refund is not expanded.
 * @property-read string|null $payment_intent_id ID of the payment the refund was issued against, when it targeted one payment. `payment_refunds` lists every payment it returned money through.
 * @property-read list<\Flint\Model\BuyerPaymentRefund>|null $payment_refunds The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit.
 * @property-read 'manual_review'|'awaiting_split_recovery'|null|string|null $pending_reason Why a pending refund is waiting. `null` when the refund has no reported hold or its status is no longer `pending`.
 * @property-read 'flint'|'merchant'|string $processed_by Who moved or is moving the money for this refund. Flint processes refunds through a processor or a gift card; merchant means the merchant returned the money outside Flint and recorded it here. Existing refunds are processed by Flint.
 * @property-read 'payment_returned'|null|string|null $reason `payment_returned` when Flint refunded a payment it couldn't apply to the order. `null` when the store made the refund, because a store's reasons aren't shared with buyers.
 * @property-read string|null $reason_message Note explaining the refund, up to 1,024 characters.
 * @property-read string $refund_id Unique identifier for this refund, prefixed `ref_`.
 * @property-read string|null $refund_reference The merchant's opaque check, wire, or other reference for money returned outside Flint, preserved exactly. Present only when processed_by is merchant and a reference was supplied. external_reference_id is the merchant's own refund ID.
 * @property-read string|null $refunded_at When the merchant reports that the money was returned outside Flint. Present only when processed_by is merchant.
 * @property-read \Flint\Model\Money $refunded_tip_money Share of `amount_money` that refunds tips.
 * @property-read string|null $return_id ID of the return this refund paid out. Present only on refunds issued by a return.
 * @property-read string|null $return_resolution_id ID of the return resolution that issued this refund. Present only on refunds issued by a return.
 * @property-read 'pending'|'succeeded'|'partially_succeeded'|'failed'|string $status Summary of payment_refunds and tender_allocations. Only failed is final: succeeded and partially_succeeded can still change when a bank rejects a refund after accepting it. A refund Flint made to return a payment it couldn't accept goes from succeeded back to pending, with pending_reason manual_review, when a bank reverses it. Follow refund.created when it is accepted, refund.succeeded, refund.partially_succeeded, or refund.failed when its outcome changes, and refund.updated for other changes.
 * @property-read string|null $succeeded_at When `status` first became `succeeded`. For a refund with `payment_refunds` or `tender_allocations`, it's when the last of them first succeeded, so it equals the latest `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while `status` is `succeeded`; absent for every other status, including `partially_succeeded` and a refund that failed after it succeeded. A refund that succeeds again shows its first success time.
 * @property-read list<\Flint\Model\RefundTaxBreakdownRefund>|null $tax_breakdown_refunds Tax reversed on order-level charges and flat taxes, one entry per tax breakdown. Tax reversed on line items is in `line_item_allocations[].tax_breakdown_refunds`.
 * @property-read list<\Flint\Model\RefundTenderAllocation>|null $tender_allocations Every tender the refund drew from, payment or gift card, with its amount, tip share, status, and destination.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class BuyerRefund extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'created_at', 'credit_adjustment_money', 'credit_note_id', 'customer', 'customer_id', 'failure_reason', 'invoice_id', 'line_item_allocations', 'order', 'order_edit_id', 'order_id', 'origin', 'payment_intent', 'payment_intent_id', 'payment_refunds', 'pending_reason', 'processed_by', 'reason', 'reason_message', 'refund_id', 'refund_reference', 'refunded_at', 'refunded_tip_money', 'return_id', 'return_resolution_id', 'status', 'succeeded_at', 'tax_breakdown_refunds', 'tender_allocations', 'updated_at', 'version'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'credit_adjustment_money' => \Flint\Model\Money::class,
        'customer' => \Flint\Model\ExpandedCustomerSummary::class,
        'line_item_allocations' => [\Flint\Model\RefundLineItemAllocation::class],
        'order' => \Flint\Model\BuyerExpandedOrderSummary::class,
        'payment_intent' => \Flint\Model\BuyerExpandedPaymentIntentSummary::class,
        'payment_refunds' => [\Flint\Model\BuyerPaymentRefund::class],
        'refunded_tip_money' => \Flint\Model\Money::class,
        'tax_breakdown_refunds' => [\Flint\Model\RefundTaxBreakdownRefund::class],
        'tender_allocations' => [\Flint\Model\RefundTenderAllocation::class],
    ] + parent::TYPES;
}
