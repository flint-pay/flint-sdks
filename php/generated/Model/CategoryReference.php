<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $category_id Stable identifier of the category.
 * @property-read string $handle Immutable handle of the referenced category. Read the category resource for its current name.
 */
class CategoryReference extends \Flint\FlintObject
{
    protected const FIELDS = ['category_id', 'handle'];

    /** @return array{category_id: string, handle: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
