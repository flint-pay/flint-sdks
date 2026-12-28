<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DeliveryLocationSetConfiguration $configuration Current member Locations.
 * @property-read string $created_at Time the location set was created.
 * @property-read string $current_delivery_location_set_revision_id Immutable revision used for new quotes.
 * @property-read string $delivery_location_set_id Stable delivery location set ID.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read array<string, string>|null $metadata Caller-owned metadata.
 * @property-read string $name Merchant-facing location set name.
 * @property-read 'active'|'archived'|string $status Current location set lifecycle status.
 * @property-read string $updated_at Time the location set last changed.
 * @property-read int $version Optimistic-concurrency version for location set writes.
 */
class DeliveryLocationSet extends \Flint\FlintObject
{
    protected const FIELDS = ['configuration', 'created_at', 'current_delivery_location_set_revision_id', 'delivery_location_set_id', 'external_reference_id', 'metadata', 'name', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'configuration' => \Flint\Model\DeliveryLocationSetConfiguration::class,
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}
