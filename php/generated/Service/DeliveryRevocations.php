<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   target_type?: list<'location_geography'|'delivery_rate_callback_signing_key'|'delivery_rate_callback_revision'|'delivery_method_revision'>, // Filter by revocation target type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   reason?: list<'unsafe_configuration'|'location_unavailable'|'credential_compromise'|'legal_requirement'|'other'>, // Filter by revocation reason. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 * }
 * @phpstan-type CreateDeliveryRevocationTargetLocationGeography array{
 *   location_geography_version: int, // Exact recorded geography version of location_id to fence. Future and unrecorded versions are not accepted.
 *   location_id: string, // ID of the Location that recorded the targeted geography version.
 *   target_type: 'location_geography', // Fences one geography version recorded by the named Location.
 * }
 * @phpstan-type CreateDeliveryRevocationTargetDeliveryRateCallbackSigningKey array{
 *   delivery_rate_callback_id: string, // ID of the delivery rate callback that owns the targeted revision or signing key.
 *   delivery_rate_callback_signing_key_id: string, // ID of the HMAC signing key to fence. It must be the named callback's current or previous key; secret material is never returned.
 *   target_type: 'delivery_rate_callback_signing_key', // Fences one current or previous HMAC signing key of the named delivery rate callback.
 * }
 * @phpstan-type CreateDeliveryRevocationTargetDeliveryRateCallbackRevision array{
 *   delivery_rate_callback_id: string, // ID of the delivery rate callback that owns the targeted revision or signing key.
 *   delivery_rate_callback_revision_id: string, // ID of the immutable revision to fence. It must belong to delivery_rate_callback_id.
 *   target_type: 'delivery_rate_callback_revision', // Fences one immutable revision of the named delivery rate callback.
 * }
 * @phpstan-type CreateDeliveryRevocationTargetDeliveryMethodRevision array{
 *   delivery_method_id: string, // ID of the delivery method that owns the targeted revision.
 *   delivery_method_revision_id: string, // ID of the immutable revision to fence. It must belong to delivery_method_id.
 *   target_type: 'delivery_method_revision', // Fences one immutable revision of the named delivery method.
 * }
 * @phpstan-type CreateDeliveryRevocationTarget CreateDeliveryRevocationTargetLocationGeography|CreateDeliveryRevocationTargetDeliveryRateCallbackSigningKey|CreateDeliveryRevocationTargetDeliveryRateCallbackRevision|CreateDeliveryRevocationTargetDeliveryMethodRevision
 * @phpstan-type CreateDeliveryRevocationRequest array{
 *   merchant_note?: string, // Optional incident context retained with this revocation.
 *   reason: 'unsafe_configuration'|'location_unavailable'|'credential_compromise'|'legal_requirement'|'other', // Why this dependency must no longer be used.
 *   target: CreateDeliveryRevocationTarget, // The parent and exact child identity to fence. Each target_type accepts only its own IDs.
 * }
 */
final class DeliveryRevocations extends \Flint\Core\Service
{
    /**
     * List delivery revocations
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\DeliveryRevocation>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/delivery-revocations', [], $params, null);
    }

    /**
     * Create delivery revocation
     *
     * @param CreateDeliveryRevocationRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliveryRevocation
    {
        return $this->api->call('POST /v1/delivery-revocations', [], $params, $idempotencyKey);
    }

    /**
     * Get delivery revocation
     *
     * @throws \Flint\FlintException
     */
    public function get(string $deliveryRevocationId): \Flint\Model\DeliveryRevocation
    {
        return $this->api->call('GET /v1/delivery-revocations/{delivery_revocation_id}', [$deliveryRevocationId], null, null);
    }
}
