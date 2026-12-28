<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Full amount received, including any principal and late fees covered.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read string $invoice_id The invoice this payment was recorded against.
 * @property-read string $invoice_manual_payment_id Stable payment ID. IDs begin with omp_. Gift card loads funded by this payment expose this value as source.order_manual_payment_id.
 * @property-read string|null $note Note about the offline payment, up to 4096 characters.
 * @property-read string|null $payment_reference Caller-owned check, wire, or bank reference, stored unmodified.
 * @property-read string $received_at When the payment was received.
 * @property-read string|null $reversal_note Note supplied when reversing the payment. Present only when reversed and a note was supplied.
 * @property-read string|null $reversed_at When the payment was reversed. Present only when reversed.
 * @property-read 'recorded'|'reversed'|string $status Whether the payment is recorded or has been reversed in full.
 * @property-read list<'reverse'|string> $supported_actions Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available.
 */
class InvoiceManualPayment extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'idempotency_key', 'invoice_id', 'invoice_manual_payment_id', 'note', 'payment_reference', 'received_at', 'reversal_note', 'reversed_at', 'status', 'supported_actions'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
