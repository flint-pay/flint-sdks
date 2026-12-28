<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $inventory_allocation_policy_id ID of the allocation policy that routes demand.
 * @property-read string|null $inventory_allocation_policy_revision_id ID of the allocation policy revision that routes demand.
 * @property-read string|null $location_id ID of the fixed Location that serves all demand.
 * @property-read 'fixed_location'|'policy'|'policy_revision'|string $type How Flint routes demand to Locations.
 */
class InventoryRoutingSource extends \Flint\FlintObject
{
    protected const FIELDS = ['inventory_allocation_policy_id', 'inventory_allocation_policy_revision_id', 'location_id', 'type'];
}
