<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'created'|'existing'|'updated'|string $outcome Whether the price was created, returned unchanged, or updated.
 * @property-read \Flint\Model\PriceListPrice $price_list_price Price stored for this variant after the request.
 */
class PriceListPriceAddition extends \Flint\FlintObject
{
    protected const FIELDS = ['outcome', 'price_list_price'];
    protected const TYPES = [
        'price_list_price' => \Flint\Model\PriceListPrice::class,
    ] + parent::TYPES;
}
