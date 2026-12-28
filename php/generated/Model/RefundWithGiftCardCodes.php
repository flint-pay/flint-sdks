<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Total refunded across all tenders, including `refunded_tip_money`.
 * @property-read list<\Flint\Model\RefundChargeAllocation>|null $charge_allocations Money returned for each order charge, including subtotal, discount, and tax, combined across payment refunds.
 * @property-read list<string>|null $claimed_credit_note_ids Credit notes whose balances the direct refund claimed. Omitted when the refund was issued through a credit note.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\Money $credit_adjustment_money Money paid for Return resolution credits, included in amount_money. It carries no merchandise, shipping, tax, or tip allocation. Zero for refunds without credits.
 * @property-read string|null $credit_note_id The credit note that requested the refund or whose balance the direct refund claimed. Omitted if a direct refund claimed more than one note.
 * @property-read \Flint\Model\ExpandedCustomerSummary|null $customer
 * @property-read string|null $customer_id ID of the customer on the refunded order or payment. Absent when neither has one.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read 'expired_or_canceled_card'|'lost_or_stolen_card'|'insufficient_funds'|'insufficient_available_balance'|'declined'|'merchant_request'|'payment_disputed'|'already_refunded'|'amount_exceeds_refundable'|'refund_abandoned'|'payment_refund_failed'|'payment_refund_not_attempted'|'refund_failed'|string|null $failure_reason Why a refund failed or a payment refund was canceled. Check the remaining refundable amount before retrying a failed or canceled refund. An active dispute blocks refunds on its payment. If the buyer won, their bank returned the disputed money. A payment_returned refund that failed with refund_abandoned can't be retried through Flint: the money is in your balance. Flint hasn't repaid the buyer. Repay them another way if you haven't already. Fix the cause, then create a new refund with a new idempotency key. Unknown provider values are returned as refund_failed.
 * @property-read list<\Flint\Model\RefundGiftCardCode>|null $gift_card_codes New gift card codes recovered only within 24 hours of the original command and only while each code remains current. Omitted after the recovery window and never returned by ordinary refund reads or events.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read 'merchant'|'flint'|string $initiated_by Who decided to make this refund: `merchant` for you or your integration, `flint` for a refund Flint made on its own to return a payment it couldn't accept. Unlike a Return's `initiated_by`, it doesn't say which credential asked. Read-only.
 * @property-read string|null $invoice_id The invoice for a refund issued through a credit note or a direct refund that claimed credit from a note.
 * @property-read list<\Flint\Model\RefundLineItemAllocation>|null $line_item_allocations How the refund applied to each order line item it covered, with quantity, tax, and adjustments.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read array<string, string>|null $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $order
 * @property-read string|null $order_edit_id ID of the paid-order edit that created this refund. Present only on refunds issued through an order edit.
 * @property-read string|null $order_id ID of the order the refund was issued against. For a refund with `reason` `payment_returned`, the order the returned payment was for; the order never received this money. Absent for a refund of a payment that has no order, and for a standalone gift card refund.
 * @property-read 'flint'|'provider_dashboard'|'imported'|string $origin `flint` for a refund created in Flint, or `provider_dashboard` for a refund made outside Flint on a payment Flint created.
 * @property-read \Flint\Model\ExpandedPaymentIntentSummary|null $payment_intent
 * @property-read string|null $payment_intent_id ID of the payment the refund was issued against, when it targeted one payment. `payment_refunds` lists every payment it returned money through.
 * @property-read list<\Flint\Model\PaymentRefund>|null $payment_refunds The part of the refund returned through each payment, with its own status. Absent when the refund was all gift card credit or store credit.
 * @property-read string|null $payment_review_id ID of the payment review whose decline created this refund. Present only on refunds issued for a declined review.
 * @property-read 'manual_review'|'awaiting_split_recovery'|null|string|null $pending_reason Why a pending refund is waiting. `null` when the refund has no reported hold or its status is no longer `pending`.
 * @property-read 'flint'|'merchant'|string $processed_by Who moved or is moving the money for this refund. Flint processes refunds through a processor or a gift card; merchant means the merchant returned the money outside Flint and recorded it here. Existing refunds are processed by Flint.
 * @property-read 'duplicate'|'fraudulent'|'requested_by_customer'|'defective_product'|'wrong_item_shipped'|'never_received'|'not_as_described'|'arrived_too_late'|'customer_changed_mind'|'better_price_found'|'accidental_order'|'other'|'out_of_stock'|'payment_returned'|null|string|null $reason Why the refund was issued. It never changes how the money moves. The buyer's refund receipt shows it only for `requested_by_customer`, `duplicate`, `defective_product`, `wrong_item_shipped`, `never_received`, `not_as_described`, `arrived_too_late`, `accidental_order`, and `out_of_stock`. Only Flint sets `payment_returned`, and it can't be sent in requests. `null` when no reason was recorded.
 * @property-read string|null $reason_message Note explaining the refund, up to 1,024 characters.
 * @property-read string $refund_id
 * @property-read bool $refund_platform_fee Whether the request asked to return the platform fee on the payments this refund refunds (refund_platform_fee). Each payment refund's refunded_platform_fee_money is what it returns.
 * @property-read string|null $refund_reference The merchant's opaque check, wire, or other reference for money returned outside Flint, preserved exactly. Present only when processed_by is merchant and a reference was supplied. external_reference_id is the merchant's own refund ID.
 * @property-read string|null $refunded_at When the merchant reports that the money was returned outside Flint. Present only when processed_by is merchant.
 * @property-read \Flint\Model\Money $refunded_tip_money Share of `amount_money` that refunds tips.
 * @property-read string|null $return_id ID of the return this refund paid out. Present only on refunds issued by a return.
 * @property-read string|null $return_resolution_id ID of the return resolution that issued this refund. Present only on refunds issued by a return.
 * @property-read 'pending'|'succeeded'|'partially_succeeded'|'failed'|string $status Summary of payment_refunds and tender_allocations. Only failed is final: succeeded and partially_succeeded can still change when a bank rejects a refund after accepting it. A refund Flint made to return a payment it couldn't accept goes from succeeded back to pending, with pending_reason manual_review, when a bank reverses it. Follow refund.created when it is accepted, refund.succeeded, refund.partially_succeeded, or refund.failed when its outcome changes, and refund.updated for other changes.
 * @property-read string|null $succeeded_at When `status` first became `succeeded`. For a refund with `payment_refunds` or `tender_allocations`, it's when the last of them first succeeded, so it equals the latest `succeeded_at` among them. For a refund Flint processes, it's when Flint recorded the outcome; with `processed_by` `merchant`, it equals `refunded_at`. Present only while `status` is `succeeded`; absent for every other status, including `partially_succeeded` and a refund that failed after it succeeded. A refund that succeeds again shows its first success time.
 * @property-read list<\Flint\Model\RefundTaxBreakdownRefund>|null $tax_breakdown_refunds Tax reversed on order-level charges and flat taxes, one entry per tax breakdown. Tax reversed on line items is in `line_item_allocations[].tax_breakdown_refunds`.
 * @property-read list<\Flint\Model\RefundTenderAllocation>|null $tender_allocations Every tender the refund drew from, payment or gift card, with its amount, tip share, status, and destination.
 * @property-read list<\Flint\Model\RefundUnissuedGiftCardRecovery>|null $unissued_gift_card_recoveries Cash returned after an unissued gift card purchase refund failed. Return it through a new refund against payment_intent_id and order_line_item_id. It does not issue another card. Source remaining and pending amounts describe the entire original settlement allocation; repeated entries for that source are not additive.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class RefundWithGiftCardCodes extends \Flint\Model\Refund
{
    protected const FIELDS = ['amount_money', 'charge_allocations', 'claimed_credit_note_ids', 'created_at', 'credit_adjustment_money', 'credit_note_id', 'customer', 'customer_id', 'external_reference_id', 'failure_reason', 'gift_card_codes', 'idempotency_key', 'initiated_by', 'invoice_id', 'line_item_allocations', 'merchant_id', 'metadata', 'order', 'order_edit_id', 'order_id', 'origin', 'payment_intent', 'payment_intent_id', 'payment_refunds', 'payment_review_id', 'pending_reason', 'processed_by', 'reason', 'reason_message', 'refund_id', 'refund_platform_fee', 'refund_reference', 'refunded_at', 'refunded_tip_money', 'return_id', 'return_resolution_id', 'status', 'succeeded_at', 'tax_breakdown_refunds', 'tender_allocations', 'unissued_gift_card_recoveries', 'updated_at', 'version'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'charge_allocations' => [\Flint\Model\RefundChargeAllocation::class],
        'credit_adjustment_money' => \Flint\Model\Money::class,
        'customer' => \Flint\Model\ExpandedCustomerSummary::class,
        'gift_card_codes' => [\Flint\Model\RefundGiftCardCode::class],
        'line_item_allocations' => [\Flint\Model\RefundLineItemAllocation::class],
        'metadata' => ['*' => null],
        'order' => \Flint\Model\ExpandedOrderSummary::class,
        'payment_intent' => \Flint\Model\ExpandedPaymentIntentSummary::class,
        'payment_refunds' => [\Flint\Model\PaymentRefund::class],
        'refunded_tip_money' => \Flint\Model\Money::class,
        'tax_breakdown_refunds' => [\Flint\Model\RefundTaxBreakdownRefund::class],
        'tender_allocations' => [\Flint\Model\RefundTenderAllocation::class],
        'unissued_gift_card_recoveries' => [\Flint\Model\RefundUnissuedGiftCardRecovery::class],
    ] + parent::TYPES;
}
