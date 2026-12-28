<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|float $height Distance along this dimension, in the specified unit.
 * @property-read int|float $length Distance along this dimension, in the specified unit.
 * @property-read 'millimeter'|'centimeter'|'inch'|string $unit Length unit for length, width, and height. Use millimeter, centimeter, or inch.
 * @property-read int|float $width Distance along this dimension, in the specified unit.
 */
class Dimensions extends \Flint\FlintObject
{
    protected const FIELDS = ['height', 'length', 'unit', 'width'];
}
