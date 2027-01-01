<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'draft_created'|'issued'|'sent'|'delivery_sent'|'reminder_sent'|'viewed'|'payment_attempt_started'|'payment_applied'|'manual_payment_recorded'|'manual_payment_reversed'|'refund_succeeded'|'voided'|'token_regenerated'|'collection_blocked'|'collection_block_resolved'|'updated'|'marked_uncollectible'|'payment_processing'|'issue_failed'|'overdue'|'reminder_due'|'payment_requested'|'late_fee_due'|'late_fee_assessed'|'late_fee_waived'|'credited'|'payment_failed'|'payment_canceled'|'payment_returned'|'reopened'|'credit_note_allocated'|'credit_note_allocation_reversed'|'other'|string $activity_type What happened. other means an activity this API version doesn't describe yet. New values may be added; treat an unrecognized value like `other`.
 * @property-read string|null $actor_id Merchant ID of the actor, when actor_type is merchant. Some system activities also carry the merchant ID.
 * @property-read 'merchant'|'buyer'|'system'|string|null $actor_type Who performed the activity: the merchant (an API key or dashboard user), the buyer, or Flint on a schedule or in response to a payment event. Absent when no actor was recorded.
 * @property-read \Flint\Model\Money|null $amount_money Amount of the payment, credit allocation, refund, or late fee. Present on payment_applied, payment_failed, payment_canceled, payment_returned, credit_note_allocated, credit_note_allocation_reversed, manual_payment_recorded, manual_payment_reversed, refund_succeeded, late_fee_assessed, and late_fee_waived, and on updated when a card refund changed or a credit note refund was requested. On payment_canceled this is the attempted amount.
 * @property-read 'requested_by_customer'|'duplicate'|'fraudulent'|'abandoned'|'invoice_payment_failed'|'invoice_voided'|'order_closed'|'payment_canceled'|'payment_returned'|'expired'|string|null $cancellation_reason Why the attempt ended. Present on payment_canceled. The value is expired when the attempt reached its expiry, or payment_canceled when no specific reason was recorded.
 * @property-read 'email'|string|null $channel Delivery channel. Present on delivery_sent and reminder_sent.
 * @property-read string|null $checkout_session_id Checkout session the buyer paid through. Present on payment_attempt_started for hosted payments.
 * @property-read 'inventory_unavailable'|'inventory_restored'|string|null $collection_block_reason Why collection was blocked or unblocked. Present on collection_blocked and collection_block_resolved.
 * @property-read string $created_at When the activity happened.
 * @property-read string|null $credit_note_allocation_id The reversed credit note allocation. Present on credit_note_allocation_reversed.
 * @property-read string|null $credit_note_id Credit note that changed the balance. Present on credit_note_allocated, credit_note_allocation_reversed, and on updated when a credit note refund was requested or changed.
 * @property-read string|null $credit_note_number Number printed on the credit note. Present on credit_note_allocated and credit_note_allocation_reversed.
 * @property-read \Flint\Model\Money|null $credited_money Total credit applied to the invoice. Present on credited.
 * @property-read string $description Human-readable Flint description of the activity.
 * @property-read string|null $dispute_id Bank return case. Present on payment_returned.
 * @property-read string|null $due_at The due date associated with the activity, as a timestamp. Present on payment_requested, overdue, reminder_due, and late_fee_due.
 * @property-read string|null $error_code Public error code of the failed scheduled issue. Present on issue_failed.
 * @property-read \Flint\Model\Money|null $expected_amount_money Amount the processing payment is expected to settle. Present on payment_processing.
 * @property-read string $invoice_activity_id Flint invoice activity ID. IDs begin with inevt_.
 * @property-read string|null $invoice_delivery_attempt_id The delivery attempt that sent the email. Present on delivery_sent and reminder_sent.
 * @property-read string $invoice_id Invoice whose history contains this activity and owns its referenced delivery attempt, late fee, or manual payment.
 * @property-read string|null $invoice_late_fee_id The late fee. Present on late_fee_assessed and late_fee_waived.
 * @property-read string|null $invoice_manual_payment_id The manual payment. Present on manual_payment_recorded and manual_payment_reversed.
 * @property-read string|null $invoice_payment_attempt_id The payment attempt. Present on payment_attempt_started, payment_processing, payment_failed, and payment_canceled.
 * @property-read string|null $invoice_schedule_entry_id Schedule entry the activity applies to. Present on payment_requested, overdue, reminder_due, late_fee_due, late_fee_assessed, and late_fee_waived when the invoice has a payment schedule.
 * @property-read string|null $payment_failure_code Public payment failure code, when known. Present on payment_failed.
 * @property-read string|null $payment_intent_id Payment intent whose funds were applied or returned. Present on payment_applied and payment_returned, and on payment_canceled when an intent was linked.
 * @property-read 'card'|'ach_debit'|string|null $rail Payment rail. Present on payment_processing, payment_failed, and payment_returned.
 * @property-read string|null $refund_id Related refund. Present on refund_succeeded, and on updated when a card refund changed or a credit note refund was requested or changed. Read the refund for its current status.
 * @property-read string|null $to_email Recipient of the email. Present on delivery_sent and reminder_sent.
 * @property-read \Flint\Model\Money|null $written_off_money Balance written off. Present on marked_uncollectible.
 */
class InvoiceActivity extends \Flint\FlintObject
{
    protected const FIELDS = ['activity_type', 'actor_id', 'actor_type', 'amount_money', 'cancellation_reason', 'channel', 'checkout_session_id', 'collection_block_reason', 'created_at', 'credit_note_allocation_id', 'credit_note_id', 'credit_note_number', 'credited_money', 'description', 'dispute_id', 'due_at', 'error_code', 'expected_amount_money', 'invoice_activity_id', 'invoice_delivery_attempt_id', 'invoice_id', 'invoice_late_fee_id', 'invoice_manual_payment_id', 'invoice_payment_attempt_id', 'invoice_schedule_entry_id', 'payment_failure_code', 'payment_intent_id', 'rail', 'refund_id', 'to_email', 'written_off_money'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'credited_money' => \Flint\Model\Money::class,
        'expected_amount_money' => \Flint\Model\Money::class,
        'written_off_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
