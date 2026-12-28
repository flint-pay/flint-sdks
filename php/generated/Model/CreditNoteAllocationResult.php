<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CreditNote $credit_note The credit note with its recomputed available_money and allocated_money.
 * @property-read \Flint\Model\CreditNoteAllocation $credit_note_allocation The allocation that was created or reversed.
 * @property-read \Flint\Model\Invoice $invoice The invoice with its recomputed outstanding balance and status.
 */
class CreditNoteAllocationResult extends \Flint\FlintObject
{
    protected const FIELDS = ['credit_note', 'credit_note_allocation', 'invoice'];
    protected const TYPES = [
        'credit_note' => \Flint\Model\CreditNote::class,
        'credit_note_allocation' => \Flint\Model\CreditNoteAllocation::class,
        'invoice' => \Flint\Model\Invoice::class,
    ] + parent::TYPES;
}
