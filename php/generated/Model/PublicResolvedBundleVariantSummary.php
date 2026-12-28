<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $is_available_for_sale Whether the variant can be sold now.
 * @property-read string|null $name Name of the variant.
 * @property-read string $product_id Identifier of the product this resolved bundle component variant belongs to.
 * @property-read string|null $product_name Name of the product the component’s variant belongs to.
 * @property-read list<\Flint\Model\SelectedProductOption>|null $selected_options The product options the variant selects, such as size or color.
 * @property-read string|null $sku SKU of the variant.
 * @property-read string $variant_id ID of the variant.
 */
class PublicResolvedBundleVariantSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['is_available_for_sale', 'name', 'product_id', 'product_name', 'selected_options', 'sku', 'variant_id'];
    protected const TYPES = [
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
    ] + parent::TYPES;
}
