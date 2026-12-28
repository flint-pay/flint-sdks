<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $discount_money Discount allocated to this item.
 * @property-read string $name Name of the item.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $subscription_id Subscription that owns subscription_line_item_id. Null when subscription_line_item_id is null for new or replacement lines.
 * @property-read string|null $subscription_line_item_id The saved subscription line ID. `null` when the line isn't a saved subscription line yet, as in a plan change or create preview.
 * @property-read \Flint\Model\Money $subtotal_money Item subtotal including modifiers, before discounts, shipping, and tax.
 */
class SubscriptionRenewalEstimateLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['discount_money', 'name', 'quantity', 'subscription_id', 'subscription_line_item_id', 'subtotal_money'];
    protected const TYPES = [
        'discount_money' => \Flint\Model\Money::class,
        'subtotal_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
