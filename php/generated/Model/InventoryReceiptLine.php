<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'sellable'|'quality_control'|'damaged'|'quarantined'|'lost'|string $disposition sellable adds on-hand stock available for sale. quality_control, damaged, and quarantined add on-hand stock to the matching condition bucket. lost records returned units that were lost and changes no stock quantity.
 * @property-read string $inventory_item_id ID of the inventory item the stock is for.
 * @property-read string|null $inventory_movement_id Movement this line wrote. Absent when the line wrote none.
 * @property-read string $inventory_receipt_line_id Unique identifier for this inventory receipt line, prefixed `invrecln_`.
 * @property-read string|null $inventory_reservation_id ID of the reservation whose consumed stock these units came from.
 * @property-read string|null $inventory_reservation_line_id ID of the consumed reservation line these units came from.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string $receiving_location_id ID of the Location that receives the units.
 * @property-read string|null $return_disposition_id ID of the Return disposition this receipt records. Absent when the receipt isn't linked to a Return.
 * @property-read string|null $return_id Return that owns return_line_item_id. `null` when return_line_item_id is null.
 * @property-read string|null $return_line_item_id ID of the Return line item these units belong to. Absent when the line isn't linked to a Return.
 */
class InventoryReceiptLine extends \Flint\FlintObject
{
    protected const FIELDS = ['disposition', 'inventory_item_id', 'inventory_movement_id', 'inventory_receipt_line_id', 'inventory_reservation_id', 'inventory_reservation_line_id', 'quantity', 'receiving_location_id', 'return_disposition_id', 'return_id', 'return_line_item_id'];
}
