<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'gram'|'kilogram'|'ounce'|'pound'|string $unit Weight unit. Use gram, kilogram, ounce, or pound.
 * @property-read int|float $value Weight measured in the specified unit.
 */
class Weight extends \Flint\FlintObject
{
    protected const FIELDS = ['unit', 'value'];
}
