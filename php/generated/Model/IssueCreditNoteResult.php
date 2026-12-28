<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CreditNote $credit_note The issued credit note. Its version is the target of expected_version.
 * @property-read \Flint\Model\CreditNoteAllocation|null $credit_note_allocation The linked allocation, present when allocation was requested. Its idempotency_key is the issue request's Idempotency-Key.
 * @property-read \Flint\Model\Invoice $invoice The invoice state after the credit note was issued.
 * @property-read \Flint\Model\Refund|null $refund The linked refund, present when refund was requested. A pending refund has been accepted but has not completed.
 */
class IssueCreditNoteResult extends \Flint\FlintObject
{
    protected const FIELDS = ['credit_note', 'credit_note_allocation', 'invoice', 'refund'];
    protected const TYPES = [
        'credit_note' => \Flint\Model\CreditNote::class,
        'credit_note_allocation' => \Flint\Model\CreditNoteAllocation::class,
        'invoice' => \Flint\Model\Invoice::class,
        'refund' => \Flint\Model\Refund::class,
    ] + parent::TYPES;
}
