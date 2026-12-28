<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The amount requested from the buyer, including any tip_money. Capturing doesn't change it: after a partial capture it still shows the requested amount, and captured_money shows what was collected. On a standalone payment intent, PATCH can change it only before the first confirmation attempt. An amount_money or tip_money change that leaves too little for stored splits returns LIMIT_EXCEEDED at the changed field with minimum_money.
 * @property-read 'automatic'|'manual'|string|null $capture_method When money is collected. Defaults to automatic.
 * @property-read string|null $created_at RFC3339 timestamp.
 * @property-read string|null $customer_id Customer linked to this payment intent.
 * @property-read 'none'|'inquiry_needs_response'|'inquiry_under_review'|'inquiry_closed'|'needs_response'|'under_review'|'won'|'lost'|'prevented'|'other'|string $dispute_status Dispute state of this payment. none means no dispute or inquiry is open or recorded. The inquiry_ values track an issuer inquiry or early warning that isn't a chargeback. Read the dispute with GET /v1/disputes for its deadline and evidence.
 * @property-read string|null $order_id Order this payment intent belongs to. Create it through the order and confirm it with POST /v1/orders/{order_id}/pay. Capture and cancel use POST /v1/payment-intents/{payment_intent_id}/capture or /cancel for every payment intent. Order-owned intents accept PATCH for metadata and external_reference_id.
 * @property-read string $payment_intent_id Flint payment intent ID.
 * @property-read \Flint\Model\PaymentSourceSummary|null $payment_source Summary of the card or bank account used for the payment. Absent until a payment source is attached.
 * @property-read 'none'|'partially_refunded'|'refunded'|string|null $refund_status How much of captured_money has been refunded to the original payment method, based on refunded_money.
 * @property-read 'requires_payment_method'|'requires_confirmation'|'requires_action'|'processing'|'requires_capture'|'canceled'|'succeeded'|'expired'|string $status Lifecycle status. requires_payment_method covers both a new payment intent and one whose last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired are final. Refunds and disputes never change status.
 * @property-read list<'confirm'|'capture'|'cancel'|string>|null $supported_actions Verbs this payment intent accepts now, each a POST to /v1/payment-intents/{payment_intent_id}/{action}. The list includes stored order facts and can change without a payment intent version change. During a merchant review that pauses captures, live responses omit capture. Order legs list confirm when a single leg can pay the order or an open attempt can continue it. Several unpaid legs, selected gift cards, or automatic tax with a leg below the balance require pay_order instead. Invoice payments list only cancel. An unused first-period subscription payment lists cancel once the subscription is canceled. Order edit payments list confirm while awaiting payment details or action. A listed action can still be refused due to an open risk review, an order payment attempt, a closed order, or the merchant account. A managed_by_owner refusal names the owner and its command in remediation.next_actions. The merchant list is credential-independent. Checkout credentials receive that list filtered to confirm and cancel on their own session's intents, never capture. Customer sessions omit this field. New actions may be added. Always present with merchant credentials.
 * @property-read string|null $updated_at RFC3339 timestamp.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class ExpandedPaymentIntentSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'capture_method', 'created_at', 'customer_id', 'dispute_status', 'order_id', 'payment_intent_id', 'payment_source', 'refund_status', 'status', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'payment_source' => \Flint\Model\PaymentSourceSummary::class,
    ] + parent::TYPES;
}
