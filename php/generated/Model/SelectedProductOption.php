<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $option_id Identifier of the selected product option.
 * @property-read string $option_name Name of the selected product option.
 * @property-read string $option_value_id Identifier of the selected option value.
 * @property-read string $value Selected value of the product option.
 */
class SelectedProductOption extends \Flint\FlintObject
{
    protected const FIELDS = ['option_id', 'option_name', 'option_value_id', 'value'];

    /** @return array{option_id: string, option_name: string, option_value_id: string, value: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
