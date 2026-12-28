<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $address Resolved delivery address used by future shipments. `null` when the saved destination has no address.
 * @property-read string|null $customer_address_id Display reference to the saved customer address used when this destination was written. Editing that saved address does not change the subscription destination.
 * @property-read string|null $customer_id Customer that owns customer_address_id. Null when customer_address_id is absent for an inline address.
 */
class SubscriptionDeliveryDestination extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'customer_address_id', 'customer_id'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}
