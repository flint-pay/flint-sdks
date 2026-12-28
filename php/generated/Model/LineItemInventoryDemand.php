<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $bundle_component_id ID of the bundle component this demand comes from. Present only on a line item that sells a bundle.
 * @property-read string|null $component_snapshot_id Identifier of the bundle component as it was frozen on the line item. Present only when the bundle component has one. Inventory reservations for the demand use it in place of `bundle_component_id`.
 * @property-read string $inventory_item_id ID of the inventory item each unit of the line item uses.
 * @property-read int $quantity_per_line_item_unit Whole-number quantity; fractional quantities are not supported.
 */
class LineItemInventoryDemand extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_component_id', 'component_snapshot_id', 'inventory_item_id', 'quantity_per_line_item_unit'];
}
