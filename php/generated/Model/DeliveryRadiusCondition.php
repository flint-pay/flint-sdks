<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DeliveryDistance $maximum_distance The largest distance from the origin that still matches.
 * @property-read 'straight_line'|string|null $measurement How Flint measures the distance.
 * @property-read \Flint\Model\DeliveryRadiusOrigin $origin The point to measure the distance from.
 * @property-read 'destination_address'|'buyer_location'|string|null $subject Address facts tested by this condition. destination_address is the shipping destination. buyer_location is the buyer's current pickup or local-delivery location.
 */
class DeliveryRadiusCondition extends \Flint\FlintObject
{
    protected const FIELDS = ['maximum_distance', 'measurement', 'origin', 'subject'];
    protected const TYPES = [
        'maximum_distance' => \Flint\Model\DeliveryDistance::class,
        'origin' => \Flint\Model\DeliveryRadiusOrigin::class,
    ] + parent::TYPES;
}
