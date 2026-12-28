<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $bundle_id The listed bundle. Omitted when the listing uses a product.
 * @property-read bool $is_catalog_item_unavailable Whether the catalog item is unavailable in the shop currency.
 * @property-read string|null $product_id The listed product. Omitted when the listing uses a bundle.
 * @property-read \Flint\Model\Image|null $resolved_image First image of the listed product or bundle. Omitted when there is no image.
 * @property-read string|null $resolved_name Current name from the catalog.
 * @property-read \Flint\Model\ProductPriceRange|null $resolved_price_range Current prices in the shop currency. Omitted when unavailable.
 * @property-read string $shop_id Owning shop ID.
 * @property-read string $shop_listing_id Permanent ID for this catalog item on the shop.
 * @property-read 'product'|'bundle'|string $type The catalog item this listing sells.
 */
class ShopListing extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_id', 'is_catalog_item_unavailable', 'product_id', 'resolved_image', 'resolved_name', 'resolved_price_range', 'shop_id', 'shop_listing_id', 'type'];
    protected const TYPES = [
        'resolved_image' => \Flint\Model\Image::class,
        'resolved_price_range' => \Flint\Model\ProductPriceRange::class,
    ] + parent::TYPES;
}
