<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $created_at When the shipment was created, in RFC3339 format.
 * @property-read string|null $delivered_at When the shipment was delivered, in RFC3339 format.
 * @property-read 'outbound'|'return'|string $direction Whether the shipment sends items to the buyer or returns items to the merchant.
 * @property-read string $fulfillment_id Fulfillment associated with this shipment.
 * @property-read string|null $handed_off_at When the carrier accepted the shipment, in RFC3339 format.
 * @property-read int $package_count Total number of packages attached to the shipment, including voided packages.
 * @property-read string|null $return_id ID of the Return this shipment sends back. Present only on return shipments.
 * @property-read string $shipment_id Stable identifier of the expanded shipment.
 * @property-read string|null $shipped_at When the shipment was shipped, in RFC3339 format.
 * @property-read 'created'|'packed'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'exception'|'returned'|'voided'|string $status Read-only shipment state. - `created`: The shipment leg exists but has not been packed or handed off. - `packed`: The shipment leg is packed and awaiting carrier handoff. - `shipped`: The shipment leg was handed to the carrier. - `in_transit`: The carrier is moving the shipment through its network. - `out_for_delivery`: The shipment is on its final delivery route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The shipment was returned toward or to its origin. - `voided`: The shipment was voided and will not continue through delivery.
 * @property-read list<'void'|string>|null $supported_actions Lifecycle actions Flint accepts now, independent of permissions. Contains void while the shipment and its fulfillment permit voiding. Always present with merchant credentials.
 * @property-read string|null $updated_at When the shipment was last updated, in RFC3339 format.
 */
class ExpandedShipmentSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'delivered_at', 'direction', 'fulfillment_id', 'handed_off_at', 'package_count', 'return_id', 'shipment_id', 'shipped_at', 'status', 'supported_actions', 'updated_at'];
}
