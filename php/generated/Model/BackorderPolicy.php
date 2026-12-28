<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $enabled Whether this inventory item allows backorders.
 * @property-read string|null $expected_ship_date Expected shipping date. Null when unknown.
 * @property-read int|null $limit_quantity Maximum units on backorder across the item's levels. Null when there is no cap.
 */
class BackorderPolicy extends \Flint\FlintObject
{
    protected const FIELDS = ['enabled', 'expected_ship_date', 'limit_quantity'];
}
