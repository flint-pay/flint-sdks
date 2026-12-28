<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $bundle_id Listed bundle ID.
 * @property-read list<string> $category_handles Active category handles for this listing.
 * @property-read \Flint\Model\Money|null $compare_at_price_money Compare-at price for a single variant. Null when the listing has no single variant compare-at price.
 * @property-read \Flint\Model\Image|null $image First listed item image.
 * @property-read \Flint\Model\InventoryAvailability|null $inventory_availability Current stock in whole bundles for a bundle listing. A product listing reports backorder here when all sellable variants are on backorder. See listing details for each variant's stock.
 * @property-read bool $is_sold_out Whether all sellable choices are sold out.
 * @property-read string $name Listed item name.
 * @property-read \Flint\Model\ProductPriceRange $price_range Current price range in the shop currency.
 * @property-read string|null $product_id Listed product ID.
 * @property-read bool $requires_selection Whether a variant or required modifier must be selected.
 * @property-read \Flint\Model\ProductPriceRange|null $sale_price_range Unit price range after eligible automatic line promotions. Omitted when no choice is on sale.
 * @property-read list<\Flint\Model\CatalogSalePrice>|null $sale_prices Automatic line promotion price previews for a bundle, before modifiers and tax. Checkout evaluates eligibility and totals for the full order.
 * @property-read string $shop_listing_id Shop listing ID.
 * @property-read 'product'|'bundle'|string $type Listing type.
 */
class PublicShopListingSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_id', 'category_handles', 'compare_at_price_money', 'image', 'inventory_availability', 'is_sold_out', 'name', 'price_range', 'product_id', 'requires_selection', 'sale_price_range', 'sale_prices', 'shop_listing_id', 'type'];
    protected const TYPES = [
        'compare_at_price_money' => \Flint\Model\Money::class,
        'image' => \Flint\Model\Image::class,
        'inventory_availability' => \Flint\Model\InventoryAvailability::class,
        'price_range' => \Flint\Model\ProductPriceRange::class,
        'sale_price_range' => \Flint\Model\ProductPriceRange::class,
        'sale_prices' => [\Flint\Model\CatalogSalePrice::class],
    ] + parent::TYPES;
}
