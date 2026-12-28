<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|string $compared_with_payment_option Payment option used as the baseline for estimated_savings_money.
 * @property-read \Flint\Model\Money $estimated_savings_money Estimated savings for the merchant, as a positive amount.
 * @property-read 'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|string $lower_cost_payment_option Payment option estimated to cost the merchant less for this invoice.
 */
class InvoicePaymentOptionCostComparison extends \Flint\FlintObject
{
    protected const FIELDS = ['compared_with_payment_option', 'estimated_savings_money', 'lower_cost_payment_option'];
    protected const TYPES = [
        'estimated_savings_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
