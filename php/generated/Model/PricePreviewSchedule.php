<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\QuantityPriceBreak> $quantity_price_breaks Quantity breaks from smallest to largest minimum. An empty array means the base price applies at every quantity.
 * @property-read \Flint\Model\Money $unit_price_money Base net unit price, in the currency's smallest unit.
 */
class PricePreviewSchedule extends \Flint\FlintObject
{
    protected const FIELDS = ['quantity_price_breaks', 'unit_price_money'];
    protected const TYPES = [
        'quantity_price_breaks' => [\Flint\Model\QuantityPriceBreak::class],
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
