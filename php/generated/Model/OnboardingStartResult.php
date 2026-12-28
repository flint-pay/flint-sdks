<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $expires_at Time the email verification expires. Start onboarding again to request a new code after this time.
 * @property-read string $verification_token Token identifying the email verification. Send it with the emailed code to POST /v1/onboarding/verify-email.
 */
class OnboardingStartResult extends \Flint\FlintObject
{
    protected const FIELDS = ['expires_at', 'verification_token'];

    /** @return array{expires_at: string, verification_token: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}
