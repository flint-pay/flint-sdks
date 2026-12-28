<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   order_id?: string, // Exact order ID, including the starting order of a subscription key.
 *   customer_id?: string, // Exact customer ID of the owning order or subscription.
 *   subscription_id?: string, // Exact subscription ID.
 *   product_id?: string, // Exact product ID.
 *   variant_id?: string, // Exact variant ID.
 *   license_key_pool_id?: string, // Exact license key pool ID.
 *   email?: string, // Exact buyer or customer email. Ignores case and surrounding whitespace in stored addresses, with accents preserved. Send one bare email address.
 *   status?: list<'pending'|'active'|'disabled'|'expired'>, // Filter by effective license key status. An active key past its expiry matches expired. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   expand?: list<'customer'|'order'>, // Include related objects in the response. Supported expansions: customer, order. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request. Checkout session credentials cannot use expand on this route.
 * }
 * @phpstan-type LookupLicenseKeyRequest array{
 *   key: string, // The full bearer key. Generated keys ignore case, spaces and hyphens and use the last 25 characters after normalization. Pool keys match exactly after surrounding whitespace is trimmed.
 * }
 * @phpstan-type ValidateLicenseKeyRequest array{
 *   key: string, // The full license key. Generated keys match on the last 25 normalized characters. Pool keys match exactly after surrounding whitespace is trimmed.
 *   license_key_activation_id?: string, // An activation to check on this key, when the app has one.
 *   product_ids: list<string>, // The products this app accepts. Every ID must belong to the same merchant and environment. Without an API key, the first product sets the merchant and environment.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'customer'|'order'>, // Include related objects in the response. Supported expansions: customer, order. Include the order or customer summary. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateLicenseKeyRequest array{
 *   activation_limit?: int|null, // Maximum active installations. Send null to clear the limit.
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   expires_at?: string|\DateTimeInterface|null, // Expiry for an assigned order key. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Merchant-defined key-value patch. Send null to clear all merchant metadata.
 * }
 * @phpstan-type DisableLicenseKeyRequest array{
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   reason?: 'suspected_abuse'|'customer_request'|'other', // Why the merchant disabled the key. Defaults to other.
 * }
 * @phpstan-type LicenseKeyVersionRequest array{
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 * }
 * @phpstan-type ResendLicenseKeyRequest array{
 * }
 * @phpstan-type RevealLicenseKeyRequest array{
 * }
 */
final class LicenseKeys extends \Flint\Core\Service
{
    /**
     * List license keys
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\CheckoutLicenseKey>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/license-keys', [], $params, null);
    }

    /**
     * Look up a license key
     *
     * @param LookupLicenseKeyRequest $params
     * @throws \Flint\FlintException
     */
    public function lookup(#[\SensitiveParameter] array $params): \Flint\Model\LicenseKey
    {
        return $this->api->call('POST /v1/license-keys/lookup', [], $params, null);
    }

    /**
     * Validate a license key
     *
     * @param ValidateLicenseKeyRequest $params
     * @throws \Flint\FlintException
     */
    public function validate(#[\SensitiveParameter] array $params): \Flint\Model\LicenseKeyValidation
    {
        return $this->api->call('POST /v1/license-keys/validate', [], $params, null);
    }

    /**
     * Get a license key
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $licenseKeyId, #[\SensitiveParameter] array $params = []): \Flint\Model\LicenseKey
    {
        return $this->api->call('GET /v1/license-keys/{license_key_id}', [$licenseKeyId], $params, null);
    }

    /**
     * Update a license key
     *
     * @param UpdateLicenseKeyRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $licenseKeyId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\LicenseKey
    {
        return $this->api->call('PATCH /v1/license-keys/{license_key_id}', [$licenseKeyId], $params, $idempotencyKey);
    }

    /**
     * Disable a license key
     *
     * @param DisableLicenseKeyRequest $params
     * @throws \Flint\FlintException
     */
    public function disable(string $licenseKeyId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\LicenseKey
    {
        return $this->api->call('POST /v1/license-keys/{license_key_id}/disable', [$licenseKeyId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Reinstate a license key
     *
     * @param LicenseKeyVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function reinstate(string $licenseKeyId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\LicenseKey
    {
        return $this->api->call('POST /v1/license-keys/{license_key_id}/reinstate', [$licenseKeyId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Resend a license key
     *
     * @param ResendLicenseKeyRequest $params
     * @throws \Flint\FlintException
     */
    public function resend(string $licenseKeyId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\LicenseKey
    {
        return $this->api->call('POST /v1/license-keys/{license_key_id}/resend', [$licenseKeyId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Reveal a license key
     *
     * @param RevealLicenseKeyRequest $params
     * @throws \Flint\FlintException
     */
    public function reveal(string $licenseKeyId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\LicenseKeyWithKey
    {
        return $this->api->call('POST /v1/license-keys/{license_key_id}/reveal', [$licenseKeyId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Rotate a license key
     *
     * @param LicenseKeyVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function rotateKey(string $licenseKeyId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\LicenseKeyWithKey
    {
        return $this->api->call('POST /v1/license-keys/{license_key_id}/rotate-key', [$licenseKeyId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
