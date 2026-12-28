<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\PublicResolvedModifierGroup>|null $available_modifiers Modifier groups the buyer can choose from for this item.
 * @property-read list<\Flint\Model\PublicCatalogVariant>|null $available_variants Listed variants that can currently be sold in the line currency, in variant_ids order. Inactive, archived, unsellable, and other-currency variants are omitted. Each variant includes its advisory sold-out state and its own modifiers. Present only on variant_ids lines.
 * @property-read list<\Flint\Model\PublicResolvedBundleComponent>|null $bundle_components The components of the bundle. Present for a bundle line item.
 * @property-read string|null $bundle_id ID of the bundle this line item sells.
 * @property-read 'variant'|'bundle'|string|null $catalog_object_type What the line item sells.
 * @property-read \Flint\Model\Money|null $compare_at_price_money Current catalog reference unit price for sale display. Null when no variant compare-at price is set. Does not affect the amount charged.
 * @property-read \Flint\Model\Image|null $image Image of the variant or bundle.
 * @property-read \Flint\Model\InventoryAvailability|null $inventory_availability Current stock in purchase units for a fixed variant or bundle. Variant choice lines report stock on each offered variant. Use `is_sold_out` to check the line's minimum quantity.
 * @property-read bool|null $is_inventory_tracked Whether Flint tracks stock for the item.
 * @property-read bool $is_sold_out True when the link's inventory routing source cannot supply the fixed variant or bundle components at the line minimum quantity, or when the license key pool cannot supply the required keys. Offered delivery methods affect availability for items that need a delivery quote. If no quote is needed, stock alone decides. Separate bundle components can use different fulfillment methods. Shipping can use remaining backorder capacity for a fixed variant. Pickup requires physical stock. The minimum is `min_quantity` when quantity adjustment is enabled, otherwise `quantity`. For variant choice lines, true only when every `available_variants` entry is sold out. Always false for ad hoc lines. This read reserves no stock.
 * @property-read string $key Key of the payment link line item this entry describes.
 * @property-read string|null $product_id ID of the product the variant belongs to.
 * @property-read list<\Flint\Model\PublicCatalogOption>|null $product_options Active product options for a variant_ids line, in option position order. Values include only those used by available_variants and retain value position order. Empty when the product has no options; omitted on fixed variant and bundle lines.
 * @property-read list<\Flint\Model\QuantityPriceBreak> $quantity_price_breaks Default quantity breaks for a fixed variant. Empty for bundles, variant choice lines, and ad hoc lines. Each offered variant on a variant choice line has its own schedule in available_variants.
 * @property-read string|null $resolved_description Current catalog description of the variant or bundle, as of this read.
 * @property-read string|null $resolved_name Current catalog name of the variant or bundle, as of this read.
 * @property-read \Flint\Model\Money|null $resolved_unit_price_money Current catalog unit price of the variant or bundle, as of this read.
 * @property-read list<\Flint\Model\CatalogSalePrice>|null $sale_prices Pre-tax price previews for current automatic promotions that apply to this line on its own, before modifiers and other cart adjustments. Omitted when there is no preview. Checkout evaluates eligibility and totals for the full order.
 * @property-read list<\Flint\Model\SelectedProductOption>|null $selected_options The product options the variant selects, such as size or color.
 * @property-read string|null $variant_id ID of the variant this line item sells.
 */
class PublicResolvedLineItemInfo extends \Flint\FlintObject
{
    protected const FIELDS = ['available_modifiers', 'available_variants', 'bundle_components', 'bundle_id', 'catalog_object_type', 'compare_at_price_money', 'image', 'inventory_availability', 'is_inventory_tracked', 'is_sold_out', 'key', 'product_id', 'product_options', 'quantity_price_breaks', 'resolved_description', 'resolved_name', 'resolved_unit_price_money', 'sale_prices', 'selected_options', 'variant_id'];
    protected const TYPES = [
        'available_modifiers' => [\Flint\Model\PublicResolvedModifierGroup::class],
        'available_variants' => [\Flint\Model\PublicCatalogVariant::class],
        'bundle_components' => [\Flint\Model\PublicResolvedBundleComponent::class],
        'compare_at_price_money' => \Flint\Model\Money::class,
        'image' => \Flint\Model\Image::class,
        'inventory_availability' => \Flint\Model\InventoryAvailability::class,
        'product_options' => [\Flint\Model\PublicCatalogOption::class],
        'quantity_price_breaks' => [\Flint\Model\QuantityPriceBreak::class],
        'resolved_unit_price_money' => \Flint\Model\Money::class,
        'sale_prices' => [\Flint\Model\CatalogSalePrice::class],
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
    ] + parent::TYPES;
}
