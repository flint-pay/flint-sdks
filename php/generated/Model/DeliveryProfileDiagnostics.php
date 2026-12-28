<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $active_method_definitions_count Number of active delivery methods whose type is allowed by this profile.
 * @property-read bool $covers_all_items True when this is the physical catalog default and every active physical catalog obligation uses it.
 * @property-read int $locations_without_rates_count Number of active Locations that no active delivery method compatible with this profile can use as an origin.
 * @property-read list<string> $unassigned_locations Up to 20 active Location IDs that no compatible active delivery method can use as an origin. Use locations_without_rates_count for the complete count.
 * @property-read bool $unassigned_locations_truncated True when more matching Locations exist than are returned in unassigned_locations.
 * @property-read int $zone_country_count Number of distinct countries explicitly named by zones referenced from compatible active delivery methods.
 */
class DeliveryProfileDiagnostics extends \Flint\FlintObject
{
    protected const FIELDS = ['active_method_definitions_count', 'covers_all_items', 'locations_without_rates_count', 'unassigned_locations', 'unassigned_locations_truncated', 'zone_country_count'];
}
