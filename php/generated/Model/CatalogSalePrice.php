<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $is_per_unit When true, multiply the preview by your line quantity if its current catalog unit price still matches original_price_money. When false, use it only for the given quantity and original price.
 * @property-read \Flint\Model\Money $original_price_money Catalog price before automatic promotions for the given quantity.
 * @property-read list<string> $promotion_names Buyer-facing names of the automatic promotions included in the sale price.
 * @property-read int $quantity The line quantity this preview prices, or one when is_per_unit is true. Flint prices whole units because fractional quantities are not supported.
 * @property-read \Flint\Model\Money $sale_price_money Catalog price after eligible automatic line promotions for the given quantity. Equals the original price when this quantity has no savings.
 */
class CatalogSalePrice extends \Flint\FlintObject
{
    protected const FIELDS = ['is_per_unit', 'original_price_money', 'promotion_names', 'quantity', 'sale_price_money'];
    protected const TYPES = [
        'original_price_money' => \Flint\Model\Money::class,
        'sale_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
