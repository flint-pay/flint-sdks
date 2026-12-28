<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\FulfillmentHold|null $active_hold Current hold details. Present exactly when status is on_hold.
 * @property-read string|null $automatic_completion_at Earliest time Flint can complete this shipment fulfillment automatically. Null when automatic completion does not apply. A timestamp in the past means the shipment is due for the next hourly run.
 * @property-read list<\Flint\Model\FulfillmentChargeLink>|null $charges Order charges associated with this fulfillment.
 * @property-read string|null $completed_at When the fulfillment was completed. Mirrors the completion time for its type: delivered_at for shipment, local delivery, and digital fulfillments, picked_up_at for pickup, service_details.completed_at for service fulfillments, and the order's paid_at for handovers completed at payment. Omitted until a completion time is recorded.
 * @property-read string $created_at When the fulfillment was created, in RFC3339 format.
 * @property-read string|null $customer_id Customer receiving this fulfillment, when one is set.
 * @property-read string|null $delivery_choice_group_id Delivery choice group that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials.
 * @property-read string|null $delivery_execution_leg_id Execution leg of the selected delivery option that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials.
 * @property-read string|null $delivery_method_id Delivery method chosen for this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Also `null` when it was created before this field was added. Always present with merchant credentials.
 * @property-read string|null $delivery_selection_id Delivery selection that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials.
 * @property-read string|null $device_id Device associated with the fulfillment, when one is recorded.
 * @property-read \Flint\Model\DigitalFulfillmentDetails|null $digital_details Delivery URL and completion time for a digital fulfillment.
 * @property-read string|null $dispatched_at First time this fulfillment reached dispatched.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read string $fulfillment_id Stable identifier of the fulfillment.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field.
 * @property-read list<\Flint\Model\FulfillmentLineItem> $line_items Order lines and quantities allocated to this fulfillment.
 * @property-read \Flint\Model\DeliveryFulfillmentDetails|null $local_delivery_details Courier, delivery window, and handoff details for a local delivery fulfillment.
 * @property-read string|null $location_id Merchant location responsible for this fulfillment.
 * @property-read array<string, string>|null $metadata Caller-owned key-value metadata associated with the fulfillment.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $order Order summary returned when the order relationship is expanded. Present only when `expand` includes `order`; `null` when expanded and there is no related order.
 * @property-read string $order_id Order whose items this fulfillment delivers.
 * @property-read string|null $order_number Human-readable number of the order this fulfillment belongs to. Omitted when the order has no number.
 * @property-read \Flint\Model\FulfillmentOutcome|null $outcome Terminal outcome details. Present exactly when status is no_show.
 * @property-read list<\Flint\Model\ExpandedPackageSummary>|null $packages Packages associated with this fulfillment.
 * @property-read string|null $packed_at First time this fulfillment reached packed.
 * @property-read string|null $picked_at First time this fulfillment reached picked.
 * @property-read \Flint\Model\PickupFulfillmentDetails|null $pickup_details Pickup window, pickup mode, and handoff times for a pickup fulfillment.
 * @property-read \Flint\Model\FulfillmentRecipient|null $recipient Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string|null $scheduled_start_at Derived start of the service schedule or pickup, local delivery, or shipment window. Null when no schedule is booked, including digital fulfillments. Details remain the authoritative schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last descending. Sorting by due_at compares this same value with nulls last ascending and first descending. Ties use fulfillment_id in the same direction.
 * @property-read \Flint\Model\ServiceFulfillmentDetails|null $service_details Schedule and completion details for a service fulfillment.
 * @property-read \Flint\Model\ShipmentFulfillmentDetails|null $shipment_details Shipping schedule and ship time for a shipment fulfillment. Present only on shipment fulfillments with at least one value.
 * @property-read list<\Flint\Model\ExpandedShipmentSummary>|null $shipments Shipments associated with this fulfillment.
 * @property-read 'pending'|'accepted'|'on_hold'|'in_progress'|'ready'|'completed'|'canceled'|'failed'|'scheduled'|'preparing'|'picked'|'packed'|'dispatched'|'no_show'|string $status Current fulfillment lifecycle status. Read supported_actions for available transitions. - `pending`: Work has not started and has not been accepted. Approval may be required before work can begin. - `accepted`: The provider accepted the fulfillment; work has not started. - `on_hold`: A status hold paused work. Release it to restore active_hold.previous_status, or use a supported forward action. Refund holds do not set this status. - `in_progress`: Work has started and is not yet ready or complete. - `ready`: The fulfillment is ready for pickup, handoff, or completion. - `completed`: All fulfillment work completed successfully. - `canceled`: The fulfillment was intentionally canceled and will not continue. - `failed`: The fulfillment could not be completed. Resolve the recorded reason before creating replacement work. - `scheduled`: The fulfillment is scheduled for its recorded service or pickup window. - `preparing`: Warehouse or provider preparation is underway. - `picked`: The assigned items have been picked. - `packed`: The assigned items have been packed. - `dispatched`: The fulfillment left its origin for delivery or handoff. - `no_show`: A service appointment was missed. Read outcome for the recorded reason.
 * @property-read list<'accept'|'cancel'|'complete'|'dispatch'|'fail'|'hold'|'mark_no_show'|'mark_packed'|'mark_picked'|'mark_preparing'|'mark_ready'|'release_hold'|'schedule'|'start'|string>|null $supported_actions Read-only lifecycle actions accepted now, based on the fulfillment, its order payment status, holds, and shipment progress. Empty when none are available. Values name the verb route with hyphens replaced by underscores. Always present with merchant credentials.
 * @property-read string|null $terminal_at When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This records the state transition; completed_at records completion evidence supplied for the fulfillment.
 * @property-read 'shipment'|'pickup'|'local_delivery'|'digital'|'service'|'handover'|string $type How the items are delivered: shipment, pickup, local delivery, digital delivery, or service.
 * @property-read string $updated_at When the fulfillment was last updated, in RFC3339 format.
 * @property-read int $version Monotonic fulfillment version for expected_version checks.
 */
class Fulfillment extends \Flint\FlintObject
{
    protected const FIELDS = ['active_hold', 'automatic_completion_at', 'charges', 'completed_at', 'created_at', 'customer_id', 'delivery_choice_group_id', 'delivery_execution_leg_id', 'delivery_method_id', 'delivery_selection_id', 'device_id', 'digital_details', 'dispatched_at', 'external_reference_id', 'fulfillment_id', 'idempotency_key', 'line_items', 'local_delivery_details', 'location_id', 'metadata', 'order', 'order_id', 'order_number', 'outcome', 'packages', 'packed_at', 'picked_at', 'pickup_details', 'recipient', 'scheduled_start_at', 'service_details', 'shipment_details', 'shipments', 'status', 'supported_actions', 'terminal_at', 'type', 'updated_at', 'version'];
    protected const TYPES = [
        'active_hold' => \Flint\Model\FulfillmentHold::class,
        'charges' => [\Flint\Model\FulfillmentChargeLink::class],
        'digital_details' => \Flint\Model\DigitalFulfillmentDetails::class,
        'line_items' => [\Flint\Model\FulfillmentLineItem::class],
        'local_delivery_details' => \Flint\Model\DeliveryFulfillmentDetails::class,
        'metadata' => ['*' => null],
        'order' => \Flint\Model\ExpandedOrderSummary::class,
        'outcome' => \Flint\Model\FulfillmentOutcome::class,
        'packages' => [\Flint\Model\ExpandedPackageSummary::class],
        'pickup_details' => \Flint\Model\PickupFulfillmentDetails::class,
        'recipient' => \Flint\Model\FulfillmentRecipient::class,
        'service_details' => \Flint\Model\ServiceFulfillmentDetails::class,
        'shipment_details' => \Flint\Model\ShipmentFulfillmentDetails::class,
        'shipments' => [\Flint\Model\ExpandedShipmentSummary::class],
    ] + parent::TYPES;
}
