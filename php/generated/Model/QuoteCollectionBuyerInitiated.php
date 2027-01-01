<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'buyer_initiated'|string $mode How payment is collected or tax is calculated, as defined by the enclosing object.
 * @property-read \Flint\Model\InvoicePaymentPolicy $payment_policy Payment options to offer the buyer.
 */
class QuoteCollectionBuyerInitiated extends \Flint\FlintObject
{
    protected const FIELDS = ['mode', 'payment_policy'];
    protected const TYPES = [
        'payment_policy' => \Flint\Model\InvoicePaymentPolicy::class,
    ] + parent::TYPES;
}
