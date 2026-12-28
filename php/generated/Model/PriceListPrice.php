<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at When this price was added, as an RFC3339 timestamp.
 * @property-read string $price_list_id Identifier of the price list that owns this price.
 * @property-read string $price_list_price_id Stable identifier of this price within its list.
 * @property-read string $product_id Identifier of the product that owns this variant.
 * @property-read list<\Flint\Model\QuantityPriceBreak> $quantity_price_breaks Up to 10 quantity breaks, ordered by increasing minimum_quantity and strictly decreasing unit price. [] means the base price applies at every quantity.
 * @property-read \Flint\Model\Money $unit_price_money Base net unit price in the price list's smallest currency unit. Zero makes the line free.
 * @property-read string $updated_at When this price last changed, as an RFC3339 timestamp.
 * @property-read string $variant_id Identifier of the priced product variant. Bundles and gift cards are not supported.
 * @property-read int $version Version of this variant price and its quantity schedule. No-op writes preserve it.
 */
class PriceListPrice extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'price_list_id', 'price_list_price_id', 'product_id', 'quantity_price_breaks', 'unit_price_money', 'updated_at', 'variant_id', 'version'];
    protected const TYPES = [
        'quantity_price_breaks' => [\Flint\Model\QuantityPriceBreak::class],
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
