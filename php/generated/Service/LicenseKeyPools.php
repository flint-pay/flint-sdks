<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateLicenseKeyPoolRequest array{
 *   low_stock_threshold?: int|null, // Available quantity at or below which the pool is low on stock. Null when no threshold is set.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // The name of the pool. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   public_validation_enabled?: bool, // Whether the pool permits validation without a credential. All keys that have not been removed must have at least 16 characters.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Refuse the archive if the pool version has changed.
 *   remove_available_keys?: bool, // Set to true to remove every available key before archiving.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateLicenseKeyPoolRequest array{
 *   expected_version?: int, // Optional expected version of this resource. A stale value returns 409 VERSION_CONFLICT with the current version. Retrieve the resource and rebuild the request before retrying.
 *   low_stock_threshold?: int|null, // Available quantity at or below which the pool is low on stock. Null when no threshold is set.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // The name of the pool. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   public_validation_enabled?: bool, // Whether the pool permits validation without a credential. All keys that have not been removed must have at least 16 characters.
 * }
 * @phpstan-type ListKeysParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'available'|'held'|'issued'|'removed'>, // Filter by one or more pool key statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type CreateLicenseKeyPoolKeysRequest array{
 *   keys: list<string>, // The full keys to upload, in order. Use at least 16 characters per key if public validation is enabled.
 *   seller_authorization_confirmed: true, // Confirms that you are authorized by the rights holder to sell the keys.
 * }
 * @phpstan-type RemoveLicenseKeyPoolKeysRequest mixed
 */
final class LicenseKeyPools extends \Flint\Core\Service
{
    /**
     * List license key pools
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\LicenseKeyPool>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/license-key-pools', [], $params, null);
    }

    /**
     * Create a license key pool
     *
     * @param CreateLicenseKeyPoolRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\LicenseKeyPool
    {
        return $this->api->call('POST /v1/license-key-pools', [], $params, $idempotencyKey);
    }

    /**
     * Archive a license key pool
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $licenseKeyPoolId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\LicenseKeyPool
    {
        return $this->api->call('DELETE /v1/license-key-pools/{license_key_pool_id}', [$licenseKeyPoolId], $params, $idempotencyKey);
    }

    /**
     * Get a license key pool
     *
     * @throws \Flint\FlintException
     */
    public function get(string $licenseKeyPoolId): \Flint\Model\LicenseKeyPool
    {
        return $this->api->call('GET /v1/license-key-pools/{license_key_pool_id}', [$licenseKeyPoolId], null, null);
    }

    /**
     * Update a license key pool
     *
     * @param UpdateLicenseKeyPoolRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $licenseKeyPoolId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\LicenseKeyPool
    {
        return $this->api->call('PATCH /v1/license-key-pools/{license_key_pool_id}', [$licenseKeyPoolId], $params, $idempotencyKey);
    }

    /**
     * List keys in a license key pool
     *
     * @param ListKeysParams $params
     * @return \Flint\Page<\Flint\Model\LicenseKeyPoolKey>
     * @throws \Flint\FlintException
     */
    public function listKeys(string $licenseKeyPoolId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/license-key-pools/{license_key_pool_id}/keys', [$licenseKeyPoolId], $params, null);
    }

    /**
     * Add keys to a license key pool
     *
     * @param CreateLicenseKeyPoolKeysRequest $params
     * @throws \Flint\FlintException
     */
    public function createKeys(string $licenseKeyPoolId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\LicenseKeyPoolAdditions
    {
        return $this->api->call('POST /v1/license-key-pools/{license_key_pool_id}/keys', [$licenseKeyPoolId], $params, $idempotencyKey);
    }

    /**
     * Remove keys from a license key pool
     *
     * @param RemoveLicenseKeyPoolKeysRequest $params
     * @throws \Flint\FlintException
     */
    public function removeKeys(string $licenseKeyPoolId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\LicenseKeyPoolRemovals
    {
        return $this->api->call('POST /v1/license-key-pools/{license_key_pool_id}/keys/remove', [$licenseKeyPoolId], $params, $idempotencyKey);
    }
}
