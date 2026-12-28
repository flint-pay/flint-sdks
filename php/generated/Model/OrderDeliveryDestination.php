<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address $address Address the order's items are delivered to.
 * @property-read string|null $delivery_selection_id Delivery selection that controls this destination, when checkout collected it.
 * @property-read string|null $frozen_at Time payment froze this destination.
 * @property-read \Flint\Model\OrderDeliveryDestinationRecipient|null $recipient Who receives the order. Omitted when no recipient was saved.
 * @property-read 'delivery_selection'|'api'|'dashboard'|string $source Where the destination came from.
 */
class OrderDeliveryDestination extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'delivery_selection_id', 'frozen_at', 'recipient', 'source'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
        'recipient' => \Flint\Model\OrderDeliveryDestinationRecipient::class,
    ] + parent::TYPES;
}
