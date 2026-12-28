<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $max_unit_price_money Highest unit price among the product's active variants.
 * @property-read \Flint\Model\Money $min_unit_price_money Lowest unit price among the product's active variants.
 */
class ProductPriceRange extends \Flint\FlintObject
{
    protected const FIELDS = ['max_unit_price_money', 'min_unit_price_money'];
    protected const TYPES = [
        'max_unit_price_money' => \Flint\Model\Money::class,
        'min_unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
