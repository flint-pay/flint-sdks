<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $due_date Calendar due date in YYYY-MM-DD format in the invoice timezone (UTC when absent). Collectible from the start of this date, overdue only after it ends. Always present for date; for at_issue and invoice_due_date, omitted on drafts and resolved at issue to the issue date or invoice due_date.
 * @property-read 'invoice_due_date'|string $type
 */
class InvoiceScheduleDueInvoiceDueDate extends \Flint\FlintObject
{
    protected const FIELDS = ['due_date', 'type'];
}
