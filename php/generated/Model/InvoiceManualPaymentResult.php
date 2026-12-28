<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Invoice $invoice The invoice with balances and supported_actions after this request.
 * @property-read \Flint\Model\InvoiceManualPayment $invoice_manual_payment The offline payment recorded or reversed by this request.
 */
class InvoiceManualPaymentResult extends \Flint\FlintObject
{
    protected const FIELDS = ['invoice', 'invoice_manual_payment'];
    protected const TYPES = [
        'invoice' => \Flint\Model\Invoice::class,
        'invoice_manual_payment' => \Flint\Model\InvoiceManualPayment::class,
    ] + parent::TYPES;
}
