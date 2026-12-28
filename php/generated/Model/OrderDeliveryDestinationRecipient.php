<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $name Name of the person receiving the order.
 * @property-read string|null $phone Phone number for contacting the recipient about the delivery.
 */
class OrderDeliveryDestinationRecipient extends \Flint\FlintObject
{
    protected const FIELDS = ['name', 'phone'];
}
