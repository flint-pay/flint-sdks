<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\InventoryLevel> $inventory_levels Post-commit state of every level this command touched, one entry per level. A replay returns the levels the original command produced. Empty when no levels changed.
 * @property-read \Flint\Model\InventoryTransfer $inventory_transfer The inventory transfer.
 */
class InventoryTransferResult extends \Flint\FlintObject
{
    protected const FIELDS = ['inventory_levels', 'inventory_transfer'];
    protected const TYPES = [
        'inventory_levels' => [\Flint\Model\InventoryLevel::class],
        'inventory_transfer' => \Flint\Model\InventoryTransfer::class,
    ] + parent::TYPES;
}
