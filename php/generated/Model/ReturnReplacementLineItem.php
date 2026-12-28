<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $bundle_id ID of the bundle the replacement line is for.
 * @property-read string|null $description Description of the replacement item.
 * @property-read \Flint\Model\Money $discount_money Discount on the replacement units.
 * @property-read string $name Name of the replacement item.
 * @property-read string|null $product_id The product this replacement variant belongs to. Present whenever variant_id is present; omitted for bundles and custom items.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string $return_replacement_line_item_id Unique identifier for this return replacement line item, prefixed `retrepli_`.
 * @property-read string $return_resolution_id ID of the resolution the line belongs to.
 * @property-read string|null $sku SKU of the replacement item.
 * @property-read \Flint\Model\Money $subtotal_money Subtotal of the replacement units, before discount and tax.
 * @property-read \Flint\Model\Money $tax_money Tax on the replacement units.
 * @property-read \Flint\Model\Money $total_money Subtotal minus discount, plus tax.
 * @property-read \Flint\Model\Money $unit_price_money Price of one replacement unit.
 * @property-read string|null $variant_id ID of the variant the replacement line is for.
 */
class ReturnReplacementLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_id', 'description', 'discount_money', 'name', 'product_id', 'quantity', 'return_replacement_line_item_id', 'return_resolution_id', 'sku', 'subtotal_money', 'tax_money', 'total_money', 'unit_price_money', 'variant_id'];
    protected const TYPES = [
        'discount_money' => \Flint\Model\Money::class,
        'subtotal_money' => \Flint\Model\Money::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
