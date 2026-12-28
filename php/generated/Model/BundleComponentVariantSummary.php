<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $is_available_for_sale Whether the component's variant and its product are both active.
 * @property-read string|null $name Name of the component's variant, when set.
 * @property-read string $product_id Identifier of the product this component variant belongs to.
 * @property-read string|null $product_name Name of the product the variant belongs to.
 * @property-read list<\Flint\Model\SelectedProductOption>|null $selected_options Option names and values selected by the component's variant.
 * @property-read string|null $sku Stock keeping unit assigned to the component's variant, when set.
 * @property-read string $variant_id Identifier of the product variant included in the component.
 */
class BundleComponentVariantSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['is_available_for_sale', 'name', 'product_id', 'product_name', 'selected_options', 'sku', 'variant_id'];
    protected const TYPES = [
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
    ] + parent::TYPES;
}
