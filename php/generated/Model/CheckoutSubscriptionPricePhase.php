<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $billing_period_count Number of paid billing periods at this price. Null when the price continues until cancellation.
 * @property-read \Flint\Model\Money $recurring_total_money Recurring merchandise charge per billing period after discounts, before tax and shipping.
 * @property-read string|null $starts_at Fixed start of this phase, when known. Null when the buyer has not paid and the billing start depends on when they pay.
 */
class CheckoutSubscriptionPricePhase extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_period_count', 'recurring_total_money', 'starts_at'];
    protected const TYPES = [
        'recurring_total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
