<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DeliveryZoneConfiguration $configuration Current geographic eligibility conditions.
 * @property-read string $created_at Time the zone was created.
 * @property-read string $current_delivery_zone_revision_id Immutable revision used for new quotes.
 * @property-read string $delivery_zone_id Stable delivery zone ID.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read array<string, string>|null $metadata Caller-owned metadata.
 * @property-read string $name Merchant-facing zone name.
 * @property-read 'active'|'archived'|string $status Current zone lifecycle status.
 * @property-read string $updated_at Time the zone last changed.
 * @property-read int $version Optimistic-concurrency version for zone writes.
 */
class DeliveryZone extends \Flint\FlintObject
{
    protected const FIELDS = ['configuration', 'created_at', 'current_delivery_zone_revision_id', 'delivery_zone_id', 'external_reference_id', 'metadata', 'name', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'configuration' => \Flint\Model\DeliveryZoneConfiguration::class,
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}
