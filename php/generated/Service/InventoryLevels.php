<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   inventory_item_id?: string, // Filter by inventory item.
 *   product_id?: string, // Filter by inventory items linked to the product's non-deleted variants. An item shared by several variants returns one level per Location.
 *   location_id?: string, // Filter by Location.
 *   inventory_item_status?: list<'active'|'inactive'|'archived'>, // Filter by the status of the inventory item the level belongs to. Only active items can be routed or reserved. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   has_available_quantity?: bool, // True selects levels with available quantity; false selects levels with zero available quantity. Omit for all levels.
 *   has_unavailable_condition?: bool, // True selects levels with unavailable physical stock; false selects levels with none. Omit for all levels.
 *   has_shortage?: bool, // True selects levels with a shortage; false selects levels with none. Omit for all levels.
 *   query?: string, // Search inventory item ID, name, SKU, or barcode. Case-insensitive substring match.
 *   min_available_quantity?: int, // Inclusive lower bound on available_quantity.
 *   max_available_quantity?: int, // Inclusive upper bound on available_quantity.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   expand?: list<'inventory_item'>, // Include related objects in the response. Supported expansions: inventory_item. The expansion resolves with one batched lookup per page. Expansion requires commerce.inventory.read. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'inventory_item'>, // Include related objects in the response. Supported expansions: inventory_item. Include the full inventory item with expand=inventory_item. Requires commerce.inventory.read. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type UpdateInventoryLevelRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   safety_stock_quantity: int, // Whole-number quantity; fractional quantities are not supported.
 * }
 */
final class InventoryLevels extends \Flint\Core\Service
{
    /**
     * List inventory levels
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\InventoryLevel>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/inventory-levels', [], $params, null);
    }

    /**
     * Get inventory level
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $inventoryLevelId, #[\SensitiveParameter] array $params = []): \Flint\Model\InventoryLevel
    {
        return $this->api->call('GET /v1/inventory-levels/{inventory_level_id}', [$inventoryLevelId], $params, null);
    }

    /**
     * Update inventory level
     *
     * @param UpdateInventoryLevelRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $inventoryLevelId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryLevel
    {
        return $this->api->call('PATCH /v1/inventory-levels/{inventory_level_id}', [$inventoryLevelId], $params, $idempotencyKey);
    }
}
