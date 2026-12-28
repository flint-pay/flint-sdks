<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, \Flint\Model\Money>|null $base_fee_currency_options Base delivery fee by ISO currency code. Each key must equal the Money object's currency.
 * @property-read \Flint\Model\DeliveryDistanceUnitPrice|null $distance Charge per unit of distance between the origin and the destination.
 * @property-read array<string, \Flint\Model\Money>|null $maximum_fee_currency_options Maximum delivery fee by ISO currency code. Each key must equal the Money object's currency.
 * @property-read array<string, \Flint\Model\Money>|null $minimum_fee_currency_options Minimum delivery fee by ISO currency code. Each key must equal the Money object's currency.
 * @property-read array<string, \Flint\Model\Money>|null $per_item_handling_fee_currency_options Handling fee per item by ISO currency code. Each key must equal the Money object's currency.
 * @property-read \Flint\Model\DeliveryWeightUnitPrice|null $weight Charge per unit of weight of the items.
 */
class DeliveryCalculatedPricingStrategy extends \Flint\FlintObject
{
    protected const FIELDS = ['base_fee_currency_options', 'distance', 'maximum_fee_currency_options', 'minimum_fee_currency_options', 'per_item_handling_fee_currency_options', 'weight'];
    protected const TYPES = [
        'base_fee_currency_options' => ['*' => \Flint\Model\Money::class],
        'distance' => \Flint\Model\DeliveryDistanceUnitPrice::class,
        'maximum_fee_currency_options' => ['*' => \Flint\Model\Money::class],
        'minimum_fee_currency_options' => ['*' => \Flint\Model\Money::class],
        'per_item_handling_fee_currency_options' => ['*' => \Flint\Model\Money::class],
        'weight' => \Flint\Model\DeliveryWeightUnitPrice::class,
    ] + parent::TYPES;
}
