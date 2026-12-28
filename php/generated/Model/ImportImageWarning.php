<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $code The reason Flint omitted the image.
 * @property-read string $message An explanation for the person importing the product.
 * @property-read string $param The original image field in the product entry, including its zero-based gallery index.
 * @property-read string|null $source_host The source hostname, when known.
 */
class ImportImageWarning extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'message', 'param', 'source_host'];
}
