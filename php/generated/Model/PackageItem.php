<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $bundle_component_id Bundle component this item counts, in component units. `null` when the line isn't a bundle component or a legacy allocation has no component recorded. Look the component up in the order line's bundle_components.
 * @property-read string $created_at Creation timestamp.
 * @property-read string $fulfillment_id Fulfillment containing this package item.
 * @property-read array<string, string>|null $metadata Caller-owned metadata for this package item.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $order Present only when `expand` includes `order`; `null` when expanded and there is no related order.
 * @property-read string $order_id Order containing the allocated line item.
 * @property-read string $order_line_item_id Order line whose quantity this package item allocates.
 * @property-read string $package_id Package containing this item.
 * @property-read string $package_item_id Unique identifier for this package allocation.
 * @property-read int $quantity Whole-number quantity in component units for a bundle component, or line units otherwise; fractional quantities are not supported.
 * @property-read string $shipment_id Shipment containing the package.
 * @property-read string $updated_at Last update timestamp.
 * @property-read int $version Persisted item version, independent of package shipment and capacity guards.
 */
class PackageItem extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_component_id', 'created_at', 'fulfillment_id', 'metadata', 'order', 'order_id', 'order_line_item_id', 'package_id', 'package_item_id', 'quantity', 'shipment_id', 'updated_at', 'version'];
    protected const TYPES = [
        'metadata' => ['*' => null],
        'order' => \Flint\Model\ExpandedOrderSummary::class,
    ] + parent::TYPES;
}
