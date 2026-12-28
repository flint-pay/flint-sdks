<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $amount_money The amount to collect, in the invoice currency. Required with fixed and not accepted with any other type.
 * @property-read int|float|null $percent Percentage of pricing_amounts.total_money to collect, greater than 0 and at most 100, with up to four decimal places. Required with percentage and not accepted with any other type.
 * @property-read 'remaining_balance'|string $type
 */
class InvoiceScheduleAmountSpecificationRemainingBalance extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'percent', 'type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
