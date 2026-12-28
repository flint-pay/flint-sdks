<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $minimum_quantity Minimum whole-number quantity on one line for this price to apply; fractional quantities are not supported. Must strictly increase between entries.
 * @property-read \Flint\Model\Money $unit_price_money Net unit price in the base unit price's currency. Must be below the preceding price, starting with the base unit price. Variant schedules require a positive price. Customer price list schedules can use zero.
 */
class QuantityPriceBreak extends \Flint\FlintObject
{
    protected const FIELDS = ['minimum_quantity', 'unit_price_money'];
    protected const TYPES = [
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
