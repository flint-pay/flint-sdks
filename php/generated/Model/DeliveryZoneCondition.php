<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_zone_id ID of the delivery zone the address must be inside.
 * @property-read 'destination_address'|'buyer_location'|string|null $subject Address facts tested by this condition. destination_address is the shipping destination. buyer_location is the buyer's current pickup or local-delivery location.
 */
class DeliveryZoneCondition extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_zone_id', 'subject'];
}
