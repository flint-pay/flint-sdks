<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $group_priority Priority of the group this Location belongs to. Routing prefers the lowest number.
 * @property-read string $location_id ID of a Location in this priority group.
 */
class InventoryAllocationPolicyLocation extends \Flint\FlintObject
{
    protected const FIELDS = ['group_priority', 'location_id'];

    /** @return array{group_priority: int, location_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
