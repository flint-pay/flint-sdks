<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $bundle_id The bundle ID, present when product_sales_type is bundle.
 * @property-read string $name The current product or bundle name, or the most recent line name if the catalog entry is gone. Custom sales use the exact line name.
 * @property-read int $net_quantity Quantity minus refunded_quantity. Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\Money $net_sales_money Sales_money minus refunded_money in the selected currency.
 * @property-read int $orders_count Distinct completed orders that include a line in this group.
 * @property-read string|null $product_id The product ID, present when product_sales_type is product.
 * @property-read 'product'|'bundle'|'custom'|string $product_sales_type Whether the sales are for one product, one bundle, or custom lines with the same name.
 * @property-read int $quantity Total units on the original order lines, including units later refunded. Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\Money $refunded_money Sum of line refunded_money in the selected currency, whenever the refund happened.
 * @property-read int $refunded_quantity Units refunded from those lines, whenever the refund happened. Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\Money $sales_money Sum of line total_money in the selected currency, after discounts and including tax charged on each line.
 */
class ProductSales extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_id', 'name', 'net_quantity', 'net_sales_money', 'orders_count', 'product_id', 'product_sales_type', 'quantity', 'refunded_money', 'refunded_quantity', 'sales_money'];
    protected const TYPES = [
        'net_sales_money' => \Flint\Model\Money::class,
        'refunded_money' => \Flint\Model\Money::class,
        'sales_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
