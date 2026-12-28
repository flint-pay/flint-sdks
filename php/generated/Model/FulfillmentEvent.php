<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'send'|'suppress'|string $buyer_notification_behavior Controls buyer email handling. Omit or use send to send when recipient, template, and deduplication rules allow it. Use suppress when another system owns buyer messaging.
 * @property-read string $created_at Timeline entry creation timestamp.
 * @property-read 'pending'|'on_hold'|'in_progress'|'ready'|'completed'|'canceled'|'failed'|'scheduled'|'accepted'|'preparing'|'picked'|'packed'|'dispatched'|'no_show'|'created'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'exception'|'returned'|'voided'|string|null $current_status Subject status after the recorded transition.
 * @property-read array<string, string>|null $custom_details Free-form details attached to the event.
 * @property-read 'carrier_scan'|'status_changed'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'tracking_updated'|'exception'|'returned'|'custom'|string $event_type The delivery or fulfillment event recorded by this entry.
 * @property-read string|null $external_event_id Event identifier assigned by that integration.
 * @property-read string|null $external_status Status supplied by that integration before mapping to Flint's public status.
 * @property-read string|null $external_system Integration that supplied the event.
 * @property-read string $fulfillment_event_id Unique identifier for this fulfillment event, prefixed `fev_`.
 * @property-read string $fulfillment_id ID of the fulfillment the event belongs to.
 * @property-read string|null $location_description Where the event happened, such as `Louisville, KY`.
 * @property-read string|null $message Human-readable text describing the event.
 * @property-read string|null $occurred_at Provider event timestamp.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $order Present only when `expand` includes `order`; `null` when expanded and there is no related order.
 * @property-read string $order_id ID of the order the fulfillment belongs to.
 * @property-read string|null $package_id ID of the package the event is attached to. Absent when it isn't attached to a package.
 * @property-read 'pending'|'on_hold'|'in_progress'|'ready'|'completed'|'canceled'|'failed'|'scheduled'|'accepted'|'preparing'|'picked'|'packed'|'dispatched'|'no_show'|'created'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'exception'|'returned'|'voided'|string|null $previous_status Subject status before the recorded transition.
 * @property-read 'preserve'|'fulfill'|'release'|string|null $quantity_effect How the transition changes fulfillment quantities. - `preserve`: Keeps the quantity assigned without marking it fulfilled. - `fulfill`: Moves the quantity from assigned to fulfilled. - `release`: Returns the assigned quantity for reassignment.
 * @property-read 'address_issue'|'customer_no_show'|'customer_request'|'fraud_review'|'inventory_issue'|'location_unavailable'|'other'|'payment_review'|'provider_issue'|'provider_no_show'|'scheduling_error'|'scheduling_issue'|string|null $reason Why the fulfillment was paused or an appointment was missed, when the transition recorded a reason.
 * @property-read string|null $reason_message The caller's note, or Flint's note when Flint made the change.
 * @property-read string|null $received_at Flint receive timestamp.
 * @property-read string|null $shipment_id ID of the shipment the event is attached to. Absent when it isn't attached to a shipment.
 * @property-read 'fulfillment'|'shipment'|'package'|string $subject_type Which resource current_status and previous_status describe. - `fulfillment`: The status belongs to the fulfillment named by fulfillment_id. - `shipment`: The status belongs to the shipment named by shipment_id. - `package`: The status belongs to the package named by package_id.
 */
class FulfillmentEvent extends \Flint\FlintObject
{
    protected const FIELDS = ['buyer_notification_behavior', 'created_at', 'current_status', 'custom_details', 'event_type', 'external_event_id', 'external_status', 'external_system', 'fulfillment_event_id', 'fulfillment_id', 'location_description', 'message', 'occurred_at', 'order', 'order_id', 'package_id', 'previous_status', 'quantity_effect', 'reason', 'reason_message', 'received_at', 'shipment_id', 'subject_type'];
    protected const TYPES = [
        'custom_details' => ['*' => null],
        'order' => \Flint\Model\ExpandedOrderSummary::class,
    ] + parent::TYPES;
}
