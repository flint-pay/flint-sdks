<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $default_sandbox_id ID of the merchant's default sandbox for testing API calls. Omitted when the merchant has no default sandbox.
 * @property-read string $fresh_verification_expires_at The last instant this session counts as freshly verified, five minutes after verification. Afterward, it can grant only restricted keys with these scopes: commerce.products.read, commerce.subscription_plans.read, commerce.bundles.read, commerce.catalog.read. Verify your email again to grant more access.
 * @property-read \Flint\Model\Merchant $merchant The merchant the onboarding session acts for, whether newly provisioned or already associated with the user. Its readiness describes the default sandbox identified by default_sandbox_id, matching GET /v1/merchant with this onboarding session.
 * @property-read string $onboarding_session_expires_at Expiry of onboarding_session_token. The token cannot be refreshed; verify the email again to get a new one.
 * @property-read string $onboarding_session_token Bearer token for the verified user's onboarding session. Keep it secret and send it in the Authorization header for subsequent onboarding calls.
 * @property-read \Flint\Model\User $user The user signed in by the verified email address.
 */
class OnboardingVerifyEmailResult extends \Flint\FlintObject
{
    protected const FIELDS = ['default_sandbox_id', 'fresh_verification_expires_at', 'merchant', 'onboarding_session_expires_at', 'onboarding_session_token', 'user'];
    protected const TYPES = [
        'merchant' => \Flint\Model\Merchant::class,
        'user' => \Flint\Model\User::class,
    ] + parent::TYPES;
}
