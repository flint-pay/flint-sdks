<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $max_length Most characters the buyer can enter.
 * @property-read int|null $min_length Fewest characters the buyer can enter.
 * @property-read bool|null $multiline Whether the buyer can enter more than one line.
 * @property-read bool|null $required Whether the buyer must enter text.
 */
class PublicResolvedTextModifier extends \Flint\FlintObject
{
    protected const FIELDS = ['max_length', 'min_length', 'multiline', 'required'];
}
