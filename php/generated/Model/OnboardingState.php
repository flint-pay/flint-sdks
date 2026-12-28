<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'US'|string|null $country Business country Flint uses in the selected environment. Before account setup, this is the selected country or the country Flint would use if advance omits it. Omitted when Flint cannot determine a country. Once account setup selects a country, it cannot change. Uses ISO 3166-1 alpha-2 country codes.
 * @property-read string|null $default_sandbox_id ID of the merchant's default sandbox. Omitted when the merchant has no default sandbox.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read \Flint\Model\ReadinessAction|null $next_step The step to take next. Omitted when no step is pending, such as while Flint prepares the sandbox.
 * @property-read \Flint\Model\OnboardingProfile $profile Contact and website details recorded for onboarding.
 * @property-read list<'accept_card_payments'|'receive_payouts'|'accept_ach_debit_payments'|string>|null $requested_capabilities Canonical Flint capability intent persisted on the selected stable provider-account target. The initial merchant-account configuration always includes accept_card_payments and receive_payouts and may also include accept_ach_debit_payments.
 * @property-read 'complete'|'waiting_for_review'|'needs_external_action'|'needs_input'|string $status Onboarding workflow status for activation and remediation, not a durable account-readiness boolean.
 */
class OnboardingState extends \Flint\FlintObject
{
    protected const FIELDS = ['country', 'default_sandbox_id', 'merchant_id', 'next_step', 'profile', 'requested_capabilities', 'status'];
    protected const TYPES = [
        'next_step' => \Flint\Model\ReadinessAction::class,
        'profile' => \Flint\Model\OnboardingProfile::class,
    ] + parent::TYPES;
}
