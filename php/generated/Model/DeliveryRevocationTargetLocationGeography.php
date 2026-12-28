<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $location_geography_version Exact recorded geography version of location_id to fence. Future and unrecorded versions are not accepted.
 * @property-read string $location_id ID of the Location that recorded the targeted geography version.
 * @property-read 'location_geography' $target_type Fences one geography version recorded by the named Location.
 */
class DeliveryRevocationTargetLocationGeography extends \Flint\FlintObject
{
    protected const FIELDS = ['location_geography_version', 'location_id', 'target_type'];
}
