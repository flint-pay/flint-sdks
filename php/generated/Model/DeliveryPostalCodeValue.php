<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $country ISO 3166-1 alpha-2 country code.
 * @property-read 'exact'|'prefix'|string|null $type Whether `value` is a whole postal code or the start of one.
 * @property-read string $value The postal code, or the start of postal codes, to match.
 */
class DeliveryPostalCodeValue extends \Flint\FlintObject
{
    protected const FIELDS = ['country', 'type', 'value'];
}
