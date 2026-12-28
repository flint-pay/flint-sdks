<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $billing_at Expected billing time. `null` when no renewal charge is scheduled, such as when the subscription is set to cancel at the end of its period, is in its final `end_after` cycle, is paused with no resume time, or is on an external billing schedule with no next billing date.
 * @property-read string $currency ISO 4217 currency code.
 * @property-read int $deliveries_per_period Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of lines that ship are per delivery.
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|null|string|null $delivery_interval Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is made per billing period.
 * @property-read int|null $delivery_interval_count Number of delivery intervals between deliveries. Null when no separate delivery cadence is set.
 * @property-read \Flint\Model\Money $discount_money Estimated discount total.
 * @property-read list<\Flint\Model\SubscriptionRenewalEstimateDiscount> $discounts Promotions and credits applied to this estimated renewal; [] when none apply.
 * @property-read list<\Flint\Model\SubscriptionRenewalEstimateLineItem> $line_items Items and quantities included in this estimated renewal.
 * @property-read \Flint\Model\Money|null $shipping_money Estimated shipping. `null` when the estimate prices no delivery: the subscription has none, such as a digital subscription, or the preview is of a change billed `prorated_now`.
 * @property-read int $subscription_cycle The billing cycle this estimate would charge, continuing imported completed_cycles.
 * @property-read \Flint\Model\Money $subtotal_money Estimated item subtotal before discounts, shipping, and tax.
 * @property-read \Flint\Model\Money|null $tax_money Estimated tax. `null` when tax is enabled for the subscription but can't be calculated yet.
 * @property-read \Flint\Model\Money $total_money Estimated renewal total, excluding unresolved tax when tax_money is null.
 */
class SubscriptionRenewalEstimate extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_at', 'currency', 'deliveries_per_period', 'delivery_interval', 'delivery_interval_count', 'discount_money', 'discounts', 'line_items', 'shipping_money', 'subscription_cycle', 'subtotal_money', 'tax_money', 'total_money'];
    protected const TYPES = [
        'discount_money' => \Flint\Model\Money::class,
        'discounts' => [\Flint\Model\SubscriptionRenewalEstimateDiscount::class],
        'line_items' => [\Flint\Model\SubscriptionRenewalEstimateLineItem::class],
        'shipping_money' => \Flint\Model\Money::class,
        'subtotal_money' => \Flint\Model\Money::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
