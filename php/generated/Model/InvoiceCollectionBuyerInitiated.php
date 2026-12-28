<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'buyer_initiated'|string $mode
 * @property-read string|null $payment_method_id The saved card Flint charges. Present only with automatic. `null` when the draft will use the customer's default card, selected at issue. After issue it is the selected card.
 * @property-read \Flint\Model\InvoicePaymentPolicy $payment_policy The payment options the hosted invoice page offers. Present only with buyer_initiated.
 */
class InvoiceCollectionBuyerInitiated extends \Flint\FlintObject
{
    protected const FIELDS = ['mode', 'payment_method_id', 'payment_policy'];
    protected const TYPES = [
        'payment_policy' => \Flint\Model\InvoicePaymentPolicy::class,
    ] + parent::TYPES;
}
