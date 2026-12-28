<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read 'pending'|'in_progress'|'ready'|'completed'|'canceled'|'failed'|'scheduled'|'accepted'|'preparing'|'picked'|'packed'|'dispatched'|'no_show'|'created'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'exception'|'returned'|'voided'|string|null $current_status Status of the same subject immediately after this event, using the vocabulary selected by subject_type. This is the status recorded at occurred_at, which may differ from the resource's current status. Omitted when the event does not record a status change.
 * @property-read 'carrier_scan'|'status_changed'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'tracking_updated'|'exception'|'returned'|'custom'|string $event_type The delivery or fulfillment event recorded by this entry. - `carrier_scan`: A carrier reported a tracking observation. - `status_changed`: The fulfillment, shipment, or package changed status; current_status and previous_status identify the transition and subject_type identifies the resource. - `shipped`: The package was handed to the carrier. - `in_transit`: The package is moving through the carrier's network. - `out_for_delivery`: The package is on its final delivery route. - `delivered`: The package reached its destination. - `delivery_attempted`: The carrier attempted delivery without completing it. - `tracking_updated`: The package's tracking information changed. - `exception`: A delivery problem interrupted the package's progress. - `returned`: The package was returned to its sender. - `custom`: The merchant or its integration recorded a custom observation.
 * @property-read string $fulfillment_event_id Unique identifier for this fulfillment event, prefixed `fev_`.
 * @property-read string $fulfillment_id ID of the fulfillment the event belongs to.
 * @property-read string|null $location_description Where the event happened, such as `Louisville, KY`.
 * @property-read string $occurred_at RFC3339 timestamp.
 * @property-read string $order_id ID of the order the fulfillment belongs to.
 * @property-read string|null $package_id ID of the package the event is attached to. Absent when it isn't attached to a package.
 * @property-read 'pending'|'in_progress'|'ready'|'completed'|'canceled'|'failed'|'scheduled'|'accepted'|'preparing'|'picked'|'packed'|'dispatched'|'no_show'|'created'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'exception'|'returned'|'voided'|string|null $previous_status Status of the subject immediately before this event. subject_type selects the fulfillment, shipment, or package status vocabulary; fulfillment_id, shipment_id, or package_id identifies that resource. Omitted when the event does not record a status change.
 * @property-read string|null $shipment_id ID of the shipment the event is attached to. Absent when it isn't attached to a shipment.
 */
class BuyerFulfillmentEvent extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'current_status', 'event_type', 'fulfillment_event_id', 'fulfillment_id', 'location_description', 'occurred_at', 'order_id', 'package_id', 'previous_status', 'shipment_id'];
}
