<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $location_ids IDs of the Locations in the set, from 1 to 1,000. An allocated origin group accepts at most 25.
 */
class DeliveryLocationSetConfiguration extends \Flint\FlintObject
{
    protected const FIELDS = ['location_ids'];
}
