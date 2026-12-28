<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\InventoryAdjustment $inventory_adjustment The recorded adjustment.
 * @property-read list<\Flint\Model\InventoryLevel> $inventory_levels Post-commit state of every level this command touched, one entry per level. A replay returns the levels the original command produced. Empty when no levels changed.
 */
class InventoryAdjustmentResult extends \Flint\FlintObject
{
    protected const FIELDS = ['inventory_adjustment', 'inventory_levels'];
    protected const TYPES = [
        'inventory_adjustment' => \Flint\Model\InventoryAdjustment::class,
        'inventory_levels' => [\Flint\Model\InventoryLevel::class],
    ] + parent::TYPES;
}
