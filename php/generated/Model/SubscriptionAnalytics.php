<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $currencies Currencies of succeeded subscription payments captured in the period, plus current active and past_due billing snapshots, regardless of the currency filter. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read string $currency ISO 4217 currency for amounts and payment counts. Defaults to the merchant's default currency. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read string $period_end_at Exclusive resolved end instant. Omitted or future request ends resolve to the request time truncated to the second. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read string $period_start_at Inclusive start instant. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read \Flint\Model\SubscriptionSnapshotMetrics $snapshot_metrics Current persisted subscription state at computation time, cached briefly. Independent of the requested period end. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read \Flint\Model\SubscriptionWindowMetrics $window_metrics Subscription creation, cancellation, and payment capture metrics selected within the requested period. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 */
class SubscriptionAnalytics extends \Flint\FlintObject
{
    protected const FIELDS = ['currencies', 'currency', 'period_end_at', 'period_start_at', 'snapshot_metrics', 'window_metrics'];
    protected const TYPES = [
        'snapshot_metrics' => \Flint\Model\SubscriptionSnapshotMetrics::class,
        'window_metrics' => \Flint\Model\SubscriptionWindowMetrics::class,
    ] + parent::TYPES;
}
