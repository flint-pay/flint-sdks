<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $country ISO 3166-1 alpha-2 country code.
 * @property-read string $postal_code One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid.
 */
class OrderTaxLocationPostalAddressInput extends \Flint\FlintObject
{
    protected const FIELDS = ['country', 'postal_code'];
}
