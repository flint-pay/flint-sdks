<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $bundle_id The catalog bundle, for a bundle line.
 * @property-read \Flint\Model\Money $discount_money Always zero: promotions aren't re-evaluated for added lines.
 * @property-read string $name The line's name.
 * @property-read string $order_line_item_id The order line reserved by this edit. While pending, the line isn't on the order yet.
 * @property-read string|null $product_id ID of the catalog product the item was sold from. Absent on bundle and custom lines.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported. Units to add.
 * @property-read string|null $sku The line's SKU, when it has one.
 * @property-read \Flint\Model\Money $subtotal_money Unit price times quantity, including modifiers.
 * @property-read \Flint\Model\Money $tax_money Tax on the line, calculated through the order's tax settings.
 * @property-read \Flint\Model\Money $total_money What the line costs: subtotal_money minus discount_money plus additive tax.
 * @property-read 'variant'|'bundle'|'custom'|string $type The kind of line, as in the request.
 * @property-read \Flint\Model\Money $unit_price_money The unit price from the catalog, price list, customer pricing or request.
 * @property-read string|null $variant_id The catalog variant, for a variant line.
 */
class OrderEditLineAddition extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_id', 'discount_money', 'name', 'order_line_item_id', 'product_id', 'quantity', 'sku', 'subtotal_money', 'tax_money', 'total_money', 'type', 'unit_price_money', 'variant_id'];
    protected const TYPES = [
        'discount_money' => \Flint\Model\Money::class,
        'subtotal_money' => \Flint\Model\Money::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
