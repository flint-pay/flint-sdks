<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $blocked_since Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to the reason preserves the start. Flint may treat a brief unblock that it didn't publish as part of the same blocked period. Omitted when the status is not blocked or the start is unknown.
 * @property-read 'accept_card_payments'|'save_payment_methods'|'accept_affirm_payments'|'accept_ach_debit_payments'|'receive_payouts'|'create_standard_payouts'|'manage_payout_destinations'|'manage_payout_settings'|'accept_apple_pay_payments'|string $capability Flint-owned capability name. Payment capabilities describe transaction acceptance readiness; money movement capabilities describe payout and balance movement readiness.
 * @property-read 'money_movement'|'payments'|string $domain Product domain this capability belongs to: payments for payment acceptance or money_movement for balances and payouts.
 * @property-read list<\Flint\Model\ReadinessAction> $next_actions Actions that can remediate or refresh this capability when Flint can suggest one.
 * @property-read \Flint\Model\ReadinessRequirements $requirements Merchant requirements that affect this capability.
 * @property-read 'ready'|'pending'|'blocked'|'not_requested'|'not_available'|string $status Current readiness status for this capability.
 * @property-read 'provisioning'|'onboarding_not_started'|'requirements_due'|'requirements_past_due'|'pending_verification'|'account_rejected'|'disabled_by_platform_policy'|'billing_suspended'|'platform_review'|'processing_not_enabled'|'platform_funding_unavailable'|'tax_category_required'|'service_unavailable'|'payment_option_access_not_provisioned'|'payment_option_activation_pending'|'payment_option_not_in_plan'|'payment_option_not_available'|'payment_option_declined_by_processor'|'capability_not_active'|'payment_account_disconnected'|'managed_externally'|'business_website_required'|'other'|string|null $status_reason Why readiness has its current status. MERCHANT_NOT_READY uses onboarding_required for onboarding_not_started, requirements_due, requirements_past_due and pending_verification, and platform_review when Flint pauses payments, payouts, or both for its own review. `null` when no reason applies.
 */
class CapabilityReadiness extends \Flint\FlintObject
{
    protected const FIELDS = ['blocked_since', 'capability', 'domain', 'next_actions', 'requirements', 'status', 'status_reason'];
    protected const TYPES = [
        'next_actions' => [\Flint\Model\ReadinessAction::class],
        'requirements' => \Flint\Model\ReadinessRequirements::class,
    ] + parent::TYPES;
}
