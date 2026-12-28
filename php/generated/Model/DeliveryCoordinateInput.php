<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|float $latitude Latitude in degrees, from -90 to 90.
 * @property-read int|float $longitude Longitude in degrees, from -180 to 180.
 */
class DeliveryCoordinateInput extends \Flint\FlintObject
{
    protected const FIELDS = ['latitude', 'longitude'];
}
