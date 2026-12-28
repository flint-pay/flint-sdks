<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $allow_quantity_adjustment Whether the buyer may adjust this line quantity.
 * @property-read int $max_quantity Maximum buyer quantity, defaulting to 9999. Whole-number quantity; fractional quantities are not supported.
 * @property-read int $min_quantity Minimum buyer quantity, defaulting to 1. Whole-number quantity; fractional quantities are not supported.
 * @property-read string $name The captured line name.
 * @property-read int $quantity The line quantity is the seat count. Nothing multiplies it. Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $subscription_plan_line_item_id The plan line whose terms were captured. Absent when an older snapshot did not record its plan line ID.
 * @property-read \Flint\Model\Money $unit_price_money The captured unit price.
 */
class PaymentLinkSubscriptionPreviewLineItemsItem extends \Flint\FlintObject
{
    protected const FIELDS = ['allow_quantity_adjustment', 'max_quantity', 'min_quantity', 'name', 'quantity', 'subscription_plan_line_item_id', 'unit_price_money'];
    protected const TYPES = [
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
