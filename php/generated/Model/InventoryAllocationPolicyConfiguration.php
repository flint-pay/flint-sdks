<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\InventoryAllocationPolicyLocation> $location_groups Locations ranked into priority groups. Routing prefers the lowest group priority, then the lowest location ID.
 * @property-read int $maximum_locations_per_assignment Upper bound on how many Locations one assignment may use. Defaults to 1 for single_location and 10 for split_when_required. single_location requires 1 when sent.
 * @property-read 'single_location'|'split_when_required'|string $splitting_behavior single_location fails rather than splitting demand across Locations; split_when_required allows a split when no single Location can serve the whole request.
 * @property-read 'location_id_ascending'|string $within_group_order Tie-break inside a priority group. Ascending location ID keeps assignments reproducible.
 */
class InventoryAllocationPolicyConfiguration extends \Flint\FlintObject
{
    protected const FIELDS = ['location_groups', 'maximum_locations_per_assignment', 'splitting_behavior', 'within_group_order'];
    protected const TYPES = [
        'location_groups' => [\Flint\Model\InventoryAllocationPolicyLocation::class],
    ] + parent::TYPES;
}
