<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   inventory_item_id?: string, // Filter by inventory item.
 *   location_id?: string, // Filter by Location.
 *   type?: list<'adjustment'|'count_applied'|'reservation_consumed'|'reservation_committed'|'reservation_commitment_released'|'reservation_expired'|'reservation_held'|'reservation_hold_released'|'reservation_reallocated_in'|'reservation_reallocated_out'|'return_received'|'safety_stock_change'|'transfer_departed'|'transfer_received'|'transfer_returned'|'transfer_lost'>, // Filter by movement type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   reason?: list<'received'|'returned'|'sold'|'theft'|'loss'|'condition_changed'|'counted'|'correction'>, // Filter adjustment movements by the adjustment reason. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   return_id?: string, // Filter by the customer Return that produced the movement.
 *   return_disposition_id?: string, // Filter by the Return disposition that produced the movement.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to asc.
 *   expand?: list<'inventory_item'>, // Include related objects in the response. Supported expansions: inventory_item. The expansion resolves with one batched lookup per page. Expansion requires commerce.inventory.read. Limits: at most 10 unique expand paths per request.
 *   source_system_type?: list<'manual'|'pos'|'wms'|'erp'|'flint'|'other'>, // Filter by source-system type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_source_id?: string, // Filter by external source ID.
 *   external_actor_id?: string, // Filter by external actor ID.
 *   occurred_after?: string|\DateTimeInterface, // Inclusive lower bound on occurred_at.
 *   occurred_before?: string|\DateTimeInterface, // Exclusive upper bound on occurred_at.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   source_reference_type?: list<'fulfillment'|'inventory_adjustment'|'inventory_count'|'inventory_level'|'inventory_receipt'|'inventory_reservation'|'inventory_transfer'>, // Filter by source_reference.resource_type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   source_reference_id?: string, // Filter by source_reference.resource_id.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'inventory_item'>, // Include related objects in the response. Supported expansions: inventory_item. Include the full inventory item with expand=inventory_item. Requires commerce.inventory.read. Limits: at most 10 unique expand paths per request.
 * }
 */
final class InventoryMovements extends \Flint\Core\Service
{
    /**
     * List inventory movements
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\InventoryMovement>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/inventory-movements', [], $params, null);
    }

    /**
     * Get inventory movement
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $inventoryMovementId, #[\SensitiveParameter] array $params = []): \Flint\Model\InventoryMovement
    {
        return $this->api->call('GET /v1/inventory-movements/{inventory_movement_id}', [$inventoryMovementId], $params, null);
    }
}
