<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $bundle_components_unconfigured Bundle components of physical products without a delivery profile when Flint accepted the request. Flint assigns the profile to each one that still has none when the assignment reaches it.
 * @property-read string $delivery_profile_id Delivery profile Flint assigns to each unconfigured catalog item.
 * @property-read int $product_variants_unconfigured Physical product variants without a delivery profile when Flint accepted the request. Flint assigns the profile to each one that still has none when the assignment reaches it.
 * @property-read \Flint\Model\DeliveryProfileUnconfiguredAssignment $unconfigured_assignment The accepted assignment, `processing`. Poll `GET /v1/delivery-profiles/{delivery_profile_id}` until its `unconfigured_assignment.status` is no longer `processing`.
 */
class DeliveryProfileAssignment extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_components_unconfigured', 'delivery_profile_id', 'product_variants_unconfigured', 'unconfigured_assignment'];
    protected const TYPES = [
        'unconfigured_assignment' => \Flint\Model\DeliveryProfileUnconfiguredAssignment::class,
    ] + parent::TYPES;
}
