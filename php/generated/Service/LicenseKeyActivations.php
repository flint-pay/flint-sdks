<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   license_key_id: string, // The license key whose activations to list.
 *   status?: list<'active'|'released'>, // Filter by one or more activation statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type CreateLicenseKeyActivationRequest array{
 *   fingerprint?: string, // An identifier for this installation. An active installation with the same fingerprint is reused.
 *   key: string, // The full license key. Generated keys match on the last 25 normalized characters. Pool keys match exactly after surrounding whitespace is trimmed.
 *   name: string, // Device name shown to the buyer and merchant. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_ids: list<string>, // The products this app accepts. Every ID must belong to the same merchant and environment. Without an API key, the first product sets the merchant and environment.
 * }
 * @phpstan-type ReleaseLicenseKeyActivationRequest array{
 *   key?: string, // The activation's full license key. Without a merchant credential, send it with product_ids.
 *   product_ids?: list<string>, // The products this app accepts. Without a merchant credential, send this array with key to prove you hold the license.
 * }
 */
final class LicenseKeyActivations extends \Flint\Core\Service
{
    /**
     * List license key activations
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\LicenseKeyActivation>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params): \Flint\Page
    {
        return $this->api->call('GET /v1/license-key-activations', [], $params, null);
    }

    /**
     * Activate a license key
     *
     * @param CreateLicenseKeyActivationRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\LicenseKeyActivation
    {
        return $this->api->call('POST /v1/license-key-activations', [], $params, $idempotencyKey);
    }

    /**
     * Get a license key activation
     *
     * @throws \Flint\FlintException
     */
    public function get(string $licenseKeyActivationId): \Flint\Model\LicenseKeyActivation
    {
        return $this->api->call('GET /v1/license-key-activations/{license_key_activation_id}', [$licenseKeyActivationId], null, null);
    }

    /**
     * Release a license key activation
     *
     * @param ReleaseLicenseKeyActivationRequest $params
     * @throws \Flint\FlintException
     */
    public function release(string $licenseKeyActivationId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\LicenseKeyActivation
    {
        return $this->api->call('POST /v1/license-key-activations/{license_key_activation_id}/release', [$licenseKeyActivationId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
