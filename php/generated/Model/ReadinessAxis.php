<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $blocked_since Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to the reason preserves the start. Flint may treat a brief unblock that it didn't publish as part of the same blocked period. Omitted when the status is not blocked or the start is unknown.
 * @property-read list<\Flint\Model\ReadinessAction> $next_actions Steps that move this area toward `ready`. Empty when there is nothing to do.
 * @property-read 'ready'|'pending'|'blocked'|'not_requested'|'not_available'|string $status Whether this area works now. `status_reason` says why when the status is neither `ready` nor `not_requested`.
 * @property-read 'provisioning'|'onboarding_not_started'|'requirements_due'|'requirements_past_due'|'pending_verification'|'account_rejected'|'disabled_by_platform_policy'|'billing_suspended'|'platform_review'|'processing_not_enabled'|'platform_funding_unavailable'|'tax_category_required'|'service_unavailable'|'payment_option_access_not_provisioned'|'payment_option_activation_pending'|'payment_option_not_in_plan'|'payment_option_not_available'|'payment_option_declined_by_processor'|'capability_not_active'|'payment_account_disconnected'|'managed_externally'|'business_website_required'|'other'|string|null $status_reason Why readiness has its current status. MERCHANT_NOT_READY uses onboarding_required for onboarding_not_started, requirements_due, requirements_past_due and pending_verification, and platform_review when Flint pauses payments, payouts, or both for its own review. `null` when no reason applies.
 * @property-read string|null $upcoming_block_at When the next scheduled block takes effect, as an RFC 3339 UTC timestamp. Omitted when this area is already blocked or no block is expected.
 * @property-read 'provisioning'|'onboarding_not_started'|'requirements_due'|'requirements_past_due'|'pending_verification'|'account_rejected'|'disabled_by_platform_policy'|'billing_suspended'|'platform_review'|'processing_not_enabled'|'platform_funding_unavailable'|'tax_category_required'|'service_unavailable'|'payment_option_access_not_provisioned'|'payment_option_activation_pending'|'payment_option_not_in_plan'|'payment_option_not_available'|'payment_option_declined_by_processor'|'capability_not_active'|'payment_account_disconnected'|'managed_externally'|'business_website_required'|'other'|null|string|null $upcoming_block_reason The readiness reason expected when a scheduled block takes effect. Omitted when this area is already blocked or no block is expected.
 */
class ReadinessAxis extends \Flint\FlintObject
{
    protected const FIELDS = ['blocked_since', 'next_actions', 'status', 'status_reason', 'upcoming_block_at', 'upcoming_block_reason'];
    protected const TYPES = [
        'next_actions' => [\Flint\Model\ReadinessAction::class],
    ] + parent::TYPES;
}
