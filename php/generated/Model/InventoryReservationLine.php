<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $allocated_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $at_risk_committed_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $at_risk_held_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $backordered_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $bundle_component_id ID of the bundle component this line covers. Absent when the line isn't for a bundle component.
 * @property-read int $committed_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $consumed_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string $demand_key Key of the demand this line serves. Matches the `demand_key` you sent, or the inventory item ID when you sent none.
 * @property-read int $held_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string $inventory_item_id ID of the inventory item to reserve.
 * @property-read string $inventory_reservation_line_id Unique identifier for this inventory reservation line, prefixed `invrln_`.
 * @property-read string $location_id ID of the Location the stock is allocated from.
 * @property-read string|null $order_id Order that owns this record or its referenced line item and charge.
 * @property-read string|null $order_line_item_id ID of the order line item this line covers. Absent unless an order holds the reservation.
 * @property-read int $reallocated_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $released_from_backordered_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $released_from_committed_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $released_from_held_quantity Whole-number quantity; fractional quantities are not supported.
 */
class InventoryReservationLine extends \Flint\FlintObject
{
    protected const FIELDS = ['allocated_quantity', 'at_risk_committed_quantity', 'at_risk_held_quantity', 'backordered_quantity', 'bundle_component_id', 'committed_quantity', 'consumed_quantity', 'demand_key', 'held_quantity', 'inventory_item_id', 'inventory_reservation_line_id', 'location_id', 'order_id', 'order_line_item_id', 'reallocated_quantity', 'released_from_backordered_quantity', 'released_from_committed_quantity', 'released_from_held_quantity'];
}
