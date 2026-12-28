<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $damaged_quantity_delta Whole-number quantity; fractional quantities are not supported.
 * @property-read string $inventory_item_id ID of the inventory item the stock is for.
 * @property-read string|null $inventory_movement_id Movement this line wrote. `null` when the line changed nothing.
 * @property-read string $location_id ID of the Location that holds the stock.
 * @property-read int $on_hand_quantity_delta Whole-number quantity; fractional quantities are not supported.
 * @property-read int $quality_control_quantity_delta Whole-number quantity; fractional quantities are not supported.
 * @property-read int $quarantined_quantity_delta Whole-number quantity; fractional quantities are not supported.
 */
class InventoryAdjustmentLine extends \Flint\FlintObject
{
    protected const FIELDS = ['damaged_quantity_delta', 'inventory_item_id', 'inventory_movement_id', 'location_id', 'on_hand_quantity_delta', 'quality_control_quantity_delta', 'quarantined_quantity_delta'];
}
