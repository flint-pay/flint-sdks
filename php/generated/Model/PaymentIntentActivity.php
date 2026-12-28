<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'other'|'created'|'updated'|'status_changed'|'failed'|'canceled'|'expired'|'refund_created'|'refund_status_changed'|'dispute_status_changed'|'receipt_sent'|'receipt_queued'|'receipt_delivery_failed'|string $activity_type What kind of change this entry records.
 * @property-read \Flint\Model\PaymentActivityActor|null $actor Identity that initiated this action, with its label recorded at the time. Null when the action was automated or no initiating merchant identity was recorded. Refund creation retains its initiating actor when a worker processes it. Later processor updates are automated activity.
 * @property-read string|null $checkout_session_id ID of the checkout session that created the payment intent. Present only on `created` entries, when the payment intent has no order.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $description Short human-readable summary of the change. It doesn't carry processor diagnostics, so read the referenced resource for details.
 * @property-read string|null $dispute_id ID of the dispute this entry is about. Present on dispute entries.
 * @property-read 'none'|'inquiry_needs_response'|'inquiry_under_review'|'inquiry_closed'|'needs_response'|'under_review'|'won'|'lost'|'prevented'|'other'|string|null $from_dispute_status The payment's dispute status before the change. Present on `dispute_status_changed` entries.
 * @property-read 'requires_payment_method'|'requires_confirmation'|'requires_action'|'processing'|'requires_capture'|'canceled'|'succeeded'|'expired'|string|null $from_status The payment intent's status before the change. Present on entries that record a status change.
 * @property-read string|null $order_id ID of the order the payment intent belongs to. Present only on `created` entries, and only when the payment intent belongs to an order.
 * @property-read string $payment_intent_activity_id Flint ID of this activity entry.
 * @property-read string|null $refund_id ID of the refund this entry is about. Present on refund entries.
 * @property-read 'none'|'inquiry_needs_response'|'inquiry_under_review'|'inquiry_closed'|'needs_response'|'under_review'|'won'|'lost'|'prevented'|'other'|string|null $to_dispute_status The payment's dispute status after the change. Present on `dispute_status_changed` entries.
 * @property-read 'requires_payment_method'|'requires_confirmation'|'requires_action'|'processing'|'requires_capture'|'canceled'|'succeeded'|'expired'|string|null $to_status The payment intent's status after the change. Present on entries that record a status change.
 */
class PaymentIntentActivity extends \Flint\FlintObject
{
    protected const FIELDS = ['activity_type', 'actor', 'checkout_session_id', 'created_at', 'description', 'dispute_id', 'from_dispute_status', 'from_status', 'order_id', 'payment_intent_activity_id', 'refund_id', 'to_dispute_status', 'to_status'];
    protected const TYPES = [
        'actor' => \Flint\Model\PaymentActivityActor::class,
    ] + parent::TYPES;
}
