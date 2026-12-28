<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\DeliveryPickupAvailabilityQuantityResource> $applicable_quantities Quantities of the order's items this Location can supply.
 * @property-read \Flint\Model\DeliveryPickupAvailabilityCandidateOutcome $candidate_outcome Result of evaluating this Location for pickup.
 * @property-read list<\Flint\Model\DeliveryPickupAvailabilityMethodResource> $compatible_methods Pickup methods that can serve this Location.
 * @property-read int|float|null $distance_meters Straight-line distance in meters from the buyer location. A buyer location with only a postal code is measured from the postal code's center. Omitted when Flint cannot place the buyer location or the store.
 * @property-read \Flint\Model\DeliveryPickupAvailabilityLocationSummary $location The pickup Location.
 */
class DeliveryPickupAvailabilityLocationResource extends \Flint\FlintObject
{
    protected const FIELDS = ['applicable_quantities', 'candidate_outcome', 'compatible_methods', 'distance_meters', 'location'];
    protected const TYPES = [
        'applicable_quantities' => [\Flint\Model\DeliveryPickupAvailabilityQuantityResource::class],
        'candidate_outcome' => \Flint\Model\DeliveryPickupAvailabilityCandidateOutcome::class,
        'compatible_methods' => [\Flint\Model\DeliveryPickupAvailabilityMethodResource::class],
        'location' => \Flint\Model\DeliveryPickupAvailabilityLocationSummary::class,
    ] + parent::TYPES;
}
