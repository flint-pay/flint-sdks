<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\InventoryCount $inventory_count The inventory count.
 * @property-read list<\Flint\Model\InventoryLevel> $inventory_levels Post-commit state of every level this command touched, one entry per level. A replay returns the levels the original command produced. Empty when no levels changed.
 */
class InventoryCountResult extends \Flint\FlintObject
{
    protected const FIELDS = ['inventory_count', 'inventory_levels'];
    protected const TYPES = [
        'inventory_count' => \Flint\Model\InventoryCount::class,
        'inventory_levels' => [\Flint\Model\InventoryLevel::class],
    ] + parent::TYPES;
}
