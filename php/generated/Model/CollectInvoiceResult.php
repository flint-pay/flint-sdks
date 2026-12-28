<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Invoice $invoice The invoice as it stands after this collection request. Send its `version` as `expected_version` on later invoice writes.
 * @property-read \Flint\Model\InvoicePaymentAttempt $invoice_payment_attempt The invoice payment attempt this collect request started or reused. A repeat of the same request returns the existing attempt. Read its `status` to follow the charge.
 */
class CollectInvoiceResult extends \Flint\FlintObject
{
    protected const FIELDS = ['invoice', 'invoice_payment_attempt'];
    protected const TYPES = [
        'invoice' => \Flint\Model\Invoice::class,
        'invoice_payment_attempt' => \Flint\Model\InvoicePaymentAttempt::class,
    ] + parent::TYPES;
}
