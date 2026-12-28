<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $modifier_group_id Identifier of the text modifier group. For a group a modifier set owns (source: inline), read it through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it.
 * @property-read string $value Text the buyer entered. Flint trims surrounding whitespace, then checks the length in UTF-8 bytes against the group's `text.min_length` and `text.max_length`. Line breaks are allowed only when the group's `text.multiline` is true.
 */
class TextModifierInput extends \Flint\FlintObject
{
    protected const FIELDS = ['modifier_group_id', 'value'];

    /** @return array{modifier_group_id: string, value: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
