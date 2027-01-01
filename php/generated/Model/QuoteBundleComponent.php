<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $bundle_component_id ID of this component in the catalog bundle.
 * @property-read 'delivery_profile_missing'|'delivery_profile_inactive'|string|null $delivery_configuration_reason Why the catalog component's delivery configuration needs attention.
 * @property-read 'configured'|'action_required'|'not_applicable'|string $delivery_configuration_status Whether the catalog component's delivery is configured.
 * @property-read string|null $delivery_profile_id ID of the delivery profile assigned to the catalog component.
 * @property-read int $position Display order within the bundle.
 * @property-read string|null $product_id ID of the catalog product.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\QuoteBundleVariant|null $variant Display details of the component's catalog variant.
 * @property-read string $variant_id ID of the catalog variant.
 */
class QuoteBundleComponent extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_component_id', 'delivery_configuration_reason', 'delivery_configuration_status', 'delivery_profile_id', 'position', 'product_id', 'quantity', 'variant', 'variant_id'];
    protected const TYPES = [
        'variant' => \Flint\Model\QuoteBundleVariant::class,
    ] + parent::TYPES;
}
