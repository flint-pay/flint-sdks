<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   sku?: string, // Filter by exact SKU.
 *   barcode?: string, // Filter by exact barcode.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   query?: string, // Search inventory item ID, external reference ID, name, SKU, or barcode.
 * }
 * @phpstan-type CreateInventoryBackorderPolicyInput array{
 *   enabled?: bool, // Whether this inventory item allows backorders.
 *   expected_ship_date?: string|null, // Expected shipping date. Send null to clear it.
 *   limit_quantity?: int|null, // Maximum units on backorder across the item's levels. Send null for no cap.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateInventoryItemRequest array{
 *   backorder?: CreateInventoryBackorderPolicyInput, // Backorder settings to apply to this inventory item.
 *   barcode?: string, // Optional searchable barcode.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Merchant-facing inventory item name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   sku?: string, // Optional searchable stock-keeping unit.
 *   status?: 'active'|'inactive', // Status the inventory item starts in. Defaults to `active`.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Current resource version used as a concurrency fence.
 * }
 * @phpstan-type InventoryBackorderPolicyInput array{
 *   enabled?: bool, // Whether this inventory item allows backorders.
 *   expected_ship_date?: string|null, // Expected shipping date. Send null to clear it.
 *   limit_quantity?: int|null, // Maximum units on backorder across the item's levels. Send null for no cap.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateInventoryItemRequest array{
 *   backorder?: InventoryBackorderPolicyInput, // Backorder settings to apply to this inventory item.
 *   barcode?: string|null, // Send null to clear it.
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Merchant-facing inventory item name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   sku?: string|null, // Send null to clear it.
 *   status?: 'active'|'inactive', // New status for the inventory item. Omit it to leave the status unchanged.
 * }
 */
final class InventoryItems extends \Flint\Core\Service
{
    /**
     * List inventory items
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\InventoryItem>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/inventory-items', [], $params, null);
    }

    /**
     * Create inventory item
     *
     * @param CreateInventoryItemRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryItem
    {
        return $this->api->call('POST /v1/inventory-items', [], $params, $idempotencyKey);
    }

    /**
     * Retire inventory item
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $inventoryItemId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\InventoryItem
    {
        return $this->api->call('DELETE /v1/inventory-items/{inventory_item_id}', [$inventoryItemId], $params, $idempotencyKey);
    }

    /**
     * Get inventory item
     *
     * @throws \Flint\FlintException
     */
    public function get(string $inventoryItemId): \Flint\Model\InventoryItem
    {
        return $this->api->call('GET /v1/inventory-items/{inventory_item_id}', [$inventoryItemId], null, null);
    }

    /**
     * Update inventory item
     *
     * @param UpdateInventoryItemRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $inventoryItemId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryItem
    {
        return $this->api->call('PATCH /v1/inventory-items/{inventory_item_id}', [$inventoryItemId], $params, $idempotencyKey);
    }
}
