<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search across delivery_zone_id, name, and external_reference_id. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as dzone_01.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   status?: list<'active'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   delivery_method_id?: string, // Filter by an active current method that references this resource.
 * }
 * @phpstan-type DeliveryZoneConfigurationInput array<string, mixed>
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateDeliveryZoneRequest array{
 *   configuration: DeliveryZoneConfigurationInput, // The settings that define this resource. Changing them publishes a new revision.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Merchant-facing name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional current resource version. The delete is rejected if the resource changed after this version was read.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateDeliveryZoneRequest array{
 *   configuration?: DeliveryZoneConfigurationInput, // Replaced as a whole: send every field you want to keep. Send the whole geography; leave configuration out to keep it. Null and an empty object are invalid. Publishes a new immutable revision, even when the values are unchanged, and requires expected_version.
 *   expected_version?: int, // Current resource version. Required when the request carries a revision field: configuration. A revision field publishes a new immutable revision even when its value is unchanged. Optional for other fields, which advance version and keep the current revision.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Merchant-facing name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 */
final class DeliveryZones extends \Flint\Core\Service
{
    /**
     * List delivery zones
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\DeliveryZone>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/delivery-zones', [], $params, null);
    }

    /**
     * Create delivery zone
     *
     * @param CreateDeliveryZoneRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliveryZone
    {
        return $this->api->call('POST /v1/delivery-zones', [], $params, $idempotencyKey);
    }

    /**
     * Delete delivery zone
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $deliveryZoneId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\DeliveryZone
    {
        return $this->api->call('DELETE /v1/delivery-zones/{delivery_zone_id}', [$deliveryZoneId], $params, $idempotencyKey);
    }

    /**
     * Get delivery zone
     *
     * @throws \Flint\FlintException
     */
    public function get(string $deliveryZoneId): \Flint\Model\DeliveryZone
    {
        return $this->api->call('GET /v1/delivery-zones/{delivery_zone_id}', [$deliveryZoneId], null, null);
    }

    /**
     * Update delivery zone
     *
     * @param UpdateDeliveryZoneRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $deliveryZoneId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliveryZone
    {
        return $this->api->call('PATCH /v1/delivery-zones/{delivery_zone_id}', [$deliveryZoneId], $params, $idempotencyKey);
    }
}
