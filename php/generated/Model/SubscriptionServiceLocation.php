<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $address The address where the service is performed. Flint copies it when the subscription is created, so later edits to the customer's saved address don't change it.
 * @property-read string|null $customer_address_id ID of the saved customer address the location was copied from. Omitted when the location was sent as an inline address.
 * @property-read string|null $customer_id Customer that owns customer_address_id. Null when customer_address_id is absent or withheld from the buyer projection.
 */
class SubscriptionServiceLocation extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'customer_address_id', 'customer_id'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}
