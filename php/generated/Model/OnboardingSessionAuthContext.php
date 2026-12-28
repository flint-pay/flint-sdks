<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'onboarding_session'|string $auth_type Credential type that selects this object's fields.
 * @property-read bool $can_manage_api_keys Whether the onboarding user's role permits managing API keys.
 * @property-read string $expires_at Time the credential expires; absent for keys without an expiry.
 * @property-read string $fresh_verification_expires_at Time fresh identity verification expires; it may be in the past.
 * @property-read string|null $merchant_id Merchant the credential acts for. Null when an onboarding session has no merchant yet.
 * @property-read 'test' $mode
 * @property-read string|null $sandbox_id Public sandbox ID in test mode. Null when an onboarding session has no sandbox yet. Omitted when mode is live.
 * @property-read string $user_id User the session acts for.
 */
class OnboardingSessionAuthContext extends \Flint\FlintObject
{
    protected const FIELDS = ['auth_type', 'can_manage_api_keys', 'expires_at', 'fresh_verification_expires_at', 'merchant_id', 'mode', 'sandbox_id', 'user_id'];
}
