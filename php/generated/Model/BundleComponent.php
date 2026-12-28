<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $bundle_component_id Stable identifier of this component within its bundle.
 * @property-read 'delivery_profile_missing'|'delivery_profile_inactive'|string|null $delivery_configuration_reason Reason the component's delivery configuration needs attention.
 * @property-read 'configured'|'action_required'|'not_applicable'|string $delivery_configuration_status Whether the component's delivery configuration is ready, needs attention, or does not apply.
 * @property-read string|null $delivery_profile_id Delivery profile used for this component, including any component override.
 * @property-read int $position Display order among the bundle's components, starting at zero.
 * @property-read string|null $product_id Identifier of the product the component's variant belongs to.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\BundleComponentVariantSummary|null $variant Summary of the component's variant and its selected options.
 * @property-read string $variant_id Identifier of the product variant included in the bundle.
 */
class BundleComponent extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_component_id', 'delivery_configuration_reason', 'delivery_configuration_status', 'delivery_profile_id', 'position', 'product_id', 'quantity', 'variant', 'variant_id'];
    protected const TYPES = [
        'variant' => \Flint\Model\BundleComponentVariantSummary::class,
    ] + parent::TYPES;
}
