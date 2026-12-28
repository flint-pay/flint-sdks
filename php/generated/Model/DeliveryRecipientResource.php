<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $email Email address for contacting the recipient about delivery.
 * @property-read string|null $name Name of the person receiving or collecting the items.
 * @property-read string|null $phone Phone number for contacting the recipient about delivery.
 */
class DeliveryRecipientResource extends \Flint\FlintObject
{
    protected const FIELDS = ['email', 'name', 'phone'];
}
