<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'advance_onboarding'|'create_merchant_account_session'|'wait_for_review'|'settle_flint_balance'|'set_tax_category'|'update_payment_settings'|'replace_default_payout_destination'|'open_dashboard_verification'|'open_provider_dashboard'|'reconnect_payments_account'|'update_business_profile'|'contact_support'|'other'|string $action_type The kind of step to take. Each value says what the step is and who carries it out.
 * @property-read \Flint\Model\ReadinessMerchantAccountSession|null $merchant_account_session Request body for `POST /v1/merchant-account-sessions`, on a `create_merchant_account_session` action. Send it unchanged.
 * @property-read 'integrator'|'merchant'|'flint'|string $owner Who has to act on this step.
 * @property-read list<string>|null $required_fields Paths in the action's target request body, using dotted JSON paths from the request root. For advance_onboarding, profile fields use profile.website_url, profile.support_email, profile.support_phone and profile.support_url. Top-level inputs such as country, requested_capabilities and name stay bare.
 * @property-read string|null $url The API endpoint for this step, when one applies.
 */
class ReadinessAction extends \Flint\FlintObject
{
    protected const FIELDS = ['action_type', 'merchant_account_session', 'owner', 'required_fields', 'url'];
    protected const TYPES = [
        'merchant_account_session' => \Flint\Model\ReadinessMerchantAccountSession::class,
    ] + parent::TYPES;
}
