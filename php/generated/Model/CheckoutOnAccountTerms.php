<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $due_date The date an invoice issued now would be due, in the merchant's invoice timezone.
 * @property-read string|null $invoice_number The invoice number. Null when the order has yet to be placed.
 * @property-read string|null $invoice_public_url The URL where the buyer can view the invoice. Null when the order has yet to be placed.
 * @property-read string $payment_term_name Name of the invoice payment term that applies to this order.
 * @property-read string|null $po_number The PO number on the invoice this order was placed with. Null when the invoice has no PO number or the order has yet to be placed.
 * @property-read string $recipient_email Email address where the invoice will go.
 */
class CheckoutOnAccountTerms extends \Flint\FlintObject
{
    protected const FIELDS = ['due_date', 'invoice_number', 'invoice_public_url', 'payment_term_name', 'po_number', 'recipient_email'];
}
