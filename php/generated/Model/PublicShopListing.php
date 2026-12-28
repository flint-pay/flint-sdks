<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\PublicResolvedModifierGroup>|null $available_modifiers Modifier choices for a bundle.
 * @property-read list<\Flint\Model\PublicCatalogVariant>|null $available_variants Available variants priced in the shop currency.
 * @property-read list<\Flint\Model\PublicResolvedBundleComponent>|null $bundle_components Components of a listed bundle.
 * @property-read string|null $bundle_id Listed bundle ID.
 * @property-read list<string> $category_handles Active category handles for this listing.
 * @property-read \Flint\Model\Money|null $compare_at_price_money Compare-at price for a single variant. Null when the listing has no single variant compare-at price.
 * @property-read string|null $description Listed item description.
 * @property-read \Flint\Model\Image|null $image First listed item image.
 * @property-read list<\Flint\Model\Image> $images Listing images in display order.
 * @property-read \Flint\Model\InventoryAvailability|null $inventory_availability Current stock in whole bundles for a bundle listing. A product listing reports backorder here when all sellable variants are on backorder. See listing details for each variant's stock.
 * @property-read bool $is_sold_out Whether all sellable choices are sold out.
 * @property-read string $name Listed item name.
 * @property-read \Flint\Model\ProductPriceRange $price_range Current price range in the shop currency.
 * @property-read string|null $product_id Listed product ID.
 * @property-read list<\Flint\Model\PublicCatalogOption>|null $product_options Product options used by available variants.
 * @property-read bool $requires_selection Whether a variant or required modifier must be selected.
 * @property-read \Flint\Model\ProductPriceRange|null $sale_price_range Unit price range after eligible automatic line promotions. Omitted when no choice is on sale.
 * @property-read list<\Flint\Model\CatalogSalePrice>|null $sale_prices Automatic line promotion price previews for a bundle, before modifiers and tax. Checkout evaluates eligibility and totals for the full order.
 * @property-read string $shop_listing_id Shop listing ID.
 * @property-read 'product'|'bundle'|string $type Listing type.
 */
class PublicShopListing extends \Flint\FlintObject
{
    protected const FIELDS = ['available_modifiers', 'available_variants', 'bundle_components', 'bundle_id', 'category_handles', 'compare_at_price_money', 'description', 'image', 'images', 'inventory_availability', 'is_sold_out', 'name', 'price_range', 'product_id', 'product_options', 'requires_selection', 'sale_price_range', 'sale_prices', 'shop_listing_id', 'type'];
    protected const TYPES = [
        'available_modifiers' => [\Flint\Model\PublicResolvedModifierGroup::class],
        'available_variants' => [\Flint\Model\PublicCatalogVariant::class],
        'bundle_components' => [\Flint\Model\PublicResolvedBundleComponent::class],
        'compare_at_price_money' => \Flint\Model\Money::class,
        'image' => \Flint\Model\Image::class,
        'images' => [\Flint\Model\Image::class],
        'inventory_availability' => \Flint\Model\InventoryAvailability::class,
        'price_range' => \Flint\Model\ProductPriceRange::class,
        'product_options' => [\Flint\Model\PublicCatalogOption::class],
        'sale_price_range' => \Flint\Model\ProductPriceRange::class,
        'sale_prices' => [\Flint\Model\CatalogSalePrice::class],
    ] + parent::TYPES;
}
