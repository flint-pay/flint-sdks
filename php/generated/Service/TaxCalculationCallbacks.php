<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search tax_calculation_callback_id, name, and external_reference_id.
 *   external_reference_id?: string, // Match the external reference ID.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type TaxCalculationCallbackConfigurationInput array{
 *   maximum_request_bytes?: int, // Largest request body Flint sends to your endpoint, in bytes, from 1 to 1048576. Defaults to 262144.
 *   maximum_response_bytes?: int, // Largest response body Flint accepts from your endpoint, in bytes, from 1 to 1048576. Defaults to 262144.
 *   redirect_policy?: 'reject', // How Flint treats a redirect from your endpoint. Flint never follows redirects, so `reject` is the only value.
 *   request_timeout_seconds?: int|float, // How long Flint waits for each request to your endpoint, in seconds, from 0.1 to 10. Defaults to 3.
 *   url: string, // HTTPS endpoint that receives signed callback requests.
 * }
 * @phpstan-type WebhookSigningMethod 'jwt'|'hmac'
 * @phpstan-type CreateTaxCalculationCallbackRequest array{
 *   configuration: TaxCalculationCallbackConfigurationInput, // The endpoint URL and request limits. Only `url` is required.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   name: string, // Your label for the callback, from 1 to 255 characters. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   signing_methods?: list<WebhookSigningMethod>, // How Flint signs requests to your endpoint: `jwt` for a bearer JWT you verify with Flint's public keys, `hmac` for a shared secret, or both. Defaults to `jwt`.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Current callback version.
 * }
 * @phpstan-type TaxCalculationCallbackConfigurationPatchInput array{
 *   maximum_request_bytes?: int|null, // Largest request body Flint sends to your endpoint, in bytes, from 1 to 1048576. Defaults to 262144. Null restores 262144 bytes.
 *   maximum_response_bytes?: int|null, // Largest response body Flint accepts from your endpoint, in bytes, from 1 to 1048576. Defaults to 262144. Null restores 262144 bytes.
 *   redirect_policy?: 'reject'|null|null, // How Flint treats a redirect from your endpoint. Flint never follows redirects, so `reject` is the only value.
 *   request_timeout_seconds?: int|float|null, // How long Flint waits for each request to your endpoint, in seconds, from 0.1 to 10. Defaults to 3. Null restores 3 seconds.
 *   url?: string, // HTTPS endpoint that receives signed callback requests. Null is invalid.
 * }
 * @phpstan-type UpdateTaxCalculationCallbackRequest array{
 *   configuration?: TaxCalculationCallbackConfigurationPatchInput, // Changes to the callback's configuration. Requires expected_version.
 *   expected_version?: int, // The `version` you last read. A stale value is refused with a version conflict. Required with `configuration` and `signing_methods`.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   name?: string, // New label for the callback. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   signing_methods?: list<WebhookSigningMethod>, // How Flint signs requests to your endpoint: `jwt` for a bearer JWT you verify with Flint's public keys, `hmac` for a shared secret, or both. Replaces the whole set. Requires expected_version. Removing hmac deletes the current and previous secrets.
 *   status?: 'active'|'inactive', // Activates or deactivates the callback. Send it alone, with at most `expected_version`. - `active`: Makes the callback selectable in `tax.calculation_callback_id`. - `inactive`: Stops the callback from being selected. Refused while your settings select it.
 * }
 */
final class TaxCalculationCallbacks extends \Flint\Core\Service
{
    /**
     * List tax calculation callbacks
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\TaxCalculationCallback>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/tax-calculation-callbacks', [], $params, null);
    }

    /**
     * Create a tax calculation callback
     *
     * @param CreateTaxCalculationCallbackRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\TaxCalculationCallback
    {
        return $this->api->call('POST /v1/tax-calculation-callbacks', [], $params, $idempotencyKey);
    }

    /**
     * Archive a tax calculation callback
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $taxCalculationCallbackId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\TaxCalculationCallback
    {
        return $this->api->call('DELETE /v1/tax-calculation-callbacks/{tax_calculation_callback_id}', [$taxCalculationCallbackId], $params, $idempotencyKey);
    }

    /**
     * Get a tax calculation callback
     *
     * @throws \Flint\FlintException
     */
    public function get(string $taxCalculationCallbackId): \Flint\Model\TaxCalculationCallback
    {
        return $this->api->call('GET /v1/tax-calculation-callbacks/{tax_calculation_callback_id}', [$taxCalculationCallbackId], null, null);
    }

    /**
     * Update a tax calculation callback
     *
     * @param UpdateTaxCalculationCallbackRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $taxCalculationCallbackId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\TaxCalculationCallback
    {
        return $this->api->call('PATCH /v1/tax-calculation-callbacks/{tax_calculation_callback_id}', [$taxCalculationCallbackId], $params, $idempotencyKey);
    }

    /**
     * Check the callback connection
     *
     * @throws \Flint\FlintException
     */
    public function checkConnection(string $taxCalculationCallbackId, ?string $idempotencyKey = null): \Flint\Model\TaxCalculationCallbackConnectionCheck
    {
        return $this->api->call('POST /v1/tax-calculation-callbacks/{tax_calculation_callback_id}/check-connection', [$taxCalculationCallbackId], null, $idempotencyKey);
    }

    /**
     * Rotate the callback signing secret
     *
     * @throws \Flint\FlintException
     */
    public function rotateSecret(string $taxCalculationCallbackId, ?string $idempotencyKey = null): \Flint\Model\TaxCalculationCallbackSigningKey
    {
        return $this->api->call('POST /v1/tax-calculation-callbacks/{tax_calculation_callback_id}/rotate-secret', [$taxCalculationCallbackId], null, $idempotencyKey);
    }

    /**
     * Send a tax callback test delivery
     *
     * @throws \Flint\FlintException
     */
    public function createTestDelivery(string $taxCalculationCallbackId, ?string $idempotencyKey = null): \Flint\Model\TaxCalculationCallbackTestDelivery
    {
        return $this->api->call('POST /v1/tax-calculation-callbacks/{tax_calculation_callback_id}/test-deliveries', [$taxCalculationCallbackId], null, $idempotencyKey);
    }
}
