<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'name'|'email'|'phone'|string $field Recipient field the method asks for.
 * @property-read 'text'|'email'|'e164'|string|null $format Format the value must follow.
 * @property-read bool $required Whether payment needs this field.
 */
class DeliveryRecipientRequirement extends \Flint\FlintObject
{
    protected const FIELDS = ['field', 'format', 'required'];
}
