<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $address Postal address where the recipient receives the items.
 * @property-read string|null $email Recipient's contact email address.
 * @property-read string|null $instructions Instructions for handling the recipient's order. For a pickup that checkout creates, this is the note the buyer left for the store, such as the car to look for.
 * @property-read string|null $name Recipient's name for delivery or pickup.
 * @property-read string|null $phone Recipient's contact phone number.
 */
class FulfillmentRecipient extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'email', 'instructions', 'name', 'phone'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}
