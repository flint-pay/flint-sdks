<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $canceled_subscriptions_count Subscriptions selected by canceled_at in the period, across currencies. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read \Flint\Model\Money $collected_money Captured amounts for succeeded subscription payments in the period, including the initial checkout payment, recurring charges, and setup fees, restricted to currency. Each payment is counted once by capture time. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read int $new_subscriptions_count Subscriptions selected by subscription created_at in the period whose current status is trialing, active, paused, or past_due. Excludes incomplete and canceled subscriptions; past counts can change with current status. Spans currencies. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 */
class SubscriptionWindowMetrics extends \Flint\FlintObject
{
    protected const FIELDS = ['canceled_subscriptions_count', 'collected_money', 'new_subscriptions_count'];
    protected const TYPES = [
        'collected_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
