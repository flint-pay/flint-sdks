<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search across delivery_rate_callback_id, name, and external_reference_id. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as dcb_01.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   delivery_method_id?: string, // Filter by an active current method that references this resource.
 * }
 * @phpstan-type DeliveryRateCallbackConfigurationInput array{
 *   maximum_request_bytes?: int, // Maximum callback request body size in bytes. Defaults to 262144; accepts 1 through 1048576.
 *   maximum_response_bytes?: int, // Maximum callback response body size in bytes. Defaults to 262144; accepts 1 through 1048576.
 *   preview_enabled?: bool, // Whether delivery previews call this callback. Previews call it only when this setting and `preview_enabled` on the delivery method are both `true`. Defaults to `false`.
 *   redirect_policy?: 'reject', // What Flint does when the callback responds with an HTTP redirect. Defaults to `reject`.
 *   request_timeout_seconds?: int|float, // Maximum time to wait for the callback response, in seconds. Defaults to 2; accepts 0.1 through 10.
 *   url: string, // HTTPS URL that Flint calls to get a delivery rate.
 * }
 * @phpstan-type WebhookSigningMethod 'jwt'|'hmac'
 * @phpstan-type CreateDeliveryRateCallbackRequest array{
 *   configuration: DeliveryRateCallbackConfigurationInput, // The settings that define this resource. Changing them publishes a new revision.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   name: string, // Merchant-facing name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   signing_methods?: list<WebhookSigningMethod>, // Signing methods for callback requests. Defaults to JWT verification with Flint's public JWKS. When hmac is included, the response returns the shared secret and its delivery_rate_callback_signing_key_id once.
 *   status?: 'inactive'|'active', // Whether active delivery methods can price with this callback. Defaults to inactive.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional current resource version. The delete is rejected if the resource changed after this version was read.
 * }
 * @phpstan-type DeliveryRateCallbackConfigurationPatchInput array{
 *   maximum_request_bytes?: int|null, // Maximum callback request body size in bytes. Defaults to 262144; accepts 1 through 1048576. Null restores 262144 bytes.
 *   maximum_response_bytes?: int|null, // Maximum callback response body size in bytes. Defaults to 262144; accepts 1 through 1048576. Null restores 262144 bytes.
 *   preview_enabled?: bool|null, // Whether delivery previews call this callback. Previews call it only when this setting and `preview_enabled` on the delivery method are both `true`. Defaults to `false`. Null restores false.
 *   redirect_policy?: 'reject'|null|null, // What Flint does when the callback responds with an HTTP redirect. Defaults to `reject`. Null restores reject.
 *   request_timeout_seconds?: int|float|null, // Maximum time to wait for the callback response, in seconds. Defaults to 2; accepts 0.1 through 10. Null restores 2 seconds.
 *   url?: string, // HTTPS URL that Flint calls to get a delivery rate. Null is invalid.
 * }
 * @phpstan-type UpdateDeliveryRateCallbackRequest array{
 *   configuration?: DeliveryRateCallbackConfigurationPatchInput, // Patch object: fields you send are applied, fields you omit are unchanged. Null restores a key's default, as each field describes. The result must be a configuration you could create. An empty configuration is invalid. Publishes a new immutable revision, even when the values are unchanged, and requires expected_version.
 *   expected_version?: int, // Current resource version. Required when the request carries a revision field: configuration, signing_methods. A revision field publishes a new immutable revision even when its value is unchanged. Optional for other fields, which advance version and keep the current revision.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   name?: string, // Merchant-facing name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   signing_methods?: list<WebhookSigningMethod>, // Replaces the signing methods. Adding hmac when the callback has no shared secret issues one and returns it once in this response. Removing hmac deletes all shared secrets. Omit to leave unchanged. Requires expected_version.
 *   status?: 'inactive'|'active', // Whether the resource is in use. Send it alone, with `expected_version`; combining it with another field returns `400 INVALID_REQUEST` with the detail `NOT_ALLOWED` on `status`.
 * }
 */
final class DeliveryRateCallbacks extends \Flint\Core\Service
{
    /**
     * List delivery rate callbacks
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\DeliveryRateCallback>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/delivery-rate-callbacks', [], $params, null);
    }

    /**
     * Create delivery rate callback
     *
     * @param CreateDeliveryRateCallbackRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliveryRateCallbackWithSecret
    {
        return $this->api->call('POST /v1/delivery-rate-callbacks', [], $params, $idempotencyKey);
    }

    /**
     * Delete delivery rate callback
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $deliveryRateCallbackId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\DeliveryRateCallback
    {
        return $this->api->call('DELETE /v1/delivery-rate-callbacks/{delivery_rate_callback_id}', [$deliveryRateCallbackId], $params, $idempotencyKey);
    }

    /**
     * Get delivery rate callback
     *
     * @throws \Flint\FlintException
     */
    public function get(string $deliveryRateCallbackId): \Flint\Model\DeliveryRateCallback
    {
        return $this->api->call('GET /v1/delivery-rate-callbacks/{delivery_rate_callback_id}', [$deliveryRateCallbackId], null, null);
    }

    /**
     * Update delivery rate callback
     *
     * @param UpdateDeliveryRateCallbackRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $deliveryRateCallbackId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliveryRateCallbackWithSecret
    {
        return $this->api->call('PATCH /v1/delivery-rate-callbacks/{delivery_rate_callback_id}', [$deliveryRateCallbackId], $params, $idempotencyKey);
    }

    /**
     * Check delivery rate callback connection
     *
     * @throws \Flint\FlintException
     */
    public function checkConnection(string $deliveryRateCallbackId, ?string $idempotencyKey = null): \Flint\Model\DeliveryRateCallbackConnectionCheck
    {
        return $this->api->call('POST /v1/delivery-rate-callbacks/{delivery_rate_callback_id}/check-connection', [$deliveryRateCallbackId], null, $idempotencyKey);
    }

    /**
     * Rotate delivery rate callback secret
     *
     * @throws \Flint\FlintException
     */
    public function rotateSecret(string $deliveryRateCallbackId, ?string $idempotencyKey = null): \Flint\Model\DeliveryRateCallbackWithSecret
    {
        return $this->api->call('POST /v1/delivery-rate-callbacks/{delivery_rate_callback_id}/rotate-secret', [$deliveryRateCallbackId], null, $idempotencyKey);
    }

    /**
     * Test delivery rate callback
     *
     * @throws \Flint\FlintException
     */
    public function createTestDelivery(string $deliveryRateCallbackId, ?string $idempotencyKey = null): \Flint\Model\DeliveryRateCallbackTestDelivery
    {
        return $this->api->call('POST /v1/delivery-rate-callbacks/{delivery_rate_callback_id}/test-deliveries', [$deliveryRateCallbackId], null, $idempotencyKey);
    }
}
