<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $currency ISO 4217 currency code.
 * @property-read \Flint\Model\Money $outstanding_money Total still owed across the customer's invoices in this currency: invoice totals minus payments applied and balance reductions.
 * @property-read \Flint\Model\Money $overdue_money Part of the outstanding amount that is past its due date at `observed_at`. Invoices with a payment schedule count only their past-due installments.
 */
class CustomerReceivableBalance extends \Flint\FlintObject
{
    protected const FIELDS = ['currency', 'outstanding_money', 'overdue_money'];
    protected const TYPES = [
        'outstanding_money' => \Flint\Model\Money::class,
        'overdue_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
