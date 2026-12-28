<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string $return_id Return that owns return_line_item_id.
 * @property-read string $return_line_item_id Return line whose quantity is allocated to the shipment or package.
 */
class ReturnShipmentLineItemAllocation extends \Flint\FlintObject
{
    protected const FIELDS = ['quantity', 'return_id', 'return_line_item_id'];

    /** @return array{quantity: int, return_id: string, return_line_item_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
