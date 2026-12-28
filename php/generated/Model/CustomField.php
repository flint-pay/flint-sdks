<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'text'|'dropdown'|'checkbox'|'textarea'|string $custom_field_type What kind of answer the question collects.
 * @property-read string $key Unique custom field key, without leading or trailing whitespace. Each answer records it as `custom_field_answers[].key`.
 * @property-read string $label The question the buyer sees.
 * @property-read int|null $max_length Maximum answer length for text and textarea fields, counted in Unicode code points. Defaults to 255 for text and 1000 for textarea when omitted.
 * @property-read list<string>|null $options Dropdown choices. Dropdown fields require at least one option. Options must not have leading or trailing whitespace.
 * @property-read string|null $placeholder Hint shown inside the answer input.
 * @property-read bool|null $required Whether the buyer must answer before paying. A required checkbox must be checked.
 */
class CustomField extends \Flint\FlintObject
{
    protected const FIELDS = ['custom_field_type', 'key', 'label', 'max_length', 'options', 'placeholder', 'required'];
}
