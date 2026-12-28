<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|string $billing_interval The frozen target billing interval.
 * @property-read int $billing_interval_count Number of target billing_interval units between charges.
 * @property-read string|null $effective_at Expected boundary from the current billing schedule. Null when the subscription is paused without a scheduled resume or is waiting for an external billing date.
 * @property-read list<\Flint\Model\BuyerSubscriptionLineItem> $line_items Frozen target lines, including buyer quantity permissions and bounds.
 * @property-read \Flint\Model\Money $recurring_subtotal_money Frozen item subtotal per target billing period, before discounts, shipping, and tax.
 * @property-read 'buyer'|'merchant'|string $requested_by Who scheduled the plan change.
 * @property-read string $scheduled_at When the plan change was scheduled.
 * @property-read \Flint\Model\BuyerExpandedSubscriptionPlanSummary $subscription_plan The scheduled target plan summary, including archived plans.
 * @property-read string $subscription_plan_id The scheduled target subscription plan.
 */
class BuyerSubscriptionScheduledPlanChange extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_interval', 'billing_interval_count', 'effective_at', 'line_items', 'recurring_subtotal_money', 'requested_by', 'scheduled_at', 'subscription_plan', 'subscription_plan_id'];
    protected const TYPES = [
        'line_items' => [\Flint\Model\BuyerSubscriptionLineItem::class],
        'recurring_subtotal_money' => \Flint\Model\Money::class,
        'subscription_plan' => \Flint\Model\BuyerExpandedSubscriptionPlanSummary::class,
    ] + parent::TYPES;
}
