<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $created_at When this resource was created, as an RFC3339 timestamp.
 * @property-read array<string, string>|null $metadata Caller-owned metadata stored on this resource.
 * @property-read string $option_value_id Stable identifier of the option value.
 * @property-read int $position Display order among the option's values, starting at zero.
 * @property-read 'active'|'inactive'|'archived'|string|null $status Option value lifecycle status. Only active values can be newly selected by active variants.
 * @property-read string|null $updated_at When this resource last changed, as an RFC3339 timestamp.
 * @property-read string $value Option value shown to buyers, such as Medium.
 */
class ProductOptionValue extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'metadata', 'option_value_id', 'position', 'status', 'updated_at', 'value'];
    protected const TYPES = [
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}
