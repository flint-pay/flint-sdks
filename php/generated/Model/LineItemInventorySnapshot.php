<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\LineItemInventoryDemand> $demands The inventory items and quantities each unit of the line item uses.
 * @property-read 'not_tracked'|'tracked'|string $inventory_tracking Whether the line item draws on tracked stock.
 */
class LineItemInventorySnapshot extends \Flint\FlintObject
{
    protected const FIELDS = ['demands', 'inventory_tracking'];
    protected const TYPES = [
        'demands' => [\Flint\Model\LineItemInventoryDemand::class],
    ] + parent::TYPES;
}
