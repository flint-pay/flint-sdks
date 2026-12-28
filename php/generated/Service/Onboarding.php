<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type CreateOnboardingAccessLinkRequest array{
 *   return_url: string, // An absolute https URL without credentials, up to 2,048 characters. Query strings and fragments are allowed. For a partner app install token, its origin must be the origin of the app's merchant_action_url or of one of its redirect URIs.
 * }
 * @phpstan-type OnboardingProfileInput array{
 *   email?: string|null, // Send null to clear it.
 *   support_email?: string|null, // Optional, but recommended. Buyers see this address on receipts and in their account, and their replies to email from Flint go to it. Use your own support address. withflintpay.com and its subdomains are reserved for Flint. Send null to clear it.
 *   support_phone?: string|null, // Send null to clear it.
 *   support_url?: string|null, // Send null to clear it.
 *   website_url?: string|null, // Send null to clear it.
 * }
 * @phpstan-type OnboardingAdvanceRequest array{
 *   country?: 'US', // ISO 3166-1 alpha-2 country code.
 *   profile?: OnboardingProfileInput, // Contact and website details to record for onboarding. Send only the fields to change. Profile changes return `409 ACTION_NOT_ALLOWED` with reason `managed_externally` while the account is being set up. Once the account is active, support contact and website details can change; changing the email address still returns this error.
 *   requested_capabilities?: list<'accept_card_payments'|'receive_payouts'|'accept_ach_debit_payments'>, // Exact initial Flint capability set. Include accept_card_payments and receive_payouts together. Optionally include accept_ach_debit_payments, or omit the field to use the card and payout default set.
 * }
 * @phpstan-type OnboardingStartRequest array{
 *   business_name?: string, // Business name buyers see. Applied only when verification creates a merchant; existing merchants keep their profile. Use a single line without links, phone numbers, email addresses, an @ sign, or angle brackets. Surrounding whitespace is trimmed. Choose a name distinct from Flint Pay and its teams, including look-alike spellings.
 *   email: string, // Email address to verify. Use a full domain name, such as example.com. The address can be up to 254 bytes, with up to 64 bytes before the @. Surrounding spaces are trimmed.
 *   first_name: string, // First name, up to 100 characters before trimming, without links, angle brackets, or control characters. Surrounding spaces are trimmed.
 *   last_name: string, // Last name, up to 100 characters before trimming, without links, angle brackets, or control characters. Surrounding spaces are trimmed.
 *   support_email?: string, // Support email shown to buyers. Applied only to a newly created merchant. Use your own support address. withflintpay.com and its subdomains are reserved for Flint.
 *   support_phone?: string, // Support phone shown to buyers, in E.164 format. Applied only to a newly created merchant.
 *   support_url?: string, // Support URL shown to buyers. Applied only to a newly created merchant.
 *   timezone?: string, // IANA business time zone for a newly created merchant, such as America/Chicago. Used for reports and business dates. Omit to leave it unset. Existing merchants keep their time zone.
 *   website_url?: string, // Public business website URL. Applied only to a newly created merchant.
 * }
 * @phpstan-type OnboardingVerifyEmailRequest array{
 *   merchant_id?: string, // ID of the merchant this resource belongs to.
 *   verification_code: string, // The code Flint emailed to the address you sent to `POST /v1/onboarding/start`.
 *   verification_token: string, // The `verification_token` that `POST /v1/onboarding/start` returned.
 * }
 */
final class Onboarding extends \Flint\Core\Service
{
    /**
     * Create an onboarding access link
     *
     * @param CreateOnboardingAccessLinkRequest $params
     * @throws \Flint\FlintException
     */
    public function createAccessLink(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\AccessLink
    {
        return $this->api->call('POST /v1/onboarding/access-links', [], $params, $idempotencyKey);
    }

    /**
     * Advance onboarding flow
     *
     * @param OnboardingAdvanceRequest $params
     * @throws \Flint\FlintException
     */
    public function advance(#[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\OnboardingState
    {
        return $this->api->call('POST /v1/onboarding/advance', [], func_num_args() > 0 ? $params : null, $idempotencyKey);
    }

    /**
     * Start onboarding flow
     *
     * @param OnboardingStartRequest $params
     * @throws \Flint\FlintException
     */
    public function start(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\OnboardingStartResult
    {
        return $this->api->call('POST /v1/onboarding/start', [], $params, $idempotencyKey);
    }

    /**
     * Get onboarding state
     *
     * @throws \Flint\FlintException
     */
    public function getState(): \Flint\Model\OnboardingState
    {
        return $this->api->call('GET /v1/onboarding/state', [], null, null);
    }

    /**
     * Verify onboarding email
     *
     * @param OnboardingVerifyEmailRequest $params
     * @throws \Flint\FlintException
     */
    public function verifyEmail(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\OnboardingVerifyEmailResult
    {
        return $this->api->call('POST /v1/onboarding/verify-email', [], $params, $idempotencyKey);
    }
}
