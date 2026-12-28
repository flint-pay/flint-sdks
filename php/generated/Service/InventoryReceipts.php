<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   inventory_item_id?: string, // Filter by inventory item.
 *   receiving_location_id?: string, // Filter by receiving Location.
 *   inventory_reservation_id?: string, // Filter by source reservation.
 *   return_id?: string, // Filter by the customer Return that produced the receipt.
 *   return_disposition_id?: string, // Filter by the Return disposition that produced the receipt.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   source_system_type?: list<'manual'|'pos'|'wms'|'erp'|'flint'|'other'>, // Filter by source-system type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_source_id?: string, // Filter by external source ID.
 *   external_actor_id?: string, // Filter by external actor ID.
 *   occurred_after?: string|\DateTimeInterface, // Inclusive lower bound on occurred_at.
 *   occurred_before?: string|\DateTimeInterface, // Exclusive upper bound on occurred_at.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 * }
 * @phpstan-type InventoryReceiptLineInput array{
 *   disposition: 'sellable'|'quality_control'|'damaged'|'quarantined'|'lost', // sellable adds on-hand stock available for sale. quality_control, damaged, and quarantined add on-hand stock to the matching condition bucket. lost records returned units that were lost and changes no stock quantity.
 *   inventory_item_id: string, // ID of the inventory item the stock is for.
 *   inventory_reservation_id: string, // The reservation whose consumed stock is being returned.
 *   inventory_reservation_line_id: string, // The consumed reservation line. Received quantity cannot exceed consumed quantity less prior receipts.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   receiving_location_id: string, // ID of the Location that receives the units.
 * }
 * @phpstan-type InventorySourceSystemInput array{
 *   external_source_id?: string, // Your source system's identifier. Required when type is pos, wms, erp, or other; not allowed when type is manual. Don't put secrets in this field.
 *   type: 'manual'|'pos'|'wms'|'erp'|'other', // Source of the event: manual for a manual entry, pos for a point of sale, wms for a warehouse management system, erp for an enterprise resource planning system, or other for another external system. Flint-authored events use flint in responses.
 * }
 * @phpstan-type CreateInventoryReceiptRequest array{
 *   external_actor_id?: string, // Your identifier for the actor who recorded the event. Don't put secrets in this field.
 *   lines: list<InventoryReceiptLineInput>, // Received lines, each with the item, receiving Location, quantity, and disposition.
 *   occurred_at?: string|\DateTimeInterface, // When the event occurred, at most 5 minutes in the future. Required when source_system.type is pos, wms, erp, or other.
 *   source_system?: InventorySourceSystemInput, // System the change came from, such as a point-of-sale or warehouse system.
 * }
 */
final class InventoryReceipts extends \Flint\Core\Service
{
    /**
     * List inventory receipts
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\InventoryReceipt>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/inventory-receipts', [], $params, null);
    }

    /**
     * Create inventory receipt
     *
     * @param CreateInventoryReceiptRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\InventoryReceiptResult
    {
        return $this->api->call('POST /v1/inventory-receipts', [], $params, $idempotencyKey);
    }

    /**
     * Get inventory receipt
     *
     * @throws \Flint\FlintException
     */
    public function get(string $inventoryReceiptId): \Flint\Model\InventoryReceipt
    {
        return $this->api->call('GET /v1/inventory-receipts/{inventory_receipt_id}', [$inventoryReceiptId], null, null);
    }
}
