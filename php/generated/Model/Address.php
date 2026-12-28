<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $city City or locality of the address.
 * @property-read string $country ISO 3166-1 alpha-2 country code.
 * @property-read string|null $line1 Street address, including the building number.
 * @property-read string|null $line2 Apartment, suite, floor, or other address details.
 * @property-read string|null $postal_code Postal or ZIP code of the address.
 * @property-read string|null $state State, province, or region of the address.
 */
class Address extends \Flint\FlintObject
{
    protected const FIELDS = ['city', 'country', 'line1', 'line2', 'postal_code', 'state'];
}
