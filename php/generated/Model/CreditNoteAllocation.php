<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $allocated_at When the credit was applied to the invoice balance.
 * @property-read \Flint\Model\Money $amount_money Credit applied to the invoice balance.
 * @property-read string $credit_note_allocation_id Unique identifier of the allocation.
 * @property-read string $credit_note_id The credit note whose credit was applied.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read string $invoice_id The invoice whose balance the credit reduced.
 * @property-read string|null $reversed_at When the allocation was reversed and its credit returned. Absent while the allocation stands.
 * @property-read list<'reverse'|string> $supported_actions Lifecycle actions Flint accepts for this resource now, based on stored state. Independent of the caller's permissions; each action still requires its route's scope. Always [] when no action is available.
 */
class CreditNoteAllocation extends \Flint\FlintObject
{
    protected const FIELDS = ['allocated_at', 'amount_money', 'credit_note_allocation_id', 'credit_note_id', 'idempotency_key', 'invoice_id', 'reversed_at', 'supported_actions'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
