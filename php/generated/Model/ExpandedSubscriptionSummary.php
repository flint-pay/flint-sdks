<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $billing_anchor_day Day of the month used for monthly and yearly billing in the subscription's billing timezone. Applies only to Flint-owned schedules; 0 when no anchor day is set.
 * @property-read bool $cancel_at_period_end True when the subscription is scheduled to cancel instead of renewing.
 * @property-read string|null $created_at RFC3339 timestamp.
 * @property-read string|null $current_period_end_at RFC3339 timestamp.
 * @property-read string|null $current_period_start_at RFC3339 timestamp.
 * @property-read string $customer_id The customer this subscription bills.
 * @property-read string|null $next_billing_at When Flint next starts a scheduled renewal charge, as an RFC3339 timestamp. Present only while a trialing or active subscription has a billing date and isn't set to cancel at the end of its period. Absent when no renewal is scheduled: a subscription in its final billing cycle ends at expires_at, a paused subscription resumes at scheduled_resume_at, a past_due one reports the failed billing date in missed_billing_at and retries at next_retry_at, an incomplete one retries at next_retry_at, a scheduled start begins at starts_at, one set to cancel ends at scheduled_cancel_at, and an external schedule awaiting a date reports is_awaiting_billing_schedule.
 * @property-read 'trialing'|'active'|'paused'|'past_due'|'canceled'|'incomplete'|'scheduled'|string $status Where the subscription is in its lifecycle. Each value says what it means.
 * @property-read string $subscription_id Unique identifier for this subscription, prefixed `sub_`.
 * @property-read string $subscription_plan_id ID of the subscription plan the terms come from. An empty string when `terms_type` is `subscription_offer`.
 * @property-read list<'cancel'|'pause'|'resume'|'skip_cycle'|'renew'|'change_plan'|'change_quantity'|string>|null $supported_actions Merchant lifecycle actions accepted by the subscription's current state. Always present with merchant credentials.
 * @property-read 'subscription_plan'|'subscription_offer'|string $terms_type Terms come from the subscription plan in subscription_plan_id, or from subscription offers identified on each offer line by subscription_offer_id.
 * @property-read string|null $updated_at RFC3339 timestamp.
 */
class ExpandedSubscriptionSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_anchor_day', 'cancel_at_period_end', 'created_at', 'current_period_end_at', 'current_period_start_at', 'customer_id', 'next_billing_at', 'status', 'subscription_id', 'subscription_plan_id', 'supported_actions', 'terms_type', 'updated_at'];
}
