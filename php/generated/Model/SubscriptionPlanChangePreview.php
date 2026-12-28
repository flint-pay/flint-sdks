<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|string $billing_interval Unit of the billing period the subscription would have after the change. Read with `billing_interval_count`.
 * @property-read int $billing_interval_count Number of `billing_interval` units between charges after the change.
 * @property-read 'now'|'next_renewal'|'period_end'|'prorated_now'|string $billing_starts When the change takes effect and bills, as the request set it. Each value says what happens to the current period and to the charge.
 * @property-read \Flint\Model\Money|null $credit_adjustment_money Unused paid item time credited against the new charge when billing_starts is now or prorated_now. Null when billing_starts is next_renewal or period_end.
 * @property-read int $deliveries_per_period Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of lines that ship are per delivery.
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|null|string|null $delivery_interval Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is made per billing period.
 * @property-read int|null $delivery_interval_count Number of delivery intervals between deliveries. Null when no separate delivery cadence is set.
 * @property-read string|null $effective_at When the plan is expected to take effect. Null when no billing time is scheduled.
 * @property-read 'plan_change'|string $mode The preview kind. Every plan change preview has the same value.
 * @property-read \Flint\Model\Money $recurring_subtotal_money The recurring charge for one billing period's items on the new plan, including modifiers and quantities, before discounts, shipping, and tax.
 * @property-read \Flint\Model\SubscriptionRenewalEstimate $renewal Estimate of the charge the change produces: item subtotal, discounts (including any credit for unused time), shipping, tax, and total.
 * @property-read string $subscription_id ID of the subscription the change was previewed for.
 * @property-read string $subscription_plan_id ID of the plan the subscription would move to.
 */
class SubscriptionPlanChangePreview extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_interval', 'billing_interval_count', 'billing_starts', 'credit_adjustment_money', 'deliveries_per_period', 'delivery_interval', 'delivery_interval_count', 'effective_at', 'mode', 'recurring_subtotal_money', 'renewal', 'subscription_id', 'subscription_plan_id'];
    protected const TYPES = [
        'credit_adjustment_money' => \Flint\Model\Money::class,
        'recurring_subtotal_money' => \Flint\Model\Money::class,
        'renewal' => \Flint\Model\SubscriptionRenewalEstimate::class,
    ] + parent::TYPES;
}
