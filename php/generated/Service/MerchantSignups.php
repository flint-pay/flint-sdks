<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   partner_app_id?: string, // Return signups of this partner app.
 *   external_reference_id?: string, // Return signups with this external_reference_id.
 *   owner_email?: string, // Return signups for this owner email, compared in lower case.
 *   status?: list<'pending'|'completed'|'expired'|'canceled'>, // Return signups with any of these statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type MerchantSignupOwnerInput array{
 *   email: string, // The owner's email address, lowercased, at most 254 characters. Flint emails the code here, and it becomes the new merchant's account email and the owner's Flint login. Use the business owner's own address for their signup. To test before Flint approves your app, use an active team member's verified Flint sign-in email. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   first_name: string, // The owner's first name, 1 to 100 characters, without links or email addresses: the code email shows it.
 *   last_name: string, // The owner's last name, 1 to 100 characters, without links or email addresses: the code email shows it.
 * }
 * @phpstan-type CreateMerchantSignupRequest array{
 *   business_name?: string, // The new merchant's display name until onboarding sets its legal name. Use 1 to 100 characters without line breaks, tabs, invisible control characters, links, or email addresses. Choose a name distinct from Flint Pay and its teams, including look-alike spellings. Without it, Flint names the merchant from the owner's email.
 *   code_challenge: string, // The PKCE S256 challenge: base64url SHA-256 of a verifier you keep. The authorization codes verify returns are bound to it.
 *   code_challenge_method: 'S256', // Must be `S256`.
 *   external_reference_id?: string, // Your identifier for this business, such as your account ID. List signups by it.
 *   modes: list<'test'|'live'>, // The modes to install the app in. `live` needs the app's live `create_merchants` capability. Until it is active, a signup may install only in `test`, and only for an owner on your merchant's team (plus-addresses included).
 *   owner: MerchantSignupOwnerInput, // The owner Flint emails the code to.
 *   partner_app_id: string, // Your partner app to install on the new merchant. It must be active and have a `merchant_action_url`.
 *   requested_permission_ids?: list<string>, // Optional manifest permissions to request besides the required ones. Defaults to the app's `default_requested_permissions`. Send `[]` to request only the required permissions.
 *   sandbox_initial_onboarding?: 'complete'|'not_started', // The onboarding state of the new merchant's default sandbox, which the test grant points at. Send `not_started` to rehearse verification in test mode.
 *   timezone?: string, // IANA business time zone for the new merchant, such as America/Chicago. Used for reports and business dates. Omit to leave it unset until a live location or a merchant update sets it.
 * }
 * @phpstan-type MerchantSignupVersionRequest array{
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 * }
 * @phpstan-type MerchantSignupTermsAcceptanceInput array{
 *   ip_address: string, // The owner's browser IP address, IPv4 or IPv6. Request logs redact it.
 *   merchant_terms_version: string, // Must equal the signup's `merchant_terms.version`.
 *   user_agent: string, // The owner's browser user agent, 1 to 1,024 characters. Request logs redact it.
 * }
 * @phpstan-type VerifyMerchantSignupRequest array{
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   terms_acceptance: MerchantSignupTermsAcceptanceInput, // The owner's acceptance of Flint's merchant terms.
 *   verification_code: string, // The 8-character code Flint emailed the owner, such as `K7QM-4TXD`, with or without the hyphen, in either case. Request logs redact it.
 * }
 */
final class MerchantSignups extends \Flint\Core\Service
{
    /**
     * List merchant signups
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\MerchantSignup>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/merchant-signups', [], $params, null);
    }

    /**
     * Create a merchant signup
     *
     * @param CreateMerchantSignupRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\MerchantSignup
    {
        return $this->api->call('POST /v1/merchant-signups', [], $params, $idempotencyKey);
    }

    /**
     * Get a merchant signup
     *
     * @throws \Flint\FlintException
     */
    public function get(string $merchantSignupId): \Flint\Model\MerchantSignup
    {
        return $this->api->call('GET /v1/merchant-signups/{merchant_signup_id}', [$merchantSignupId], null, null);
    }

    /**
     * Cancel a merchant signup
     *
     * @param MerchantSignupVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $merchantSignupId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\MerchantSignup
    {
        return $this->api->call('POST /v1/merchant-signups/{merchant_signup_id}/cancel', [$merchantSignupId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Send a new merchant signup code
     *
     * @param MerchantSignupVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function resendCode(string $merchantSignupId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\MerchantSignup
    {
        return $this->api->call('POST /v1/merchant-signups/{merchant_signup_id}/resend-code', [$merchantSignupId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Mint new authorization codes for a merchant signup
     *
     * @param MerchantSignupVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function rotateAuthorizationCodes(string $merchantSignupId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\MerchantSignupWithAuthorizationCodes
    {
        return $this->api->call('POST /v1/merchant-signups/{merchant_signup_id}/rotate-authorization-codes', [$merchantSignupId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Verify a merchant signup
     *
     * @param VerifyMerchantSignupRequest $params
     * @throws \Flint\FlintException
     */
    public function verify(string $merchantSignupId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\MerchantSignupWithAuthorizationCodes
    {
        return $this->api->call('POST /v1/merchant-signups/{merchant_signup_id}/verify', [$merchantSignupId], $params, $idempotencyKey);
    }
}
