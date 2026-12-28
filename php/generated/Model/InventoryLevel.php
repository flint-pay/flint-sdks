<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $available_quantity Derived and never written: on_hand minus unavailable, held, committed, and safety stock, never below 0. See shortage_quantity for the excess. Whole-number quantity; fractional quantities are not supported.
 * @property-read int $backordered_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $claim_version Advances only when held, committed, or backordered quantities change.
 * @property-read int $committed_quantity Units promised to accepted orders. Still physically present until fulfillment consumes them. Whole-number quantity; fractional quantities are not supported.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read int $damaged_quantity On-hand units known to be damaged. Not sellable. Whole-number quantity; fractional quantities are not supported.
 * @property-read int $held_quantity Units claimed by an open reservation that has not been committed. Whole-number quantity; fractional quantities are not supported.
 * @property-read int $incoming_quantity Units recorded as inbound but not yet on hand. Does not count toward availability. Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\InventoryItem|null $inventory_item The inventory item this level belongs to. Present only when the list request asked for expand=inventory_item.
 * @property-read string $inventory_item_id ID of the inventory item the stock is for.
 * @property-read string $inventory_level_id Unique identifier for this inventory level, prefixed `invl_`.
 * @property-read string $location_id ID of the Location that holds the stock.
 * @property-read int $on_hand_quantity Units physically present at the Location, in any condition. Whole-number quantity; fractional quantities are not supported.
 * @property-read int $physical_version Advances only when on-hand or condition quantities change.
 * @property-read int $quality_control_quantity On-hand units awaiting inspection. Not sellable. Whole-number quantity; fractional quantities are not supported.
 * @property-read int $quarantined_quantity On-hand units isolated for review. Not sellable. Whole-number quantity; fractional quantities are not supported.
 * @property-read int $safety_stock_quantity Buffer withheld from allocation. Change it with PATCH /v1/inventory-levels/{inventory_level_id}. Whole-number quantity; fractional quantities are not supported.
 * @property-read int $shortage_quantity Derived: claims exceeding sellable physical stock. Positive only after stock is lost, damaged, or corrected down. Whole-number quantity; fractional quantities are not supported.
 * @property-read int $unavailable_on_hand_quantity Derived: quality_control + damaged + quarantined. Whole-number quantity; fractional quantities are not supported.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Changes on every quantity or claim change at this level, including holds and commits. Read it immediately before a PATCH. A level that a counted adjustment creates without a quantity change starts at version 0.
 */
class InventoryLevel extends \Flint\FlintObject
{
    protected const FIELDS = ['available_quantity', 'backordered_quantity', 'claim_version', 'committed_quantity', 'created_at', 'damaged_quantity', 'held_quantity', 'incoming_quantity', 'inventory_item', 'inventory_item_id', 'inventory_level_id', 'location_id', 'on_hand_quantity', 'physical_version', 'quality_control_quantity', 'quarantined_quantity', 'safety_stock_quantity', 'shortage_quantity', 'unavailable_on_hand_quantity', 'updated_at', 'version'];
    protected const TYPES = [
        'inventory_item' => \Flint\Model\InventoryItem::class,
    ] + parent::TYPES;
}
