<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'now'|'next_renewal'|'period_end'|'prorated_now'|string $billing_starts The store's billing timing for this target: now collects a new period with unused-time credit; next_renewal changes the plan now and keeps the current paid period and next billing date; period_end keeps the current plan until the next charged renewal; prorated_now charges the difference for the rest of the current period and keeps the period and anchor.
 * @property-read \Flint\Model\BuyerExpandedSubscriptionPlanSummary $subscription_plan The target plan's current summary.
 * @property-read string $subscription_plan_id The target subscription plan.
 */
class BuyerSubscriptionPlanChangeOption extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_starts', 'subscription_plan', 'subscription_plan_id'];
    protected const TYPES = [
        'subscription_plan' => \Flint\Model\BuyerExpandedSubscriptionPlanSummary::class,
    ] + parent::TYPES;
}
