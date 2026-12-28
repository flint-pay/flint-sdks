<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $description Description of the unidentified item.
 * @property-read string $name Name of the unidentified item. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * @property-read string|null $sku SKU of the unidentified item.
 */
class ReturnUnverifiedItem extends \Flint\FlintObject
{
    protected const FIELDS = ['description', 'name', 'sku'];
}
