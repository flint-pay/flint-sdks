<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $name Query parameter name, decoded.
 * @property-read string $value Query parameter value, decoded. Flint replaces the value of a sensitive parameter with a placeholder.
 */
class APIRequestLogQueryParam extends \Flint\FlintObject
{
    protected const FIELDS = ['name', 'value'];

    /** @return array{name: string, value: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
