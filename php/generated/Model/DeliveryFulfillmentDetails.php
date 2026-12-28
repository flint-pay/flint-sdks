<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $carrier Carrier responsible for the local delivery.
 * @property-read string|null $courier_pickup_at Time at which the courier collected the order.
 * @property-read int|null $courier_pickup_window_duration_seconds Width of the promised courier pickup window, from 0 to 86400 seconds.
 * @property-read string|null $courier_provider_name Delivery network or merchant fleet provider handling the job.
 * @property-read string|null $courier_support_phone Buyer-safe support number for the courier or merchant fleet.
 * @property-read string|null $delivered_at When the items were delivered, in RFC3339 format.
 * @property-read string|null $delivery_due_at Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up.
 * @property-read string|null $dispatched_at When the delivery was dispatched, in RFC3339 format.
 * @property-read string|null $dropoff_notes Driver-facing notes for the final handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string|null $external_delivery_id Stable delivery job ID owned by the courier or merchant dispatch system.
 * @property-read string|null $instructions Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read bool|null $no_contact Whether the buyer requested a no-contact handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read int|null $prep_time_duration_seconds Expected preparation time before courier pickup, from 0 to 86400 seconds.
 * @property-read string|null $ready_at Time at which the order became ready for courier pickup.
 * @property-read string|null $service_area_id Delivery service area assigned to this fulfillment.
 * @property-read string|null $timezone Timezone used to display the local delivery window. Uses an IANA time zone name.
 * @property-read string|null $tracking_url Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string|null $window_end_at End of the promised delivery window, in RFC3339 format.
 * @property-read string|null $window_start_at Start of the promised delivery window, in RFC3339 format.
 */
class DeliveryFulfillmentDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['carrier', 'courier_pickup_at', 'courier_pickup_window_duration_seconds', 'courier_provider_name', 'courier_support_phone', 'delivered_at', 'delivery_due_at', 'dispatched_at', 'dropoff_notes', 'external_delivery_id', 'instructions', 'no_contact', 'prep_time_duration_seconds', 'ready_at', 'service_area_id', 'timezone', 'tracking_url', 'window_end_at', 'window_start_at'];
}
