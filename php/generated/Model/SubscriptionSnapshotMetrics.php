<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $arr_money Current mrr_money multiplied by 12, in currency, including active subscriptions scheduled to cancel. Annualizes the current discounted rate without forecasting future charges or discount expiration. Independent of the requested period. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read \Flint\Model\Money $mrr_money Monthly recurring merchandise revenue from active and past_due billing snapshots, including active subscriptions scheduled to cancel and those on billing hold. Reflects frozen promotions applicable to the next charged cycle, restricted to currency. Excludes tax, shipping, setup fees, and one-time adjustments. Each subscription is normalized and rounded separately after discounts. Independent of the requested period. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read \Flint\Model\SubscriptionStatusCounts $status_counts Current subscription counts by status across currencies; independent of the requested period. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 */
class SubscriptionSnapshotMetrics extends \Flint\FlintObject
{
    protected const FIELDS = ['arr_money', 'mrr_money', 'status_counts'];
    protected const TYPES = [
        'arr_money' => \Flint\Model\Money::class,
        'mrr_money' => \Flint\Model\Money::class,
        'status_counts' => \Flint\Model\SubscriptionStatusCounts::class,
    ] + parent::TYPES;
}
