<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $address Published postal address. `null` when the Location has no address on record.
 * @property-read \Flint\Model\LocationCoordinate|null $coordinate Latitude and longitude of the Location. Omitted when none was sent.
 * @property-read 'merchant_supplied'|'geocoded'|string|null $coordinate_source Where `coordinate` came from. Omitted when the Location has no coordinate.
 * @property-read string $created_at Time the Location was created.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read int $geography_version Read-only version that advances only on geography changes and is pinned by tax and delivery dependencies. It is not a request fence.
 * @property-read bool $inventory_allocation_enabled Whether this Location accepts inventory allocation. Always present, including false when allocation is not configured.
 * @property-read string $location_id Stable Location ID.
 * @property-read array<string, string> $metadata Caller-owned metadata.
 * @property-read string $name Merchant-facing Location name.
 * @property-read 'active'|'inactive'|'archived'|string $status Current Location lifecycle status.
 * @property-read string $timezone IANA timezone for local schedules.
 * @property-read string $updated_at Time the Location last changed.
 * @property-read int $version Optimistic-concurrency version that advances on every Location change.
 */
class Location extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'coordinate', 'coordinate_source', 'created_at', 'external_reference_id', 'geography_version', 'inventory_allocation_enabled', 'location_id', 'metadata', 'name', 'status', 'timezone', 'updated_at', 'version'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
        'coordinate' => \Flint\Model\LocationCoordinate::class,
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}
