<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $modifier_group_id Group the text modifier belongs to.
 * @property-read string|null $value The supplied text. Null when customer erasure has removed it.
 */
class QuoteTextModifier extends \Flint\FlintObject
{
    protected const FIELDS = ['modifier_group_id', 'value'];
}
