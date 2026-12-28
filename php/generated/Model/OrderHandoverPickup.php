<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $location_id Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location.
 * @property-read string|null $timezone IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC.
 * @property-read 'pickup'|string $type Selects whether goods are handed over at payment or held for pickup.
 * @property-read string|null $window_end_at End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later.
 * @property-read string|null $window_start_at Promised pickup time, as an RFC 3339 timestamp. Past times are accepted.
 */
class OrderHandoverPickup extends \Flint\FlintObject
{
    protected const FIELDS = ['location_id', 'timezone', 'type', 'window_end_at', 'window_start_at'];
}
