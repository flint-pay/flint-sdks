<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   query?: string, // Search allocation policy ID, external reference ID, or name.
 * }
 * @phpstan-type InventoryAllocationPolicyLocation array{
 *   group_priority: int, // Priority of the group this Location belongs to. Routing prefers the lowest number.
 *   location_id: string, // ID of a Location in this priority group.
 * }
 * @phpstan-type InventoryAllocationPolicyConfigurationInput array{
 *   location_groups: list<InventoryAllocationPolicyLocation>, // Locations ranked into priority groups. Routing prefers the lowest group priority, then the lowest location ID.
 *   maximum_locations_per_assignment?: int, // Upper bound on how many Locations one assignment may use. Defaults to 1 for single_location and 10 for split_when_required. single_location requires 1 when sent.
 *   splitting_behavior: 'single_location'|'split_when_required', // single_location fails rather than splitting demand across Locations; split_when_required allows a split when no single Location can serve the whole request.
 *   within_group_order?: 'location_id_ascending', // Tie-break inside a priority group. Ascending location ID keeps assignments reproducible.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateInventoryAllocationPolicyRequest array{
 *   configuration: InventoryAllocationPolicyConfigurationInput, // Routing rules: ranked groups of Locations, whether demand can be split, and the most Locations one assignment may use.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Merchant-facing policy name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   status?: 'active'|'inactive', // Status the allocation policy starts in. Defaults to `active`.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Current resource version used as a concurrency fence.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateInventoryAllocationPolicyRequest array{
 *   configuration?: InventoryAllocationPolicyConfigurationInput, // Requires expected_version.
 *   expected_version?: int, // Required when any of these fields is present: configuration.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Merchant-facing policy name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   status?: 'active'|'inactive', // New status for the allocation policy. Omit it to leave the status unchanged.
 * }
 * @phpstan-type ListRevisionsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 * }
 */
final class InventoryAllocationPolicies extends \Flint\Core\Service
{
    /**
     * List inventory allocation policies
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\InventoryAllocationPolicy>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/inventory-allocation-policies', [], $params, null);
    }

    /**
     * Create inventory allocation policy
     *
     * @param CreateInventoryAllocationPolicyRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryAllocationPolicy
    {
        return $this->api->call('POST /v1/inventory-allocation-policies', [], $params, $idempotencyKey);
    }

    /**
     * Retire inventory allocation policy
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $inventoryAllocationPolicyId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\InventoryAllocationPolicy
    {
        return $this->api->call('DELETE /v1/inventory-allocation-policies/{inventory_allocation_policy_id}', [$inventoryAllocationPolicyId], $params, $idempotencyKey);
    }

    /**
     * Get inventory allocation policy
     *
     * @throws \Flint\FlintException
     */
    public function get(string $inventoryAllocationPolicyId): \Flint\Model\InventoryAllocationPolicy
    {
        return $this->api->call('GET /v1/inventory-allocation-policies/{inventory_allocation_policy_id}', [$inventoryAllocationPolicyId], null, null);
    }

    /**
     * Update inventory allocation policy
     *
     * @param UpdateInventoryAllocationPolicyRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $inventoryAllocationPolicyId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryAllocationPolicy
    {
        return $this->api->call('PATCH /v1/inventory-allocation-policies/{inventory_allocation_policy_id}', [$inventoryAllocationPolicyId], $params, $idempotencyKey);
    }

    /**
     * List inventory allocation policy revisions
     *
     * @param ListRevisionsParams $params
     * @return \Flint\Page<\Flint\Model\InventoryAllocationPolicyRevision>
     * @throws \Flint\FlintException
     */
    public function listRevisions(string $inventoryAllocationPolicyId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/inventory-allocation-policies/{inventory_allocation_policy_id}/revisions', [$inventoryAllocationPolicyId], $params, null);
    }

    /**
     * Get inventory allocation policy revision
     *
     * @throws \Flint\FlintException
     */
    public function getRevision(string $inventoryAllocationPolicyId, string $inventoryAllocationPolicyRevisionId): \Flint\Model\InventoryAllocationPolicyRevision
    {
        return $this->api->call('GET /v1/inventory-allocation-policies/{inventory_allocation_policy_id}/revisions/{inventory_allocation_policy_revision_id}', [$inventoryAllocationPolicyId, $inventoryAllocationPolicyRevisionId], null, null);
    }
}
