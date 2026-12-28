<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|float $latitude Latitude between -90 and 90. Responses always include this field, including 0.
 * @property-read int|float $longitude Longitude between -180 and 180. Responses always include this field, including 0.
 */
class LocationCoordinate extends \Flint\FlintObject
{
    protected const FIELDS = ['latitude', 'longitude'];
}
