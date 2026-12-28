<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, \Flint\Model\Money> $currency_options Price by ISO 4217 currency code. Each key must equal the currency of its Money value.
 * @property-read int $from Inclusive lower bound. The first band starts at 0; every later band starts at the previous band's `to`.
 * @property-read int|null $to Exclusive upper bound. Required for every band except the final band, where it must be omitted.
 */
class DeliveryPricingTierBand extends \Flint\FlintObject
{
    protected const FIELDS = ['currency_options', 'from', 'to'];
    protected const TYPES = [
        'currency_options' => ['*' => \Flint\Model\Money::class],
    ] + parent::TYPES;
}
