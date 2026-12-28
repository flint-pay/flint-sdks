<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $position Position of the component within the bundle.
 * @property-read string|null $product_id ID of the product the component's variant belongs to.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\PublicResolvedBundleVariantSummary|null $variant Summary of the component's variant.
 * @property-read string $variant_id ID of the component's variant.
 */
class PublicResolvedBundleComponent extends \Flint\FlintObject
{
    protected const FIELDS = ['position', 'product_id', 'quantity', 'variant', 'variant_id'];
    protected const TYPES = [
        'variant' => \Flint\Model\PublicResolvedBundleVariantSummary::class,
    ] + parent::TYPES;
}
