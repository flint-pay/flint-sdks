<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $minimum_quantity Minimum quantity of the applied break. Null when the base price applies.
 * @property-read string|null $price_list_id Price list providing the selected schedule. Null when the variant's default schedule applies.
 * @property-read 'variant'|'price_list'|string $source Source of the selected schedule. New source values may be added.
 */
class CatalogPricing extends \Flint\FlintObject
{
    protected const FIELDS = ['minimum_quantity', 'price_list_id', 'source'];
}
