<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\PriceListPriceAddition> $additions One result for each requested variant price, in request order.
 * @property-read \Flint\Model\PriceList $price_list The price list after the batch, including its new count and aggregate version.
 */
class CreatePriceListPricesResult extends \Flint\FlintObject
{
    protected const FIELDS = ['additions', 'price_list'];
    protected const TYPES = [
        'additions' => [\Flint\Model\PriceListPriceAddition::class],
        'price_list' => \Flint\Model\PriceList::class,
    ] + parent::TYPES;
}
