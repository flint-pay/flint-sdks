<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DeliveryLocationSummaryResource|null $location Location where the buyer collects the items.
 * @property-read 'in_store'|'curbside'|'locker'|'other'|string $pickup_mode How the buyer collects the items at this Location.
 */
class DeliveryPickupDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['location', 'pickup_mode'];
    protected const TYPES = [
        'location' => \Flint\Model\DeliveryLocationSummaryResource::class,
    ] + parent::TYPES;
}
