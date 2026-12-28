<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $active_variant_count Number of active variants belonging to the product.
 * @property-read list<\Flint\Model\CategoryReference> $categories Always present. Empty collections are returned as [].
 * @property-read string|null $created_at When this resource was created, as an RFC3339 timestamp.
 * @property-read \Flint\Model\ProductVariant|null $default_variant The product's default variant, when one is set.
 * @property-read string|null $default_variant_id Identifier of the variant chosen as this product's default, when one is set.
 * @property-read 'configured'|'action_required'|'not_applicable'|string $delivery_configuration_status Delivery readiness aggregated across the product's non-archived variants.
 * @property-read string|null $description Description of the product shown to buyers.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read list<\Flint\Model\ImageAttachment> $images Images attached to this resource, in display order. The first image is primary.
 * @property-read bool|null $is_available_for_sale Whether the product is active and has at least one active variant.
 * @property-read \Flint\Model\ProductVariantMatch|null $matched_variant On product list rows, the first non-archived variant by position, then variant_id, that matches all exact variant filters. Without exact variant filters, identifies a variant whose full ID matches query, or the first variant whose SKU or barcode matches query. Omitted when no variant matches; a product name or description match alone does not set it. Page the product's variants to find all matches.
 * @property-read string|null $merchant_id Identifier of the merchant that owns this resource.
 * @property-read array<string, string>|null $metadata Caller-owned metadata stored on this resource.
 * @property-read \Flint\Model\ModifierSet|null $modifier_set Attached modifier set, included when expand=modifier_set is requested. Requires commerce.catalog.read in addition to the resource's read scope. Present only when `expand` includes `modifier_set`; `null` when expanded and there is no related modifier set.
 * @property-read string|null $modifier_set_id ID of the modifier set attached to the product. `null` when no modifier set is attached.
 * @property-read string $name Product name shown to buyers.
 * @property-read int|null $option_count Number of active options belonging to the product.
 * @property-read list<\Flint\Model\ProductOption> $options Product options and their non-archived values. Empty when the product has no options.
 * @property-read \Flint\Model\ProductPriceRange|null $price_range Lowest and highest base unit prices among active variants, before any quantity price breaks. Omitted when there are no active variants or their currencies differ.
 * @property-read string $product_id Stable identifier of the product.
 * @property-read 'physical'|'service'|'fee'|'digital'|'gift_card'|string $product_type Kind of goods or service this product represents. New variants of digital products store digital_goods when line_item_tax_category is omitted; explicit categories are preserved.
 * @property-read 'active'|'inactive'|'archived'|string $status Product lifecycle status. Archived products remain readable and cannot be edited.
 * @property-read string|null $updated_at When this resource last changed, as an RFC3339 timestamp.
 * @property-read int|null $variant_count Number of non-archived variants belonging to the product.
 * @property-read list<\Flint\Model\ProductVariant>|null $variants The product's complete non-archived variants, ordered by `position` and then `variant_id`. Present when `expand=variants` is requested, and on the `POST /v1/products` response. An archived product returns an empty array.
 * @property-read int $version Current resource version. Send it as expected_version to reject a write if the resource has changed.
 */
class Product extends \Flint\FlintObject
{
    protected const FIELDS = ['active_variant_count', 'categories', 'created_at', 'default_variant', 'default_variant_id', 'delivery_configuration_status', 'description', 'external_reference_id', 'images', 'is_available_for_sale', 'matched_variant', 'merchant_id', 'metadata', 'modifier_set', 'modifier_set_id', 'name', 'option_count', 'options', 'price_range', 'product_id', 'product_type', 'status', 'updated_at', 'variant_count', 'variants', 'version'];
    protected const TYPES = [
        'categories' => [\Flint\Model\CategoryReference::class],
        'default_variant' => \Flint\Model\ProductVariant::class,
        'images' => [\Flint\Model\ImageAttachment::class],
        'matched_variant' => \Flint\Model\ProductVariantMatch::class,
        'metadata' => ['*' => null],
        'modifier_set' => \Flint\Model\ModifierSet::class,
        'options' => [\Flint\Model\ProductOption::class],
        'price_range' => \Flint\Model\ProductPriceRange::class,
        'variants' => [\Flint\Model\ProductVariant::class],
    ] + parent::TYPES;
}
