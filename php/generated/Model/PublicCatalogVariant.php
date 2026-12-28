<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\PublicResolvedModifierGroup>|null $available_modifiers Modifier groups available for this variant's effective modifier set. Omitted when the variant has none.
 * @property-read \Flint\Model\Money|null $compare_at_price_money Current catalog reference unit price for sale display. Null when no variant compare-at price is set. Does not affect the amount charged.
 * @property-read \Flint\Model\Image|null $image Effective primary variant image, inherited from the product when the variant has none. Omitted when neither has an image.
 * @property-read \Flint\Model\InventoryAvailability|null $inventory_availability Current stock in purchase units for this variant. Use `is_sold_out` to check the line's minimum quantity.
 * @property-read bool $is_sold_out True when tracked inventory or the license key pool cannot supply the starting quantity. Uses the minimum quantity when the buyer can adjust the quantity. For a tracked variant that needs a delivery quote, the configured inventory routing source must supply that quantity for at least one offered delivery method. For a variant that needs no quote, stock alone decides. Shipping can use remaining backorder capacity. Pickup requires physical stock. Availability is advisory. Reads and checkout resolution do not hold stock.
 * @property-read string $name Order line name for this variant: the product name plus the variant label.
 * @property-read string $product_id Identifier of the product the offered variant belongs to.
 * @property-read list<\Flint\Model\QuantityPriceBreak> $quantity_price_breaks Default quantity breaks for this variant. Use the largest `minimum_quantity` at or below the quantity on the order line. An empty array uses the base price.
 * @property-read list<\Flint\Model\CatalogSalePrice>|null $sale_prices Pre-tax price previews for current automatic promotions that apply to this line on its own, before modifiers and other cart adjustments. Omitted when there is no preview. Checkout evaluates eligibility and totals for the full order.
 * @property-read list<\Flint\Model\SelectedProductOption> $selected_options The variant's product option values, in product option position order. Empty when the product has no options.
 * @property-read \Flint\Model\Money $unit_price_money Current catalog base unit price.
 * @property-read string $variant_id ID of the offered product variant.
 */
class PublicCatalogVariant extends \Flint\FlintObject
{
    protected const FIELDS = ['available_modifiers', 'compare_at_price_money', 'image', 'inventory_availability', 'is_sold_out', 'name', 'product_id', 'quantity_price_breaks', 'sale_prices', 'selected_options', 'unit_price_money', 'variant_id'];
    protected const TYPES = [
        'available_modifiers' => [\Flint\Model\PublicResolvedModifierGroup::class],
        'compare_at_price_money' => \Flint\Model\Money::class,
        'image' => \Flint\Model\Image::class,
        'inventory_availability' => \Flint\Model\InventoryAvailability::class,
        'quantity_price_breaks' => [\Flint\Model\QuantityPriceBreak::class],
        'sale_prices' => [\Flint\Model\CatalogSalePrice::class],
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
