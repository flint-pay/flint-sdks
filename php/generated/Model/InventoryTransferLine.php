<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $canceled_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read 'sellable'|'quality_control'|'damaged'|'quarantined'|string $condition Condition of the units being moved.
 * @property-read int $departed_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string $inventory_item_id ID of the inventory item to move.
 * @property-read string $inventory_transfer_line_id Unique identifier for this inventory transfer line, prefixed `invtrln_`.
 * @property-read int $lost_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $received_damaged_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $received_quality_control_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $received_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $received_quarantined_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $received_sellable_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $requested_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $returned_quantity Whole-number quantity; fractional quantities are not supported.
 */
class InventoryTransferLine extends \Flint\FlintObject
{
    protected const FIELDS = ['canceled_quantity', 'condition', 'departed_quantity', 'inventory_item_id', 'inventory_transfer_line_id', 'lost_quantity', 'received_damaged_quantity', 'received_quality_control_quantity', 'received_quantity', 'received_quarantined_quantity', 'received_sellable_quantity', 'requested_quantity', 'returned_quantity'];
}
