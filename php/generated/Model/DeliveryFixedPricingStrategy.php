<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, \Flint\Model\Money> $currency_options Price by ISO 4217 currency code. Each key must equal the currency of its Money value.
 */
class DeliveryFixedPricingStrategy extends \Flint\FlintObject
{
    protected const FIELDS = ['currency_options'];
    protected const TYPES = [
        'currency_options' => ['*' => \Flint\Model\Money::class],
    ] + parent::TYPES;
}
