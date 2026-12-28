<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'destination_address'|'buyer_location'|string|null $subject Address facts tested by this condition. destination_address is the shipping destination. buyer_location is the buyer's current pickup or local-delivery location.
 * @property-read list<\Flint\Model\DeliveryPostalCodeValue> $values Postal codes, each with its country. Flint compares codes in uppercase without spaces or hyphens. An exact value matches that code, and a prefix value matches every code that starts with it. A five-digit ZIP code in the US or a US territory also matches the ZIP+4 codes within it, so 07030 matches 07030-5788, which address verification returns for a full address. A ZIP+4 value matches only that ZIP+4.
 */
class DeliveryPostalCodeCondition extends \Flint\FlintObject
{
    protected const FIELDS = ['subject', 'values'];
    protected const TYPES = [
        'values' => [\Flint\Model\DeliveryPostalCodeValue::class],
    ] + parent::TYPES;
}
