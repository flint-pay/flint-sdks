<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $address Street address of the Location.
 * @property-read string $location_id ID of the Location buyers can collect from.
 * @property-read string $name Name of the Location, as buyers see it when choosing pickup.
 */
class DeliveryPickupAvailabilityLocationSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'location_id', 'name'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}
