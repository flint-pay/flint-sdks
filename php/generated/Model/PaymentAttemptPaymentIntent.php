<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The amount requested from the buyer, including any tip_money. Capturing doesn't change it: after a partial capture it still shows the requested amount, and captured_money shows what was collected. On a standalone payment intent, PATCH can change it only before the first confirmation attempt. An amount_money or tip_money change that leaves too little for stored splits returns LIMIT_EXCEEDED at the changed field with minimum_money.
 * @property-read string|null $authorization_expires_at Effective Flint capture deadline, equal to the earlier of the provider capture deadline and this attempt's sealed resource guarantee. Capture is refused at or after this time, even while status is requires_capture. Omitted until a hold is placed.
 * @property-read \Flint\Model\Money|null $capturable_money Payment intent's stored capturable amount. A positive amount does not override authorization_expires_at or the payment status.
 * @property-read \Flint\Model\Money|null $captured_money Money collected through this payment, once nothing more can be collected. Positive when money was collected, including a payment Flint couldn't accept and is refunding (the payment intent's cancellation_reason is payment_returned). Zero when nothing was collected, for example after a decline or a released authorization. Absent while the outcome can still change, such as an ACH debit that hasn't settled or an open hold.
 * @property-read \Flint\Model\PaymentErrorSummary|null $last_payment_error The most recent payment error recorded on this payment, when it has a public error code. Absent when none is recorded.
 * @property-read string $payment_intent_id Flint payment intent ID.
 * @property-read string|null $reader_id The reader the payment is or was last presented on. Set when Flint presents it and kept afterward. While processing or requires_action with a reader_id and no payment_source.card.card_present, the payment is on that reader now. After a card is read, the payment can stay processing while Flint captures it.
 * @property-read 'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|'card_present'|string|null $selected_payment_option Payment option used by this leg, using the same values as PaymentIntent.selected_payment_option. Fixed when the attempt becomes terminal. Omitted when no payment option has been selected.
 * @property-read 'requires_payment_method'|'requires_confirmation'|'requires_action'|'processing'|'requires_capture'|'canceled'|'succeeded'|'expired'|string $status Lifecycle status. requires_payment_method covers both a new payment intent and one whose last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired are final. Refunds and disputes never change status.
 * @property-read list<'confirm'|'capture'|'cancel'|string>|null $supported_actions Actions available on the corresponding PaymentIntent, including whether capture is available during merchant review. An attempt's historical legs list no actions. Present on merchant reads. Always present with merchant credentials.
 * @property-read \Flint\Model\Money $tip_money The part of `amount_money` that is a tip. Zero when the payment carries no tip.
 */
class PaymentAttemptPaymentIntent extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'authorization_expires_at', 'capturable_money', 'captured_money', 'last_payment_error', 'payment_intent_id', 'reader_id', 'selected_payment_option', 'status', 'supported_actions', 'tip_money'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'capturable_money' => \Flint\Model\Money::class,
        'captured_money' => \Flint\Model\Money::class,
        'last_payment_error' => \Flint\Model\PaymentErrorSummary::class,
        'tip_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
