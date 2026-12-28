<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\BuyerPricePreviewLine> $line_items The priced lines in request order.
 */
class BuyerPricePreview extends \Flint\FlintObject
{
    protected const FIELDS = ['line_items'];
    protected const TYPES = [
        'line_items' => [\Flint\Model\BuyerPricePreviewLine::class],
    ] + parent::TYPES;
}
