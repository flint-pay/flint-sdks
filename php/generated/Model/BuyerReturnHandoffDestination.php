<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $address Postal address the buyer sends the merchandise to.
 * @property-read 'buyer_address'|'location'|'external_location'|string $destination_type What kind of place the destination is.
 * @property-read string|null $name Name of the destination.
 */
class BuyerReturnHandoffDestination extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'destination_type', 'name'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}
