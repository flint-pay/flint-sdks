<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Discount amount before limits apply, such as 20% of $100 resolving to $20.
 * @property-read \Flint\Model\Money $applied_money Amount the discount took off. It is less than `amount_money` when a limit applies, such as a discount that would take the order below zero.
 * @property-read string|null $customer_facing_name Name the buyer sees for the discount.
 * @property-read 'order'|'line_item'|'service_charge'|string|null $discount_class Which part of the order the discount reduces.
 * @property-read string|null $loyalty_account_id The loyalty account charged for the reward. Null when another discount source was used.
 * @property-read int|null $loyalty_points The reward's points cost when it was applied. Null when another discount source was used.
 * @property-read string|null $loyalty_reward_id The applied reward. Null when another discount source was used.
 * @property-read list<string> $order_charge_ids IDs of the charges this discount reduces.
 * @property-read string $order_discount_id Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount.
 * @property-read string $order_id ID of the order the discount applies to.
 * @property-read list<string> $order_line_item_ids IDs of the order line items this discount applies to.
 * @property-read string|null $promotion_code Promotion code used to create this discount. Present only when source is promotion and a code was used.
 * @property-read string|null $promotion_id Promotion that created this discount. Present only when source is promotion.
 * @property-read 'manual'|'promotion'|'plan_change_credit'|'proration'|'prepaid_delivery'|'loyalty_reward'|string|null $source Where the discount came from.
 * @property-read 'pending'|'redeemed'|'canceled'|string $status Redemption state of the discount.
 */
class OrderDiscount extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'applied_money', 'customer_facing_name', 'discount_class', 'loyalty_account_id', 'loyalty_points', 'loyalty_reward_id', 'order_charge_ids', 'order_discount_id', 'order_id', 'order_line_item_ids', 'promotion_code', 'promotion_id', 'source', 'status'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'applied_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
