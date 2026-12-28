<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CatalogPricing $catalog_pricing The source of the selected schedule and the applied quantity break.
 * @property-read \Flint\Model\PricePreviewSchedule $price_schedule Base price and quantity breaks used to select this unit price.
 * @property-read int $quantity The requested whole-number quantity, since fractional quantities are not supported.
 * @property-read \Flint\Model\Money $unit_price_money Net unit price for the requested quantity, before modifiers, promotions, tax, and delivery.
 * @property-read string $variant_id The requested variant ID.
 */
class PricePreviewLine extends \Flint\FlintObject
{
    protected const FIELDS = ['catalog_pricing', 'price_schedule', 'quantity', 'unit_price_money', 'variant_id'];
    protected const TYPES = [
        'catalog_pricing' => \Flint\Model\CatalogPricing::class,
        'price_schedule' => \Flint\Model\PricePreviewSchedule::class,
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
