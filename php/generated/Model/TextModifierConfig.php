<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $max_length Maximum length of the buyer's text in UTF-8 bytes after trimming surrounding whitespace.
 * @property-read int|null $min_length Minimum length of the buyer's text in UTF-8 bytes after trimming surrounding whitespace.
 * @property-read bool $multiline Whether the buyer's text can include line breaks.
 * @property-read bool $required Whether buyers must enter text for this group. A modifier set's required override takes precedence.
 */
class TextModifierConfig extends \Flint\FlintObject
{
    protected const FIELDS = ['max_length', 'min_length', 'multiline', 'required'];
}
