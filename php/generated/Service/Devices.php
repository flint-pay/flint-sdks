<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   location_id?: string, // Filter by assigned Flint location ID.
 *   hardware_fingerprint?: string, // Exact, case-sensitive match. Archived devices release their fingerprint, so this finds at most the one active device that holds it.
 *   sort_by?: 'name'|'created_at'|'updated_at', // Field to sort by. Defaults to created_at; ties are broken by device_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateDeviceRequest array{
 *   hardware_fingerprint?: string, // Stable hardware identity. Must have no leading or trailing whitespace and is compared exactly, including case and accents. Only one active device in this merchant and environment can hold it.
 *   location_id?: string, // An active Location to assign the device to.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Name for the device, such as Front register. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional device version last read by the caller.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateDeviceRequest array{
 *   expected_version?: int, // The device version you last read. A different current version returns `409 VERSION_CONFLICT`.
 *   location_id?: string|null, // Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. This operation also limits the metadata object you send, before merging: at most 50 keys, counting null deletions, each key 1 to 256 Unicode code points, and at most 32768 UTF-8 bytes of keys plus values.
 *   name?: string, // New name for the device. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 */
final class Devices extends \Flint\Core\Service
{
    /**
     * List devices
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Device>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/devices', [], $params, null);
    }

    /**
     * Create device
     *
     * @param CreateDeviceRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Device
    {
        return $this->api->call('POST /v1/devices', [], $params, $idempotencyKey);
    }

    /**
     * Delete device
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $deviceId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Device
    {
        return $this->api->call('DELETE /v1/devices/{device_id}', [$deviceId], $params, $idempotencyKey);
    }

    /**
     * Get device
     *
     * @throws \Flint\FlintException
     */
    public function get(string $deviceId): \Flint\Model\Device
    {
        return $this->api->call('GET /v1/devices/{device_id}', [$deviceId], null, null);
    }

    /**
     * Update device
     *
     * @param UpdateDeviceRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $deviceId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Device
    {
        return $this->api->call('PATCH /v1/devices/{device_id}', [$deviceId], $params, $idempotencyKey);
    }
}
