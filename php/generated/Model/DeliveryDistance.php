<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'meter'|'kilometer'|'mile'|string $unit Unit of `value`.
 * @property-read int|float $value Distance, in `unit`.
 */
class DeliveryDistance extends \Flint\FlintObject
{
    protected const FIELDS = ['unit', 'value'];
}
