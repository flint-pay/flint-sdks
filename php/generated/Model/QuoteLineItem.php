<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $base_subtotal_money Price of the units before modifiers, discounts, and tax.
 * @property-read list<\Flint\Model\QuoteBundleComponent> $bundle_components Components of the quoted catalog bundle.
 * @property-read string|null $bundle_id ID of the catalog bundle.
 * @property-read \Flint\Model\CatalogPricing|null $catalog_pricing Catalog pricing used for the line.
 * @property-read list<\Flint\Model\CategoryReference> $categories Catalog categories for the item.
 * @property-read string|null $description The optional description supplied for this object.
 * @property-read \Flint\Model\Money $discount_money Total discount applied.
 * @property-read \Flint\Model\QuoteLineFulfillment|null $fulfillment `quote` means a delivery quote, the way an order plans delivery at checkout. It is unrelated to this quote. Flint makes no delivery quote for a quote's order; the seller delivers it.
 * @property-read \Flint\Model\QuoteFulfillmentRequirements|null $fulfillment_requirements Requirements for the catalog components of the quoted bundle.
 * @property-read 'shipment'|'pickup'|'local_delivery'|string|null $fulfillment_type The agreed way to fulfill a physical line. Absent when unset or inapplicable.
 * @property-read \Flint\Model\Image|null $image The image associated with the item.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read \Flint\Model\Money $modifier_total_money Total price added by modifiers.
 * @property-read list<\Flint\Model\QuoteModifier> $modifiers Catalog or text modifiers selected on the line.
 * @property-read string $name Display name.
 * @property-read string|null $product_id ID of the catalog product.
 * @property-read 'physical'|'service'|'fee'|'digital'|'gift_card'|null|string|null $product_type Product classification. Null when unclassified.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string $quote_line_item_id Quote line item ID.
 * @property-read list<\Flint\Model\SelectedProductOption> $selected_options Selected catalog variant options, such as finish or size.
 * @property-read string|null $sku Catalog stock-keeping unit.
 * @property-read \Flint\Model\Money $subtotal_money Price before discounts, charges, and additive tax.
 * @property-read \Flint\Model\OrderCalculatedLineItemTax|null $tax Tax settings or tax classification for this object.
 * @property-read \Flint\Model\Money $tax_money Total tax included in the price or added to it.
 * @property-read \Flint\Model\Money $total_money Amount after applicable discounts, charges, and tax.
 * @property-read 'variant'|'bundle'|'custom'|string $type The kind of line, charge, or tax selection.
 * @property-read \Flint\Model\Dimensions|null $unit_dimensions Dimensions of one unit.
 * @property-read \Flint\Model\Money $unit_price_money Price of one unit before modifiers, discounts, and tax.
 * @property-read \Flint\Model\Weight|null $unit_weight Weight of one unit.
 * @property-read string|null $variant_id ID of the catalog variant.
 */
class QuoteLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['base_subtotal_money', 'bundle_components', 'bundle_id', 'catalog_pricing', 'categories', 'description', 'discount_money', 'fulfillment', 'fulfillment_requirements', 'fulfillment_type', 'image', 'metadata', 'modifier_total_money', 'modifiers', 'name', 'product_id', 'product_type', 'quantity', 'quote_line_item_id', 'selected_options', 'sku', 'subtotal_money', 'tax', 'tax_money', 'total_money', 'type', 'unit_dimensions', 'unit_price_money', 'unit_weight', 'variant_id'];
    protected const TYPES = [
        'base_subtotal_money' => \Flint\Model\Money::class,
        'bundle_components' => [\Flint\Model\QuoteBundleComponent::class],
        'catalog_pricing' => \Flint\Model\CatalogPricing::class,
        'categories' => [\Flint\Model\CategoryReference::class],
        'discount_money' => \Flint\Model\Money::class,
        'fulfillment' => \Flint\Model\QuoteLineFulfillment::class,
        'fulfillment_requirements' => \Flint\Model\QuoteFulfillmentRequirements::class,
        'image' => \Flint\Model\Image::class,
        'metadata' => ['*' => null],
        'modifier_total_money' => \Flint\Model\Money::class,
        'modifiers' => [\Flint\Model\QuoteModifier::class],
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
        'subtotal_money' => \Flint\Model\Money::class,
        'tax' => \Flint\Model\OrderCalculatedLineItemTax::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
        'unit_dimensions' => \Flint\Model\Dimensions::class,
        'unit_price_money' => \Flint\Model\Money::class,
        'unit_weight' => \Flint\Model\Weight::class,
    ] + parent::TYPES;
}
