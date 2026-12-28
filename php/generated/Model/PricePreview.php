<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $customer_id The requested customer ID. Null when the request omits it.
 * @property-read list<\Flint\Model\PricePreviewLine> $line_items The priced lines in request order.
 */
class PricePreview extends \Flint\FlintObject
{
    protected const FIELDS = ['customer_id', 'line_items'];
    protected const TYPES = [
        'line_items' => [\Flint\Model\PricePreviewLine::class],
    ] + parent::TYPES;
}
