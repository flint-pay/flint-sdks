<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $carrier Carrier transporting the package.
 * @property-read string $created_at Creation timestamp.
 * @property-read string|null $delivered_at Package delivery timestamp.
 * @property-read \Flint\Model\Dimensions|null $dimensions Physical length, width, and height of the package.
 * @property-read string|null $expected_delivery_at When the carrier or merchant expects this package to arrive. Null when no estimate is set. Retained after delivery as history. This estimate is separate from the fulfillment's promised shipment window.
 * @property-read string $fulfillment_id Fulfillment whose items are in the package.
 * @property-read list<\Flint\Model\BuyerPackageItem>|null $items Order line quantities allocated to this outbound package. Present when the package has items.
 * @property-read string|null $label_url Return-label URL supplied by the merchant's integration. Included for return packages; omitted for outbound packages. Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string $order_id Order whose items are in the package.
 * @property-read string $package_id Stable identifier of the package.
 * @property-read string|null $return_id Return this package belongs to. Present only on packages of return shipments.
 * @property-read list<\Flint\Model\ReturnShipmentLineItemAllocation>|null $return_line_items Return line quantities allocated to this parcel. Present only on packages of return shipments.
 * @property-read string|null $service_code Carrier service used for the package.
 * @property-read string $shipment_id Shipment carrying this package.
 * @property-read string|null $shipped_at Package handoff timestamp.
 * @property-read 'created'|'packed'|'shipped'|'in_transit'|'out_for_delivery'|'delivered'|'delivery_attempted'|'exception'|'returned'|'voided'|string $status Current package lifecycle state. Package states are the source used to derive shipment status. - `created`: The package record exists but has not been packed or handed off. - `packed`: The package is packed and awaiting carrier handoff. - `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`: The package is on its final delivery route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package was returned toward or to its origin. - `voided`: The package was voided and will not continue through delivery.
 * @property-read string|null $tracking_number Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string|null $tracking_url Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string $updated_at Last update timestamp.
 * @property-read int $version Monotonic package version for expected_version checks.
 * @property-read \Flint\Model\Weight|null $weight Physical weight of the package.
 */
class BuyerPackage extends \Flint\FlintObject
{
    protected const FIELDS = ['carrier', 'created_at', 'delivered_at', 'dimensions', 'expected_delivery_at', 'fulfillment_id', 'items', 'label_url', 'order_id', 'package_id', 'return_id', 'return_line_items', 'service_code', 'shipment_id', 'shipped_at', 'status', 'tracking_number', 'tracking_url', 'updated_at', 'version', 'weight'];
    protected const TYPES = [
        'dimensions' => \Flint\Model\Dimensions::class,
        'items' => [\Flint\Model\BuyerPackageItem::class],
        'return_line_items' => [\Flint\Model\ReturnShipmentLineItemAllocation::class],
        'weight' => \Flint\Model\Weight::class,
    ] + parent::TYPES;
}
