<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, \Flint\Model\Money> $currency_options Price by ISO 4217 currency code. Each key must equal the currency of its Money value.
 * @property-read string $delivery_rate_id ID of this rate. Flint assigns it.
 * @property-read int $priority Rates are checked from the highest priority to the lowest. The first matching rate sets the price. Priorities must be unique and at least 0.
 * @property-read \Flint\Model\DeliveryEligibilityExpression|null $when Eligibility expression that decides whether this rate applies. The rate matches when the expression matches. `null` when a stored rate has no condition. Flint requires a condition on every rate, so expect an expression.
 */
class DeliveryPricingRate extends \Flint\FlintObject
{
    protected const FIELDS = ['currency_options', 'delivery_rate_id', 'priority', 'when'];
    protected const TYPES = [
        'currency_options' => ['*' => \Flint\Model\Money::class],
        'when' => \Flint\Model\DeliveryEligibilityExpression::class,
    ] + parent::TYPES;
}
