<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $email The merchant's contact email address. `null` when no email address is on file for the merchant.
 * @property-read string|null $support_email Support email address recorded for onboarding. Omitted when none is recorded.
 * @property-read string|null $support_phone Support phone number recorded for onboarding. Omitted when none is recorded.
 * @property-read string|null $support_url Support page recorded for onboarding. Omitted when none is recorded.
 * @property-read string|null $website_url The business's website recorded for onboarding. Omitted when none is recorded.
 */
class OnboardingProfile extends \Flint\FlintObject
{
    protected const FIELDS = ['email', 'support_email', 'support_phone', 'support_url', 'website_url'];
}
