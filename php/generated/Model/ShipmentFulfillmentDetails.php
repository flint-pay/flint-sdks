<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $shipped_at When the shipment was handed to the carrier.
 * @property-read string|null $timezone IANA zone the shipping window was entered in, used for display. window_start_at and window_end_at are absolute timestamps, so this does not change the window.
 * @property-read string|null $window_end_at End of the scheduled shipping window.
 * @property-read string|null $window_start_at Start of the scheduled shipping window.
 */
class ShipmentFulfillmentDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['shipped_at', 'timezone', 'window_end_at', 'window_start_at'];
}
