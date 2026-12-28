<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $created_at When this resource was created, as an RFC3339 timestamp.
 * @property-read array<string, string>|null $metadata Caller-owned metadata stored on this resource.
 * @property-read string $name Option name, such as Size or Color.
 * @property-read string $option_id Stable identifier of the product option.
 * @property-read int $position Display order among the product's options, starting at zero.
 * @property-read string $product_id Identifier of the product this option belongs to.
 * @property-read 'active'|'inactive'|'archived'|string $status Option lifecycle status. Every active variant must select an active value for each active option.
 * @property-read string|null $updated_at When this resource last changed, as an RFC3339 timestamp.
 * @property-read list<\Flint\Model\ProductOptionValue>|null $values Values offered for this option, such as Small, Medium, and Large for Size.
 */
class ProductOption extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'metadata', 'name', 'option_id', 'position', 'product_id', 'status', 'updated_at', 'values'];
    protected const TYPES = [
        'metadata' => ['*' => null],
        'values' => [\Flint\Model\ProductOptionValue::class],
    ] + parent::TYPES;
}
