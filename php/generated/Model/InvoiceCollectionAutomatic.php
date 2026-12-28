<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'automatic'|string $mode
 * @property-read string|null $payment_method_id
 * @property-read \Flint\Model\InvoicePaymentPolicy|null $payment_policy The payment options the hosted invoice page offers. Present only with buyer_initiated.
 */
class InvoiceCollectionAutomatic extends \Flint\FlintObject
{
    protected const FIELDS = ['mode', 'payment_method_id', 'payment_policy'];
    protected const TYPES = [
        'payment_policy' => \Flint\Model\InvoicePaymentPolicy::class,
    ] + parent::TYPES;
}
