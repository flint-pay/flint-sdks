<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $value The value the fact must have. `true` matches when the fact holds, `false` when it does not.
 */
class DeliveryCustomerBooleanCondition extends \Flint\FlintObject
{
    protected const FIELDS = ['value'];

    /** @return array{value: bool} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
