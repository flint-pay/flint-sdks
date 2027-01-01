<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Invoice $invoice The invoice issued for the accepted terms.
 * @property-read \Flint\Model\Quote $quote The quote recorded as accepted.
 */
class AcceptQuoteResult extends \Flint\FlintObject
{
    protected const FIELDS = ['invoice', 'quote'];
    protected const TYPES = [
        'invoice' => \Flint\Model\Invoice::class,
        'quote' => \Flint\Model\Quote::class,
    ] + parent::TYPES;
}
