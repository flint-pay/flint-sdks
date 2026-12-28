<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, \Flint\Model\Money> $currency_options Price by ISO 4217 currency code. Each key must equal the currency of its Money value.
 * @property-read 'gram'|'kilogram'|'ounce'|'pound'|string $unit Weight unit used by unit_quantity.
 * @property-read int $unit_quantity Whole-number quantity of the selected unit charged at each configured currency price; fractional quantities are not supported.
 */
class DeliveryWeightUnitPrice extends \Flint\FlintObject
{
    protected const FIELDS = ['currency_options', 'unit', 'unit_quantity'];
    protected const TYPES = [
        'currency_options' => ['*' => \Flint\Model\Money::class],
    ] + parent::TYPES;
}
