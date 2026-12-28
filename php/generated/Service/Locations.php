<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   inventory_allocation_enabled?: bool, // Filter by whether the Location accepts inventory allocation. false includes Locations without an inventory allocation configuration.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   query?: string, // Search Location ID, external reference ID, or name.
 * }
 * @phpstan-type AddressInput array{
 *   city: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country: string, // A real ISO 3166-1 alpha-2 country code. Lowercase codes and surrounding whitespace are rejected.
 *   line1: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none.
 *   postal_code?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 *   state?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 * }
 * @phpstan-type LocationCoordinateRequestInput array{
 *   latitude: int|float, // Latitude between -90 and 90. Responses always include this field, including 0.
 *   longitude: int|float, // Longitude between -180 and 180. Responses always include this field, including 0.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateLocationRequest array{
 *   address: AddressInput, // Postal address of the Location.
 *   coordinate?: LocationCoordinateRequestInput, // Latitude and longitude of the Location. Send it with `coordinate_source`.
 *   coordinate_source?: 'merchant_supplied'|'geocoded'|null|null, // Where `coordinate` came from: `merchant_supplied` if you chose or measured it, `geocoded` if you got it by geocoding the address. Send it with `coordinate`: it is required when `coordinate` is present and rejected when `coordinate` is absent. `null` counts as omitted, so it is accepted only when `coordinate` is also omitted.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   inventory_allocation_enabled?: bool, // Whether this Location accepts inventory allocation. Sending this field requires commerce.inventory.allocation.write in addition to the route scope.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Merchant-facing Location name, from 1 to 255 characters. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   status?: 'active'|'inactive', // Status the Location starts in. Defaults to `active`.
 *   timezone?: string, // IANA time zone for the Location's local schedules, such as `America/New_York`. Defaults to the merchant's timezone, a zone inferred from the Location address, then UTC. An explicit time zone on a live Location also sets an unset business time zone.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Current resource version used as a concurrency fence.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateLocationRequest array{
 *   address?: AddressInput, // Complete replacement postal address, validated as on create. Requires coordinate in the same request, including null to clear it.
 *   coordinate?: LocationCoordinateRequestInput|null, // Complete replacement coordinate. Send null to clear both coordinate and coordinate_source. A non-null value requires coordinate_source in the same request.
 *   coordinate_source?: 'merchant_supplied'|'geocoded'|null|null, // Source of the coordinate sent in the same request. A non-null coordinate requires merchant_supplied or geocoded. Send null only with coordinate: null to clear both fields.
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   inventory_allocation_enabled?: bool, // Whether this Location accepts inventory allocation. Sending this field requires commerce.inventory.allocation.write in addition to the route scope.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Merchant-facing Location name, from 1 to 255 characters. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   status?: 'active'|'inactive', // New status for the Location. Omit it to leave the status unchanged.
 *   timezone?: string, // IANA timezone for local schedules, validated as on create. Can be updated without address.
 * }
 */
final class Locations extends \Flint\Core\Service
{
    /**
     * List locations
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Location>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/locations', [], $params, null);
    }

    /**
     * Create location
     *
     * @param CreateLocationRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Location
    {
        return $this->api->call('POST /v1/locations', [], $params, $idempotencyKey);
    }

    /**
     * Retire location
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $locationId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Location
    {
        return $this->api->call('DELETE /v1/locations/{location_id}', [$locationId], $params, $idempotencyKey);
    }

    /**
     * Get location
     *
     * @throws \Flint\FlintException
     */
    public function get(string $locationId): \Flint\Model\Location
    {
        return $this->api->call('GET /v1/locations/{location_id}', [$locationId], null, null);
    }

    /**
     * Update location
     *
     * @param UpdateLocationRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $locationId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Location
    {
        return $this->api->call('PATCH /v1/locations/{location_id}', [$locationId], $params, $idempotencyKey);
    }
}
