<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $is_available_for_sale Whether the catalog variant was offered when the quote was priced.
 * @property-read string|null $name Display name.
 * @property-read string|null $product_name Name of the product containing the variant.
 * @property-read list<\Flint\Model\SelectedProductOption>|null $selected_options Selected catalog variant options, such as finish or size.
 * @property-read string|null $sku Catalog stock-keeping unit.
 */
class QuoteBundleVariant extends \Flint\FlintObject
{
    protected const FIELDS = ['is_available_for_sale', 'name', 'product_name', 'selected_options', 'sku'];
    protected const TYPES = [
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
    ] + parent::TYPES;
}
