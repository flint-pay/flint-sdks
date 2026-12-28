<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $active_count Current subscriptions with status active, across currencies, including those scheduled to cancel or on a billing hold. Matches GET /v1/subscriptions?status=active.
 * @property-read int $billing_hold_count Subset of active_count: active subscriptions across currencies with a billing_hold, including those scheduled to cancel. A subscription can be in both this and canceling_count. Not added to the status counts.
 * @property-read int $canceled_count Current subscriptions with this status, across currencies. Selected by current subscription status, independent of the requested half-open period.
 * @property-read int $canceling_count Subset of active_count plus trialing_count: active or trialing subscriptions across currencies that are scheduled to cancel at the end of their current period (cancel_at_period_end). Not added to the status counts.
 * @property-read int $incomplete_count Current subscriptions with this status, across currencies. Selected by current subscription status, independent of the requested half-open period.
 * @property-read int $past_due_count Current subscriptions with this status, across currencies. Selected by current subscription status, independent of the requested half-open period.
 * @property-read int $paused_count Current subscriptions with this status, across currencies. Selected by current subscription status, independent of the requested half-open period.
 * @property-read int $scheduled_count Current subscriptions with this status, across currencies. Selected by current subscription status, independent of the requested half-open period.
 * @property-read int $trialing_count Current subscriptions with status trialing, across currencies, including those scheduled to cancel. Matches GET /v1/subscriptions?status=trialing.
 */
class SubscriptionStatusCounts extends \Flint\FlintObject
{
    protected const FIELDS = ['active_count', 'billing_hold_count', 'canceled_count', 'canceling_count', 'incomplete_count', 'past_due_count', 'paused_count', 'scheduled_count', 'trialing_count'];

    /** @return array{active_count: int, billing_hold_count: int, canceled_count: int, canceling_count: int, incomplete_count: int, past_due_count: int, paused_count: int, scheduled_count: int, trialing_count: int} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
