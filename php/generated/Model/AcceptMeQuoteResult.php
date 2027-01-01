<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BuyerInvoice $invoice The issued invoice with amounts due and ways to pay.
 * @property-read \Flint\Model\BuyerQuote $quote The terms the buyer accepted.
 */
class AcceptMeQuoteResult extends \Flint\FlintObject
{
    protected const FIELDS = ['invoice', 'quote'];
    protected const TYPES = [
        'invoice' => \Flint\Model\BuyerInvoice::class,
        'quote' => \Flint\Model\BuyerQuote::class,
    ] + parent::TYPES;
}
