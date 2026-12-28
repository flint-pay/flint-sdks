<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $canceled_at When the attempt was canceled. An attempt canceled with its checkout session before payment started may not have it.
 * @property-read string|null $cancellation_requested_at When cancellation of this attempt was last requested. It stays set when the payment processor refuses the cancellation or the payment settles first, so read status and canceled_at for the outcome.
 * @property-read string|null $checkout_session_id The hosted or headless checkout session the buyer pays through. Absent for automatic charges.
 * @property-read \Flint\Model\Money $expected_amount_money The amount this attempt collects: the outstanding balance, or the targeted schedule entry's outstanding amount.
 * @property-read string|null $expires_at When a checkout attempt expires, matching its checkout session. Absent for automatic charges.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field.
 * @property-read string $invoice_id The invoice this attempt collects.
 * @property-read string $invoice_payment_attempt_id Flint invoice payment attempt ID.
 * @property-read string|null $invoice_schedule_entry_id The schedule entry this attempt collects. Absent when the attempt collects the invoice balance.
 * @property-read \Flint\Model\PaymentErrorSummary|null $last_payment_error Why the payment failed. Present only when status is failed.
 * @property-read string|null $payment_intent_id The payment intent behind this attempt. Absent until payment starts, such as a hosted attempt the buyer hasn't paid yet.
 * @property-read 'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|string|null $payment_option The payment option for this attempt, present when Flint can identify it. For older ACH debit attempts, Flint uses the recorded rail.
 * @property-read 'card'|'ach_debit'|'gift_card'|string $rail How the attempt collects: card, including Apple Pay, Google Pay, and Affirm, or ACH debit.
 * @property-read string|null $settled_at When this attempt first settled successfully. Duplicate payment notifications preserve this timestamp.
 * @property-read string|null $started_at When the attempt was created.
 * @property-read 'open'|'succeeded'|'failed'|'canceled'|'expired'|'processing'|string $status Current payment attempt status. succeeded means this attempt completed successfully, even if the invoice still has an outstanding balance. invoice_payment_attempt.succeeded reports that completion.
 * @property-read list<'cancel'|string> $supported_actions Lifecycle actions accepted now. An open or processing attempt can be canceled; the payment processor can still refuse cancellation.
 * @property-read string $updated_at When this attempt last changed. Duplicate payment notifications preserve this timestamp.
 */
class InvoicePaymentAttempt extends \Flint\FlintObject
{
    protected const FIELDS = ['canceled_at', 'cancellation_requested_at', 'checkout_session_id', 'expected_amount_money', 'expires_at', 'idempotency_key', 'invoice_id', 'invoice_payment_attempt_id', 'invoice_schedule_entry_id', 'last_payment_error', 'payment_intent_id', 'payment_option', 'rail', 'settled_at', 'started_at', 'status', 'supported_actions', 'updated_at'];
    protected const TYPES = [
        'expected_amount_money' => \Flint\Model\Money::class,
        'last_payment_error' => \Flint\Model\PaymentErrorSummary::class,
    ] + parent::TYPES;
}
