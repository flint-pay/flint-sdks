<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search across delivery_location_set_id, name, and external_reference_id. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as dls_01.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   status?: list<'active'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   delivery_method_id?: string, // Filter by an active current method that references this resource.
 * }
 * @phpstan-type DeliveryLocationSetConfiguration array{
 *   location_ids: list<string>, // IDs of the Locations in the set, from 1 to 1,000. An allocated origin group accepts at most 25.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateDeliveryLocationSetRequest array{
 *   configuration: DeliveryLocationSetConfiguration, // The settings that define this resource. Changing them publishes a new revision.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Merchant-facing name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional current resource version. The delete is rejected if the resource changed after this version was read.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateDeliveryLocationSetRequest array{
 *   configuration?: DeliveryLocationSetConfiguration, // Replaced as a whole: send every field you want to keep. location_ids replaces the set's Locations; leave configuration out to keep them. Null, an empty object, an empty list, and duplicate IDs are invalid. Publishes a new immutable revision, even when the values are unchanged, and requires expected_version.
 *   expected_version?: int, // Current resource version. Required when the request carries a revision field: configuration. A revision field publishes a new immutable revision even when its value is unchanged. Optional for other fields, which advance version and keep the current revision.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Merchant-facing name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 */
final class DeliveryLocationSets extends \Flint\Core\Service
{
    /**
     * List delivery location sets
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\DeliveryLocationSet>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/delivery-location-sets', [], $params, null);
    }

    /**
     * Create delivery location set
     *
     * @param CreateDeliveryLocationSetRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliveryLocationSet
    {
        return $this->api->call('POST /v1/delivery-location-sets', [], $params, $idempotencyKey);
    }

    /**
     * Delete delivery location set
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $deliveryLocationSetId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\DeliveryLocationSet
    {
        return $this->api->call('DELETE /v1/delivery-location-sets/{delivery_location_set_id}', [$deliveryLocationSetId], $params, $idempotencyKey);
    }

    /**
     * Get delivery location set
     *
     * @throws \Flint\FlintException
     */
    public function get(string $deliveryLocationSetId): \Flint\Model\DeliveryLocationSet
    {
        return $this->api->call('GET /v1/delivery-location-sets/{delivery_location_set_id}', [$deliveryLocationSetId], null, null);
    }

    /**
     * Update delivery location set
     *
     * @param UpdateDeliveryLocationSetRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $deliveryLocationSetId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliveryLocationSet
    {
        return $this->api->call('PATCH /v1/delivery-location-sets/{delivery_location_set_id}', [$deliveryLocationSetId], $params, $idempotencyKey);
    }
}
