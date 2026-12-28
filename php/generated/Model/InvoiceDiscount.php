<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Discount amount before limits apply, such as 20% of $100 resolving to $20.
 * @property-read \Flint\Model\Money $applied_money Amount the discount took off. It is less than `amount_money` when a limit applies, such as a discount that would take the order below zero.
 * @property-read string|null $customer_facing_name Name the buyer sees for the discount.
 * @property-read 'order'|'line_item'|string|null $discount_class Which part of the order the discount reduces.
 * @property-read string|null $promotion_code Promotion code used to create this discount. Present only when `source` is `promotion` and a code was used.
 * @property-read string|null $promotion_id ID of the promotion that supplied this discount. Absent for a manual discount.
 * @property-read 'manual'|'promotion'|'plan_change_credit'|'proration'|'prepaid_delivery'|string $source Where the discount came from.
 */
class InvoiceDiscount extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'applied_money', 'customer_facing_name', 'discount_class', 'promotion_code', 'promotion_id', 'source'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'applied_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
