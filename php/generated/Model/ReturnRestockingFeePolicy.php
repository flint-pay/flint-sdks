<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'flat'|'percent'|string $calculation_type How the fee is worked out.
 * @property-read \Flint\Model\Money|null $flat_money Fixed fee proposed for each line, whatever the quantity.
 * @property-read int|float|null $percent Percentage points of the returned units' subtotal, from 1 through 100 with at most four decimal places on every revision. `10` means 10%.
 */
class ReturnRestockingFeePolicy extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation_type', 'flat_money', 'percent'];
    protected const TYPES = [
        'flat_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
