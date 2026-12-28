<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $max_total_money The largest invoice total, in this currency, for which Flint offers the option.
 * @property-read 'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|string $payment_option The payment option this cap applies to.
 */
class InvoicePaymentOptionLimit extends \Flint\FlintObject
{
    protected const FIELDS = ['max_total_money', 'payment_option'];
    protected const TYPES = [
        'max_total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
