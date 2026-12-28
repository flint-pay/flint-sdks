<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'destination_address'|'buyer_location'|string|null $subject Address facts tested by this condition. destination_address is the shipping destination. buyer_location is the buyer's current pickup or local-delivery location.
 * @property-read list<string> $values ISO 3166-1 alpha-2 country codes, such as `US`. The address matches when its country is one of them.
 */
class DeliveryCountryCondition extends \Flint\FlintObject
{
    protected const FIELDS = ['subject', 'values'];
}
