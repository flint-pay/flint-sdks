<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $automatic_completion_at Earliest time Flint can complete this shipment fulfillment automatically. Null when automatic completion does not apply. A timestamp in the past means the shipment is due for the next hourly run.
 * @property-read list<\Flint\Model\FulfillmentChargeLink>|null $charges Order charges associated with this fulfillment.
 * @property-read string|null $completed_at When the fulfillment was completed. Mirrors the completion time for its type: delivered_at for shipment, local delivery, and digital fulfillments, picked_up_at for pickup, service_details.completed_at for service fulfillments, and the order's paid_at for handovers completed at payment. Omitted until a completion time is recorded.
 * @property-read string $created_at When the fulfillment was created, in RFC3339 format.
 * @property-read string|null $customer_id Customer receiving this fulfillment, when one is set.
 * @property-read \Flint\Model\BuyerDigitalFulfillmentDetails|null $digital_details Delivery URL and completion time for a digital fulfillment.
 * @property-read string|null $dispatched_at First time this fulfillment reached dispatched.
 * @property-read string $fulfillment_id Stable identifier of the fulfillment.
 * @property-read list<\Flint\Model\BuyerFulfillmentLineItem> $line_items Order lines and quantities allocated to this fulfillment.
 * @property-read \Flint\Model\BuyerDeliveryFulfillmentDetails|null $local_delivery_details Courier, delivery window, and handoff details for a local delivery fulfillment.
 * @property-read string $order_id Order whose items this fulfillment delivers.
 * @property-read string|null $order_number Human-readable number of the order this fulfillment belongs to. Omitted when the order has no number.
 * @property-read \Flint\Model\BuyerFulfillmentOutcome|null $outcome Terminal outcome details. Present exactly when status is no_show.
 * @property-read list<\Flint\Model\BuyerExpandedPackageSummary>|null $packages Packages associated with this fulfillment.
 * @property-read string|null $packed_at First time this fulfillment reached packed.
 * @property-read string|null $picked_at First time this fulfillment reached picked.
 * @property-read \Flint\Model\PickupFulfillmentDetails|null $pickup_details Pickup window, pickup mode, and handoff times for a pickup fulfillment.
 * @property-read \Flint\Model\FulfillmentRecipient|null $recipient Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string|null $scheduled_start_at Derived start of the service schedule or pickup, local delivery, or shipment window. Null when no schedule is booked, including digital fulfillments. Details remain the authoritative schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last descending. Sorting by due_at compares this same value with nulls last ascending and first descending. Ties use fulfillment_id in the same direction.
 * @property-read \Flint\Model\ServiceFulfillmentDetails|null $service_details Schedule and completion details for a service fulfillment.
 * @property-read \Flint\Model\ShipmentFulfillmentDetails|null $shipment_details Shipping schedule and ship time for a shipment fulfillment. Present only on shipment fulfillments with at least one value.
 * @property-read list<\Flint\Model\BuyerExpandedShipmentSummary>|null $shipments Shipments associated with this fulfillment.
 * @property-read 'pending'|'in_progress'|'ready'|'completed'|'canceled'|'failed'|'scheduled'|'accepted'|'preparing'|'picked'|'packed'|'dispatched'|'no_show'|string $status Buyer-visible fulfillment status. Held fulfillments show their pre-hold status.
 * @property-read string|null $terminal_at When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This records the state transition; completed_at records completion evidence supplied for the fulfillment.
 * @property-read 'shipment'|'pickup'|'local_delivery'|'digital'|'service'|'handover'|string $type How the items are delivered: shipment, pickup, local delivery, digital delivery, or service.
 * @property-read string $updated_at When the fulfillment was last updated, in RFC3339 format.
 * @property-read int $version Monotonic fulfillment version for expected_version checks.
 */
class BuyerFulfillment extends \Flint\FlintObject
{
    protected const FIELDS = ['automatic_completion_at', 'charges', 'completed_at', 'created_at', 'customer_id', 'digital_details', 'dispatched_at', 'fulfillment_id', 'line_items', 'local_delivery_details', 'order_id', 'order_number', 'outcome', 'packages', 'packed_at', 'picked_at', 'pickup_details', 'recipient', 'scheduled_start_at', 'service_details', 'shipment_details', 'shipments', 'status', 'terminal_at', 'type', 'updated_at', 'version'];
    protected const TYPES = [
        'charges' => [\Flint\Model\FulfillmentChargeLink::class],
        'digital_details' => \Flint\Model\BuyerDigitalFulfillmentDetails::class,
        'line_items' => [\Flint\Model\BuyerFulfillmentLineItem::class],
        'local_delivery_details' => \Flint\Model\BuyerDeliveryFulfillmentDetails::class,
        'outcome' => \Flint\Model\BuyerFulfillmentOutcome::class,
        'packages' => [\Flint\Model\BuyerExpandedPackageSummary::class],
        'pickup_details' => \Flint\Model\PickupFulfillmentDetails::class,
        'recipient' => \Flint\Model\FulfillmentRecipient::class,
        'service_details' => \Flint\Model\ServiceFulfillmentDetails::class,
        'shipment_details' => \Flint\Model\ShipmentFulfillmentDetails::class,
        'shipments' => [\Flint\Model\BuyerExpandedShipmentSummary::class],
    ] + parent::TYPES;
}
