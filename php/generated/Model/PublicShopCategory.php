<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $category_id Category ID.
 * @property-read string $handle Category handle.
 * @property-read string $name Category name.
 */
class PublicShopCategory extends \Flint\FlintObject
{
    protected const FIELDS = ['category_id', 'handle', 'name'];

    /** @return array{category_id: string, handle: string, name: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
