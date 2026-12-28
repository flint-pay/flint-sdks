<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $amount_off_money Fixed amount the promotion is set to take off, in the order's currency. Depending on the promotion's allocation it can apply to each eligible unit, so a charge can take off more. Present for an amount-off promotion, and absent for a percentage.
 * @property-read int|float|null $percent_off Percentage the promotion takes off each charge. Present for a percent-off promotion, and absent for a fixed amount.
 */
class OrderLineSubscriptionOfferDiscount extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_off_money', 'percent_off'];
    protected const TYPES = [
        'amount_off_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
