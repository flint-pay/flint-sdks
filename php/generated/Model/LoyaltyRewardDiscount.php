<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\LoyaltyRewardAmountOffMethod|\Flint\Model\LoyaltyRewardBuyXGetYMethod|\Flint\Model\LoyaltyRewardPercentOffMethod $application_method How the discount is calculated.
 * @property-read 'order'|'line_item'|'service_charge'|string $discount_class Whether the deal discounts the order, line items, or service charges.
 * @property-read \Flint\FlintObject|null $eligibility_rules Conditions for applying the deal. Null when there are no additional conditions.
 */
class LoyaltyRewardDiscount extends \Flint\FlintObject
{
    protected const FIELDS = ['application_method', 'discount_class', 'eligibility_rules'];
    protected const TYPES = [
        'application_method' => ['type' => ['amount_off' => \Flint\Model\LoyaltyRewardAmountOffMethod::class, 'buy_x_get_y' => \Flint\Model\LoyaltyRewardBuyXGetYMethod::class, 'percent_off' => \Flint\Model\LoyaltyRewardPercentOffMethod::class]],
    ] + parent::TYPES;
}
