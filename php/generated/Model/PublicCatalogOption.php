<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $name Product option name, such as Size or Color.
 * @property-read string $option_id ID of the product option.
 * @property-read list<\Flint\Model\PublicCatalogOptionValue> $values Values used by at least one available variant, in product option value position order.
 */
class PublicCatalogOption extends \Flint\FlintObject
{
    protected const FIELDS = ['name', 'option_id', 'values'];
    protected const TYPES = [
        'values' => [\Flint\Model\PublicCatalogOptionValue::class],
    ] + parent::TYPES;
}
