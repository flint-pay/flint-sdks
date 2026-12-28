<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $inventory_item_id ID of the inventory item each unit of the line item uses.
 * @property-read int $quantity_per_line_item_unit Whole-number quantity; fractional quantities are not supported.
 */
class OrderDraftLineItemInventoryDemandInput extends \Flint\FlintObject
{
    protected const FIELDS = ['inventory_item_id', 'quantity_per_line_item_unit'];

    /** @return array{inventory_item_id: string, quantity_per_line_item_unit: int} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
