<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $name Name of the matching variant, when set.
 * @property-read string $product_id Identifier of the product the matching variant belongs to.
 * @property-read string|null $sku Stock keeping unit of the matching variant, when set.
 * @property-read string $variant_id Identifier of the variant that matched the product list's variant filters or query.
 */
class ProductVariantMatch extends \Flint\FlintObject
{
    protected const FIELDS = ['name', 'product_id', 'sku', 'variant_id'];
}
