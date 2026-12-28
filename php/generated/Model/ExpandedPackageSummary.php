<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $carrier Carrier transporting the package.
 * @property-read string|null $created_at When the package was created, in RFC3339 format.
 * @property-read string|null $delivered_at When the package was delivered, in RFC3339 format.
 * @property-read string|null $expected_delivery_at When the carrier or merchant expects this package to arrive. Null when no estimate is set. Retained after delivery as history. This estimate is separate from the fulfillment's promised shipment window.
 * @property-read string $fulfillment_id Fulfillment whose items are in the package.
 * @property-read string $package_id Stable identifier of the expanded package.
 * @property-read string|null $service_code Carrier service used for the package.
 * @property-read string $shipment_id Shipment carrying this package.
 * @property-read string|null $shipped_at When the package was shipped, in RFC3339 format.
 * @property-read 'created'|'packed'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'exception'|'returned'|'voided'|string $status Current package lifecycle state. - `created`: The package record exists but has not been packed or handed off. - `packed`: The package is packed and awaiting carrier handoff. - `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`: The package is on its final delivery route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package was returned toward or to its origin. - `voided`: The package was voided and will not continue through delivery.
 * @property-read list<'mark_delivered'|'mark_delivery_attempted'|'mark_exception'|'mark_in_transit'|'mark_out_for_delivery'|'mark_packed'|'mark_returned'|'mark_shipped'|'void'|string>|null $supported_actions Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to refresh expected_delivery_at. Always present with merchant credentials.
 * @property-read string|null $tracking_number Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string|null $tracking_url Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string|null $updated_at When the package was last updated, in RFC3339 format.
 * @property-read int $version Monotonic package version for expected_version checks.
 */
class ExpandedPackageSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['carrier', 'created_at', 'delivered_at', 'expected_delivery_at', 'fulfillment_id', 'package_id', 'service_code', 'shipment_id', 'shipped_at', 'status', 'supported_actions', 'tracking_number', 'tracking_url', 'updated_at', 'version'];
}
