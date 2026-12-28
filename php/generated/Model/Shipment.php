<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at Creation timestamp.
 * @property-read string|null $delivered_at When the shipment was delivered, in RFC3339 format.
 * @property-read 'outbound'|'return'|string $direction Whether the shipment sends items to the buyer or returns items to the merchant.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries.
 * @property-read string|null $external_system Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries.
 * @property-read string $fulfillment_id Fulfillment associated with this shipment.
 * @property-read string|null $handed_off_at Carrier handoff timestamp for outbound and return shipments, using the recorded shipped_at when no separate handoff timestamp exists. For return shipments, this can satisfy an after_handoff execution gate for the declared return_line_items.
 * @property-read array<string, string>|null $metadata Caller-owned key-value metadata associated with the shipment.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $order Order summary returned when the order relationship is expanded. Present only when `expand` includes `order`; `null` when expanded and there is no related order.
 * @property-read string $order_id Order whose items are transported by the shipment.
 * @property-read int $package_count Total number of packages attached to the shipment, including voided packages.
 * @property-read list<\Flint\Model\ExpandedPackageSummary>|null $packages Summaries of the shipment's packages in creation order, returned when the packages relationship is expanded or when the shipment is created with packages.
 * @property-read string|null $return_id Return associated with this shipment, when its direction is return.
 * @property-read list<\Flint\Model\ReturnShipmentLineItemAllocation>|null $return_line_items Return lines and quantities allocated to this return shipment.
 * @property-read string $shipment_id Stable identifier of the shipment.
 * @property-read string|null $shipped_at When the shipment was shipped, in RFC3339 format.
 * @property-read 'created'|'packed'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'exception'|'returned'|'voided'|string $status Read-only shipment state derived from the shipment's package states. An empty shipment remains a created draft. - `created`: The shipment leg exists but has not been packed or handed off. - `packed`: The shipment leg is packed and awaiting carrier handoff. - `shipped`: The shipment leg was handed to the carrier. - `in_transit`: The carrier is moving the shipment through its network. - `out_for_delivery`: The shipment is on its final delivery route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The shipment was returned toward or to its origin. - `voided`: The shipment was voided and will not continue through delivery.
 * @property-read list<'void'|string> $supported_actions Lifecycle actions Flint accepts now, independent of permissions. Contains void while the shipment and its fulfillment permit voiding.
 * @property-read string $updated_at Last update timestamp.
 * @property-read int $version Monotonic shipment version for expected_version checks.
 */
class Shipment extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'delivered_at', 'direction', 'external_reference_id', 'external_system', 'fulfillment_id', 'handed_off_at', 'metadata', 'order', 'order_id', 'package_count', 'packages', 'return_id', 'return_line_items', 'shipment_id', 'shipped_at', 'status', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'metadata' => ['*' => null],
        'order' => \Flint\Model\ExpandedOrderSummary::class,
        'packages' => [\Flint\Model\ExpandedPackageSummary::class],
        'return_line_items' => [\Flint\Model\ReturnShipmentLineItemAllocation::class],
    ] + parent::TYPES;
}
