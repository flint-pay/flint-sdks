<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $available_quantity Whole-number quantity; fractional quantities are not supported. Capped at the eligible return quantity. Omitted when stock is not tracked.
 * @property-read string $name Name of the alternative variant.
 * @property-read \Flint\Model\Money $unit_price_money Current unit price from the catalog.
 * @property-read string $variant_id Catalog variant ID to send as requested_variant_id.
 */
class ReturnExchangeVariant extends \Flint\FlintObject
{
    protected const FIELDS = ['available_quantity', 'name', 'unit_price_money', 'variant_id'];
    protected const TYPES = [
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
