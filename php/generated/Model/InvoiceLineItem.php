<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $base_subtotal_money unit_price_money × quantity.
 * @property-read list<\Flint\Model\BundleComponent>|null $bundle_components The items inside a bundle line, as billed.
 * @property-read string|null $bundle_id The catalog bundle the line was sold from. Absent unless type is bundle.
 * @property-read list<\Flint\Model\CategoryReference>|null $categories The catalog categories of the line's item when it was billed.
 * @property-read string|null $description Line item description as billed.
 * @property-read \Flint\Model\Money $discount_money This line's share of order and line-item discounts.
 * @property-read \Flint\Model\Image|null $image Line item image.
 * @property-read string $invoice_line_item_id Flint invoice line item ID, stable across draft edits and issue while the backing order line keeps its ID. Credit notes credit lines by this ID.
 * @property-read \Flint\Model\Money $modifier_total_money Total of the line's modifiers.
 * @property-read list<\Flint\Model\OrderLineItemModifier>|null $modifiers The line's modifiers, as billed.
 * @property-read string $name Line item name as billed.
 * @property-read string $order_id Order that owns the backing order_line_item_id.
 * @property-read string|null $order_line_item_id The backing order's line item. Tax rows in snapshot.tax_breakdowns reference the line by this ID.
 * @property-read string|null $product_id Parent product of the line's variant. Required whenever variant_id is present. Absent on bundle and custom lines, which have no parent product.
 * @property-read 'physical'|'service'|'fee'|'digital'|'gift_card'|null|string|null $product_type Product classification frozen on this line. Null when the line is unclassified. Custom lines accept physical, digital, service, or fee; catalog lines use the product's type when added. Unclassified non-goods lines keep ACH debit unavailable. Issued invoices retain their frozen classification; void and reissue to change it.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read list<\Flint\Model\SelectedProductOption>|null $selected_options The product options chosen for the line, as billed.
 * @property-read string|null $sku Stock keeping unit as billed.
 * @property-read \Flint\Model\Money $subtotal_money base_subtotal_money + modifier_total_money. For a tax-inclusive price, it includes the tax.
 * @property-read \Flint\Model\Money $tax_money Tax on this line. Its rows in snapshot.tax_breakdowns give the rate and price_mode. For a tax-inclusive price, the tax is already inside subtotal_money.
 * @property-read \Flint\Model\Money $total_money What the line bills. For a tax-inclusive price, subtotal_money - discount_money; otherwise subtotal_money - discount_money + tax_money. In both cases the tax-exclusive value is total_money - tax_money.
 * @property-read 'variant'|'bundle'|'custom'|string $type Whether the line was sold from a catalog variant, a bundle, or a custom item.
 * @property-read \Flint\Model\Money $unit_price_money Price of one unit, before modifiers and discounts.
 * @property-read string|null $variant_id The catalog variant the line was sold from. Absent unless type is variant.
 */
class InvoiceLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['base_subtotal_money', 'bundle_components', 'bundle_id', 'categories', 'description', 'discount_money', 'image', 'invoice_line_item_id', 'modifier_total_money', 'modifiers', 'name', 'order_id', 'order_line_item_id', 'product_id', 'product_type', 'quantity', 'selected_options', 'sku', 'subtotal_money', 'tax_money', 'total_money', 'type', 'unit_price_money', 'variant_id'];
    protected const TYPES = [
        'base_subtotal_money' => \Flint\Model\Money::class,
        'bundle_components' => [\Flint\Model\BundleComponent::class],
        'categories' => [\Flint\Model\CategoryReference::class],
        'discount_money' => \Flint\Model\Money::class,
        'image' => \Flint\Model\Image::class,
        'modifier_total_money' => \Flint\Model\Money::class,
        'modifiers' => [\Flint\Model\OrderLineItemModifier::class],
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
        'subtotal_money' => \Flint\Model\Money::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
