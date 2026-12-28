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
 *   reason?: list<'received'|'returned'|'sold'|'theft'|'loss'|'condition_changed'|'counted'|'correction'>, // Filter by adjustment reason. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   source_system_type?: list<'manual'|'pos'|'wms'|'erp'|'flint'|'other'>, // Filter by source-system type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_source_id?: string, // Filter by external source ID.
 *   external_actor_id?: string, // Filter by external actor ID.
 *   occurred_after?: string|\DateTimeInterface, // Inclusive lower bound on occurred_at.
 *   occurred_before?: string|\DateTimeInterface, // Exclusive upper bound on occurred_at.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 * }
 * @phpstan-type InventoryAdjustmentQuantityLineInput array{
 *   condition?: 'sellable'|'quality_control'|'damaged'|'quarantined', // Condition of the units. Defaults to `sellable`.
 *   inventory_item_id: string, // ID of the inventory item the stock is for.
 *   location_id: string, // ID of the Location that holds the stock.
 *   quantity: int, // Units this line records. Must be at least 1. Whole-number quantity; fractional quantities are not supported.
 * }
 * @phpstan-type InventorySourceSystemInput array{
 *   external_source_id?: string, // Your source system's identifier. Required when type is pos, wms, erp, or other; not allowed when type is manual. Don't put secrets in this field.
 *   type: 'manual'|'pos'|'wms'|'erp'|'other', // Source of the event: manual for a manual entry, pos for a point of sale, wms for a warehouse management system, erp for an enterprise resource planning system, or other for another external system. Flint-authored events use flint in responses.
 * }
 * @phpstan-type CreateInventoryAdjustmentQuantityRequest array{
 *   external_actor_id?: string, // Your identifier for the actor who recorded the event. Don't put secrets in this field.
 *   lines: list<InventoryAdjustmentQuantityLineInput>, // Stock changes, one for each inventory item and Location, from 1 to 100 lines.
 *   note?: string, // Free-text note explaining the change. Required when `reason` is `correction`.
 *   occurred_at?: string|\DateTimeInterface, // When the event occurred, at most 5 minutes in the future. Required when source_system.type is pos, wms, erp, or other.
 *   reason: 'received'|'returned'|'sold'|'theft'|'loss', // Why the stock changed. It decides which fields each line takes.
 *   source_system?: InventorySourceSystemInput, // System the change came from, such as a point-of-sale or warehouse system.
 * }
 * @phpstan-type InventoryAdjustmentConditionChangeLineInput array{
 *   from_condition?: 'sellable'|'quality_control'|'damaged'|'quarantined', // Condition the units leave. Defaults to `sellable`.
 *   inventory_item_id: string, // ID of the inventory item the stock is for.
 *   location_id: string, // ID of the Location that holds the stock.
 *   quantity: int, // Units this line records. Must be at least 1. Whole-number quantity; fractional quantities are not supported.
 *   to_condition: 'sellable'|'quality_control'|'damaged'|'quarantined', // Condition the units move to. Must differ from `from_condition`.
 * }
 * @phpstan-type CreateInventoryAdjustmentConditionChangeRequest array{
 *   external_actor_id?: string, // Your identifier for the actor who recorded the event. Don't put secrets in this field.
 *   lines: list<InventoryAdjustmentConditionChangeLineInput>, // Stock changes, one for each inventory item and Location, from 1 to 100 lines.
 *   note?: string, // Free-text note explaining the change. Required when `reason` is `correction`.
 *   occurred_at?: string|\DateTimeInterface, // When the event occurred, at most 5 minutes in the future. Required when source_system.type is pos, wms, erp, or other.
 *   reason: 'condition_changed', // Why the stock changed. It decides which fields each line takes.
 *   source_system?: InventorySourceSystemInput, // System the change came from, such as a point-of-sale or warehouse system.
 * }
 * @phpstan-type InventoryAdjustmentSetLineInput array{
 *   damaged_quantity?: int, // Absolute damaged quantity to record. Omit to leave it unchanged. Whole-number quantity; fractional quantities are not supported.
 *   expected_physical_version?: int, // Refuse the line unless the level's `physical_version` still equals this value. Read this version before taking the count; required when occurred_at is supplied. Recount after a conflict, rather than refreshing only the version. A level that doesn't exist yet has physical version 0. Holds and commitments do not change it.
 *   inventory_item_id: string, // ID of the inventory item the stock is for.
 *   location_id: string, // ID of the Location that holds the stock.
 *   on_hand_quantity?: int, // Absolute on-hand quantity to record. Omit to leave it unchanged. Whole-number quantity; fractional quantities are not supported.
 *   quality_control_quantity?: int, // Absolute quality-control quantity to record. Omit to leave it unchanged. Whole-number quantity; fractional quantities are not supported.
 *   quarantined_quantity?: int, // Absolute quarantined quantity to record. Omit to leave it unchanged. Whole-number quantity; fractional quantities are not supported.
 *   source_observation_sequence?: int, // Integer from 1 to 9007199254740991. Allowed only with source_system.type pos, wms, erp or other and a non-empty external_source_id. Sequence of this observation in your source system. Flint refuses a value that is not greater than the last accepted one for the same source, item, and Location.
 * }
 * @phpstan-type CreateInventoryAdjustmentCountedRequest array{
 *   external_actor_id?: string, // Your identifier for the actor who recorded the event. Don't put secrets in this field.
 *   lines: list<InventoryAdjustmentSetLineInput>, // Stock changes, one for each inventory item and Location, from 1 to 100 lines.
 *   note?: string, // Free-text note explaining the change. Required when `reason` is `correction`.
 *   occurred_at?: string|\DateTimeInterface, // When the event occurred, at most 5 minutes in the future. Required when source_system.type is pos, wms, erp, or other.
 *   reason: 'counted', // Why the stock changed. It decides which fields each line takes.
 *   source_system?: InventorySourceSystemInput, // System the change came from, such as a point-of-sale or warehouse system.
 * }
 * @phpstan-type CreateInventoryAdjustmentCorrectionRequest array{
 *   external_actor_id?: string, // Your identifier for the actor who recorded the event. Don't put secrets in this field.
 *   lines: list<InventoryAdjustmentSetLineInput>, // Stock changes, one for each inventory item and Location, from 1 to 100 lines.
 *   note: string, // Free-text note explaining the change. Required when `reason` is `correction`.
 *   occurred_at?: string|\DateTimeInterface, // When the event occurred, at most 5 minutes in the future. Required when source_system.type is pos, wms, erp, or other.
 *   reason: 'correction', // Why the stock changed. It decides which fields each line takes.
 *   source_system?: InventorySourceSystemInput, // System the change came from, such as a point-of-sale or warehouse system.
 * }
 * @phpstan-type CreateInventoryAdjustmentRequest CreateInventoryAdjustmentQuantityRequest|CreateInventoryAdjustmentConditionChangeRequest|CreateInventoryAdjustmentCountedRequest|CreateInventoryAdjustmentCorrectionRequest
 */
final class InventoryAdjustments extends \Flint\Core\Service
{
    /**
     * List inventory adjustments
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\InventoryAdjustment>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/inventory-adjustments', [], $params, null);
    }

    /**
     * Create inventory adjustment
     *
     * @param CreateInventoryAdjustmentRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\InventoryAdjustmentResult
    {
        return $this->api->call('POST /v1/inventory-adjustments', [], $params, $idempotencyKey);
    }

    /**
     * Get inventory adjustment
     *
     * @throws \Flint\FlintException
     */
    public function get(string $inventoryAdjustmentId): \Flint\Model\InventoryAdjustment
    {
        return $this->api->call('GET /v1/inventory-adjustments/{inventory_adjustment_id}', [$inventoryAdjustmentId], null, null);
    }
}
