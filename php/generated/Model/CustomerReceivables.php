<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\CustomerReceivableBalance> $balances One balance per currency in which the customer has an outstanding or overdue amount. Empty when the customer owes nothing.
 * @property-read string $observed_at RFC3339 timestamp.
 */
class CustomerReceivables extends \Flint\FlintObject
{
    protected const FIELDS = ['balances', 'observed_at'];
    protected const TYPES = [
        'balances' => [\Flint\Model\CustomerReceivableBalance::class],
    ] + parent::TYPES;
}
