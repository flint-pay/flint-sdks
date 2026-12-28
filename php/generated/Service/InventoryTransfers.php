<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   inventory_item_id?: string, // Filter by inventory item.
 *   origin_location_id?: string, // Filter by origin Location.
 *   destination_location_id?: string, // Filter by destination Location.
 *   status?: list<'draft'|'in_transit'|'partially_resolved'|'closed'>, // Filter by transfer status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   external_reference_id?: string, // Exact, case-sensitive match on the caller-owned external reference ID. Must contain 1 to 255 characters.
 *   query?: string, // Search by inventory_transfer_id, external_reference_id, or note.
 *   closed_reason?: list<'received'|'canceled'|'received_with_cancellation'|'returned'|'lost'|'mixed'>, // Filter by how the transfer ended. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   departed_after?: string|\DateTimeInterface, // Inclusive lower bound on departed_at.
 *   departed_before?: string|\DateTimeInterface, // Exclusive upper bound on departed_at.
 *   received_after?: string|\DateTimeInterface, // Inclusive lower bound on received_at.
 *   received_before?: string|\DateTimeInterface, // Exclusive upper bound on received_at.
 * }
 * @phpstan-type InventoryTransferLineInput array{
 *   condition?: 'sellable'|'quality_control'|'damaged'|'quarantined', // Condition of the units being moved.
 *   inventory_item_id: string, // ID of the inventory item to move.
 *   requested_quantity: int, // Whole-number quantity; fractional quantities are not supported.
 * }
 * @phpstan-type CreateInventoryTransferRequest array{
 *   destination_location_id: string, // ID of the Location the stock goes to.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   lines: list<InventoryTransferLineInput>, // Items to transfer, from 1 to 100 lines.
 *   note?: string, // Free-text note about the transfer.
 *   origin_location_id: string, // ID of the Location the stock leaves.
 * }
 * @phpstan-type UpdateInventoryTransferRequest array{
 *   expected_version?: int, // Required when any of these fields is present: lines.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   lines?: list<array{
 *   condition?: 'sellable'|'quality_control'|'damaged'|'quarantined', // Condition of the units being moved.
 *   inventory_item_id: string, // ID of the inventory item to move.
 *   inventory_transfer_line_id?: string, // Existing line in this transfer. Omit to add a line.
 *   requested_quantity: int, // Units to move from the origin.
 * }>, // Replace the transfer's owned lines collection atomically. Lines have no lifecycle outside this transfer. Include every line to keep, with its inventory_transfer_line_id; omit it to remove it. Lines with departed or canceled quantity must remain. Requires expected_version when present.
 *   note?: string|null, // Send null to clear it.
 * }
 * @phpstan-type InventorySourceSystemInput array{
 *   external_source_id?: string, // Your source system's identifier. Required when type is pos, wms, erp, or other; not allowed when type is manual. Don't put secrets in this field.
 *   type: 'manual'|'pos'|'wms'|'erp'|'other', // Source of the event: manual for a manual entry, pos for a point of sale, wms for a warehouse management system, erp for an enterprise resource planning system, or other for another external system. Flint-authored events use flint in responses.
 * }
 * @phpstan-type InventoryProvenanceInput array{
 *   external_actor_id?: string, // Your identifier for the actor who recorded the event. Don't put secrets in this field.
 *   occurred_at?: string|\DateTimeInterface, // When the event occurred, at most 5 minutes in the future. Required when source_system.type is pos, wms, erp, or other.
 *   source_system?: InventorySourceSystemInput, // System the change came from, such as a point-of-sale or warehouse system.
 * }
 * @phpstan-type CancelInventoryTransferRequest array{
 *   expected_version?: int, // Transfer version the caller last read.
 *   lines: list<array{
 *   inventory_transfer_line_id: string, // Transfer line this action changes.
 *   target_canceled_quantity: int, // Cumulative quantity that should be canceled before departure. Whole-number quantity; fractional quantities are not supported.
 * }>, // Transfer lines this action changes, each with a cumulative target. 1 to 100 lines.
 *   provenance?: InventoryProvenanceInput, // When and where the stock moved. Optional; when omitted, the movements record the time Flint received the command as occurred_at and a null source_system.
 * }
 * @phpstan-type DepartInventoryTransferRequest array{
 *   expected_version?: int, // Transfer version the caller last read.
 *   lines: list<array{
 *   inventory_transfer_line_id: string, // Transfer line this action changes.
 *   target_departed_quantity: int, // Cumulative quantity that should have departed the origin. Whole-number quantity; fractional quantities are not supported.
 * }>, // Transfer lines this action changes, each with a cumulative target. 1 to 100 lines.
 *   provenance?: InventoryProvenanceInput, // When and where the stock moved. Optional; when omitted, the movements record the time Flint received the command as occurred_at and a null source_system.
 * }
 * @phpstan-type ReceiveInventoryTransferRequest array{
 *   expected_version?: int, // Transfer version the caller last read.
 *   lines: list<array{
 *   inventory_transfer_line_id: string, // Transfer line this action changes.
 *   target_received_damaged_quantity?: int, // Cumulative received quantity classified as damaged. Whole-number quantity; fractional quantities are not supported.
 *   target_received_quality_control_quantity?: int, // Cumulative received quantity classified for quality control. Whole-number quantity; fractional quantities are not supported.
 *   target_received_quantity: int, // Cumulative quantity that should have been received at the destination. Whole-number quantity; fractional quantities are not supported.
 *   target_received_quarantined_quantity?: int, // Cumulative received quantity classified as quarantined. Whole-number quantity; fractional quantities are not supported.
 *   target_received_sellable_quantity?: int, // Cumulative received quantity classified as sellable. Whole-number quantity; fractional quantities are not supported.
 * }>, // Transfer lines this action changes, each with a cumulative target. 1 to 100 lines.
 *   provenance?: InventoryProvenanceInput, // When and where the stock moved. Optional; when omitted, the movements record the time Flint received the command as occurred_at and a null source_system.
 * }
 * @phpstan-type ReportInventoryTransferLossRequest array{
 *   expected_version?: int, // Transfer version the caller last read.
 *   lines: list<array{
 *   inventory_transfer_line_id: string, // Transfer line this action changes.
 *   target_lost_quantity: int, // Cumulative quantity that should be recorded as lost in transit. Whole-number quantity; fractional quantities are not supported.
 * }>, // Transfer lines this action changes, each with a cumulative target. 1 to 100 lines.
 *   provenance?: InventoryProvenanceInput, // When and where the stock moved. Optional; when omitted, the movements record the time Flint received the command as occurred_at and a null source_system.
 * }
 * @phpstan-type ReturnInventoryTransferToOriginRequest array{
 *   expected_version?: int, // Transfer version the caller last read.
 *   lines: list<array{
 *   inventory_transfer_line_id: string, // Transfer line this action changes.
 *   target_returned_quantity: int, // Cumulative quantity that should have returned to the origin. Whole-number quantity; fractional quantities are not supported.
 * }>, // Transfer lines this action changes, each with a cumulative target. 1 to 100 lines.
 *   provenance?: InventoryProvenanceInput, // When and where the stock moved. Optional; when omitted, the movements record the time Flint received the command as occurred_at and a null source_system.
 * }
 */
final class InventoryTransfers extends \Flint\Core\Service
{
    /**
     * List inventory transfers
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\InventoryTransfer>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/inventory-transfers', [], $params, null);
    }

    /**
     * Create inventory transfer
     *
     * @param CreateInventoryTransferRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryTransfer
    {
        return $this->api->call('POST /v1/inventory-transfers', [], $params, $idempotencyKey);
    }

    /**
     * Get inventory transfer
     *
     * @throws \Flint\FlintException
     */
    public function get(string $inventoryTransferId): \Flint\Model\InventoryTransfer
    {
        return $this->api->call('GET /v1/inventory-transfers/{inventory_transfer_id}', [$inventoryTransferId], null, null);
    }

    /**
     * Update inventory transfer
     *
     * @param UpdateInventoryTransferRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $inventoryTransferId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryTransfer
    {
        return $this->api->call('PATCH /v1/inventory-transfers/{inventory_transfer_id}', [$inventoryTransferId], $params, $idempotencyKey);
    }

    /**
     * Cancel inventory transfer
     *
     * @param CancelInventoryTransferRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $inventoryTransferId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryTransferResult
    {
        return $this->api->call('POST /v1/inventory-transfers/{inventory_transfer_id}/cancel', [$inventoryTransferId], $params, $idempotencyKey);
    }

    /**
     * Depart inventory transfer
     *
     * @param DepartInventoryTransferRequest $params
     * @throws \Flint\FlintException
     */
    public function depart(string $inventoryTransferId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryTransferResult
    {
        return $this->api->call('POST /v1/inventory-transfers/{inventory_transfer_id}/depart', [$inventoryTransferId], $params, $idempotencyKey);
    }

    /**
     * Receive inventory transfer
     *
     * @param ReceiveInventoryTransferRequest $params
     * @throws \Flint\FlintException
     */
    public function receive(string $inventoryTransferId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryTransferResult
    {
        return $this->api->call('POST /v1/inventory-transfers/{inventory_transfer_id}/receive', [$inventoryTransferId], $params, $idempotencyKey);
    }

    /**
     * Report inventory transfer loss
     *
     * @param ReportInventoryTransferLossRequest $params
     * @throws \Flint\FlintException
     */
    public function reportLoss(string $inventoryTransferId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryTransferResult
    {
        return $this->api->call('POST /v1/inventory-transfers/{inventory_transfer_id}/report-loss', [$inventoryTransferId], $params, $idempotencyKey);
    }

    /**
     * Return inventory transfer to origin
     *
     * @param ReturnInventoryTransferToOriginRequest $params
     * @throws \Flint\FlintException
     */
    public function returnToOrigin(string $inventoryTransferId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryTransferResult
    {
        return $this->api->call('POST /v1/inventory-transfers/{inventory_transfer_id}/return-to-origin', [$inventoryTransferId], $params, $idempotencyKey);
    }
}
