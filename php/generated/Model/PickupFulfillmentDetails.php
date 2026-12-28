<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $address Address where the buyer collects the order.
 * @property-read string|null $curbside_instructions Instructions specific to curbside handoff.
 * @property-read string|null $customer_arrived_at Buyer-reported arrival time for curbside or counter pickup.
 * @property-read string|null $instructions Pickup instructions for the buyer, such as where to go on arrival.
 * @property-read string|null $location_name Name of the store or place where the buyer collects the order.
 * @property-read string|null $picked_up_at When the recipient collected the items, in RFC3339 format.
 * @property-read string|null $pickup_due_at Time by which the buyer should collect the order. Passing it does not change status or emit an event automatically; the merchant decides how to follow up.
 * @property-read 'in_store'|'curbside'|'locker'|'other'|string|null $pickup_mode How the buyer collects the items, such as in store or curbside.
 * @property-read int|null $pickup_window_duration_seconds Width of the promised pickup window, from 0 to 86400 seconds.
 * @property-read int|null $prep_time_duration_seconds Expected preparation time for restaurant and made-to-order pickup, from 0 to 86400 seconds.
 * @property-read string|null $ready_at When the items became ready for pickup, in RFC3339 format.
 * @property-read string|null $timezone Timezone used to display the pickup window. Uses an IANA time zone name.
 * @property-read string|null $vehicle_description Buyer vehicle description used for curbside handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string|null $window_end_at End of the promised pickup window, in RFC3339 format.
 * @property-read string|null $window_start_at Start of the promised pickup window, in RFC3339 format.
 */
class PickupFulfillmentDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'curbside_instructions', 'customer_arrived_at', 'instructions', 'location_name', 'picked_up_at', 'pickup_due_at', 'pickup_mode', 'pickup_window_duration_seconds', 'prep_time_duration_seconds', 'ready_at', 'timezone', 'vehicle_description', 'window_end_at', 'window_start_at'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}
