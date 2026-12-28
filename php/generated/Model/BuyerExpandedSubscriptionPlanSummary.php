<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|string $billing_interval Unit of the plan's default billing period. Read with `billing_interval_count`: monthly with a count of 3 bills every three months. A new subscription starts on the pair the buyer chose from `billing_interval_options`, or on this one when they chose none.
 * @property-read int $billing_interval_count Number of `billing_interval` units between charges on the plan's default pair.
 * @property-read list<\Flint\Model\SubscriptionIntervalOption>|null $billing_interval_options Offered billing interval and count pairs, including the plan's default pair. Prices of lines that ship are per delivery. Each option charges for all deliveries in its period. Use separate plans or promotions for different prices per interval.
 * @property-read string|null $created_at RFC3339 timestamp.
 * @property-read string $currency ISO 4217 currency code.
 * @property-read string|null $description Description of the plan. Omitted when none is set.
 * @property-read list<\Flint\Model\BuyerSubscriptionPlanLineItemBundle|\Flint\Model\BuyerSubscriptionPlanLineItemCustom|\Flint\Model\BuyerSubscriptionPlanLineItemVariant>|null $line_items The lines a subscription on this plan bills each period, in the order you set them. Flint copied each catalog line's details from the catalog when it added the line.
 * @property-read string $name Name of the plan. Buyers see it at checkout and on their subscription.
 * @property-read \Flint\Model\Money|null $setup_fee_money One-time fee charged with the first payment of a new subscription, except one that continues an imported paid period. Omitted when the plan has no setup fee.
 * @property-read 'active'|'inactive'|'archived'|string $status Active plans accept new signups. Inactive plans refuse new signups with ACTION_NOT_ALLOWED while existing subscriptions keep renewing. Archived plans are read-only and their status is set only by DELETE /v1/subscription-plans/{subscription_plan_id}.
 * @property-read string $subscription_plan_id Unique identifier for this subscription plan, prefixed `plan_`.
 * @property-read int|null $trial_period_days Days of free trial before the first recurring charge. Omitted or 0 when the plan has no trial.
 * @property-read string|null $updated_at RFC3339 timestamp.
 */
class BuyerExpandedSubscriptionPlanSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_interval', 'billing_interval_count', 'billing_interval_options', 'created_at', 'currency', 'description', 'line_items', 'name', 'setup_fee_money', 'status', 'subscription_plan_id', 'trial_period_days', 'updated_at'];
    protected const TYPES = [
        'billing_interval_options' => [\Flint\Model\SubscriptionIntervalOption::class],
        'line_items' => [['type' => ['bundle' => \Flint\Model\BuyerSubscriptionPlanLineItemBundle::class, 'custom' => \Flint\Model\BuyerSubscriptionPlanLineItemCustom::class, 'variant' => \Flint\Model\BuyerSubscriptionPlanLineItemVariant::class]]],
        'setup_fee_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
