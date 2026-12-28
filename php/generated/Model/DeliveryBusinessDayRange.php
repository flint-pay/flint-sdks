<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $maximum Most business days, from `minimum` to 365.
 * @property-read int $minimum Fewest business days, from 0.
 */
class DeliveryBusinessDayRange extends \Flint\FlintObject
{
    protected const FIELDS = ['maximum', 'minimum'];

    /** @return array{maximum: int, minimum: int} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
