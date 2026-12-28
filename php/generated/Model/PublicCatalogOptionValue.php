<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $option_value_id ID of the product option value.
 * @property-read string $value Product option value shown to the buyer, such as M or Blue.
 */
class PublicCatalogOptionValue extends \Flint\FlintObject
{
    protected const FIELDS = ['option_value_id', 'value'];

    /** @return array{option_value_id: string, value: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
