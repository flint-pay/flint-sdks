<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $due_date Calendar due date in YYYY-MM-DD format, interpreted in the invoice timezone (UTC when absent). Present only with date. The top-level due_date is the effective due date for every type.
 * @property-read string $invoice_payment_term_id The payment term applied, captured in payment_terms_snapshot. Present only with payment_terms.
 * @property-read 'payment_terms'|string $type
 */
class InvoicePaymentDuePaymentTerms extends \Flint\FlintObject
{
    protected const FIELDS = ['due_date', 'invoice_payment_term_id', 'type'];
}
