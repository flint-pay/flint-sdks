<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   inventory_item_id?: string, // Filter by a counted inventory item.
 *   location_id?: string, // Filter by Location.
 *   status?: list<'draft'|'applied'|'canceled'>, // Filter by count status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   applied_after?: string|\DateTimeInterface, // Inclusive lower bound on applied_at.
 *   applied_before?: string|\DateTimeInterface, // Exclusive upper bound on applied_at.
 * }
 * @phpstan-type CreateInventoryCountRequest array{
 *   inventory_item_ids: list<string>, // IDs of the inventory items to count at the Location, from 1 to 100.
 *   location_id: string, // ID of the Location whose stock is counted.
 * }
 * @phpstan-type InventoryCountObservationInput array{
 *   counted_damaged_quantity?: int, // Whole-number quantity; fractional quantities are not supported. When omitted, keeps the line's expected_damaged_quantity from the same locked physical snapshot whose version was checked; the saved line reports that value as counted.
 *   counted_on_hand_quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   counted_quality_control_quantity?: int, // Whole-number quantity; fractional quantities are not supported. When omitted, keeps the line's expected_quality_control_quantity from the same locked physical snapshot whose version was checked; the saved line reports that value as counted.
 *   counted_quarantined_quantity?: int, // Whole-number quantity; fractional quantities are not supported. When omitted, keeps the line's expected_quarantined_quantity from the same locked physical snapshot whose version was checked; the saved line reports that value as counted.
 *   expected_physical_version: int, // Physical version read before counting this item. Zero is valid for a missing level. Recount after physical stock changes, even when the count is unchanged; never refresh only the token.
 *   inventory_item_id: string, // ID of the inventory item counted.
 *   source_observation_sequence?: int, // Integer from 1 to 9007199254740991. Allowed only with source_system.type pos, wms, erp or other and a non-empty external_source_id. Sequence of this observation in your source system. Flint refuses a value that is not greater than the last accepted one for the same source, item, and Location.
 * }
 * @phpstan-type InventorySourceSystemInput array{
 *   external_source_id?: string, // Your source system's identifier. Required when type is pos, wms, erp, or other; not allowed when type is manual. Don't put secrets in this field.
 *   type: 'manual'|'pos'|'wms'|'erp'|'other', // Source of the event: manual for a manual entry, pos for a point of sale, wms for a warehouse management system, erp for an enterprise resource planning system, or other for another external system. Flint-authored events use flint in responses.
 * }
 * @phpstan-type UpdateInventoryCountRequest array{
 *   expected_version: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   external_actor_id?: string, // Your identifier for the actor who recorded the event. Don't put secrets in this field.
 *   observations: list<InventoryCountObservationInput>, // Complete replacement containing every count item exactly once. Every physical version must match current stock or the entire save is refused. Recount affected items before submitting fresh fences.
 *   occurred_at?: string|\DateTimeInterface, // When the event occurred, at most 5 minutes in the future. Required when source_system.type is pos, wms, erp, or other.
 *   source_system?: InventorySourceSystemInput, // System the change came from, such as a point-of-sale or warehouse system.
 * }
 * @phpstan-type ApplyInventoryCountRequest array{
 *   expected_version?: int, // Optional resource version the caller last read. Enforced when sent.
 * }
 * @phpstan-type CancelInventoryCountRequest array{
 *   expected_version?: int, // Optional resource version the caller last read. Enforced when sent.
 * }
 */
final class InventoryCounts extends \Flint\Core\Service
{
    /**
     * List inventory counts
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\InventoryCount>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/inventory-counts', [], $params, null);
    }

    /**
     * Create inventory count
     *
     * @param CreateInventoryCountRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryCount
    {
        return $this->api->call('POST /v1/inventory-counts', [], $params, $idempotencyKey);
    }

    /**
     * Get inventory count
     *
     * @throws \Flint\FlintException
     */
    public function get(string $inventoryCountId): \Flint\Model\InventoryCount
    {
        return $this->api->call('GET /v1/inventory-counts/{inventory_count_id}', [$inventoryCountId], null, null);
    }

    /**
     * Update inventory count
     *
     * @param UpdateInventoryCountRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $inventoryCountId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryCount
    {
        return $this->api->call('PATCH /v1/inventory-counts/{inventory_count_id}', [$inventoryCountId], $params, $idempotencyKey);
    }

    /**
     * Apply inventory count
     *
     * @param ApplyInventoryCountRequest $params
     * @throws \Flint\FlintException
     */
    public function apply(string $inventoryCountId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\InventoryCountResult
    {
        return $this->api->call('POST /v1/inventory-counts/{inventory_count_id}/apply', [$inventoryCountId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Cancel inventory count
     *
     * @param CancelInventoryCountRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $inventoryCountId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\InventoryCountResult
    {
        return $this->api->call('POST /v1/inventory-counts/{inventory_count_id}/cancel', [$inventoryCountId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}
