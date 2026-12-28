<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   inventory_item_id?: string, // Filter by an inventory item on a reservation line.
 *   location_id?: string, // Filter by a location on a reservation line. Combined with inventory_item_id, the same line must match both.
 *   order_id?: string, // Filter by the reservation's resolved owner order.
 *   status?: list<'active'|'closed'>, // Filter by reservation status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   owner_type?: list<'merchant'|'order'>, // Filter by merchant or order ownership. Omit to return every owner type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   owner_key?: string, // Filter merchant-owned reservations by exact owner key. Combined with owner_type=order, returns an empty page.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   has_at_risk_quantity?: bool, // True selects reservations with at-risk quantity; false selects reservations with none on any line. Omit for all reservations.
 *   closed_reason?: list<'consumed'|'released'|'expired'|'reallocated'|'mixed'|'adopted'>, // Filter by how the reservation ended. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   expires_after?: string|\DateTimeInterface, // Inclusive lower bound on expires_at.
 *   expires_before?: string|\DateTimeInterface, // Exclusive upper bound on expires_at.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type InventoryRoutingDemand array{
 *   allowed_location_ids?: list<string>, // Limits this demand to these Locations. Omit it or send an empty list to allow any Location permitted by the routing source.
 *   demand_key?: string, // Your identifier for this demand. Defaults to inventory_item_id. Required on every demand when an inventory_item_id occurs more than once.
 *   forced_location_id?: string, // Requires this demand to use this Location. The Location must also satisfy allowed_location_ids and the routing source.
 *   inventory_item_id: string, // ID of the inventory item to reserve.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   splitting_behavior?: 'single_location'|'split_when_required', // Optional demand constraint intersected with the routing source rule. Omission uses split_when_required and leaves the routing source rule in control.
 * }
 * @phpstan-type InventoryRoutingSourceInputFixedLocation array{
 *   location_id: string, // ID of the fixed Location that serves all demand.
 *   type: 'fixed_location', // How Flint routes demand to Locations.
 * }
 * @phpstan-type InventoryRoutingSourceInputPolicy array{
 *   inventory_allocation_policy_id: string, // ID of the allocation policy that routes demand.
 *   type: 'policy', // How Flint routes demand to Locations.
 * }
 * @phpstan-type InventoryRoutingSourceInputPolicyRevision array{
 *   inventory_allocation_policy_revision_id: string, // ID of the allocation policy revision that routes demand.
 *   type: 'policy_revision', // How Flint routes demand to Locations.
 * }
 * @phpstan-type InventoryRoutingSourceInput InventoryRoutingSourceInputFixedLocation|InventoryRoutingSourceInputPolicy|InventoryRoutingSourceInputPolicyRevision
 * @phpstan-type InventoryReservationOwnerInput array{
 *   key: string, // Your stable identifier for what holds the stock, such as a cart ID. One active reservation per key.
 * }
 * @phpstan-type CreateInventoryReservationRequest array{
 *   demands: list<InventoryRoutingDemand>, // Items and quantities to reserve.
 *   expires_at?: string|\DateTimeInterface, // Hold deadline, after now and at most 24 hours from now. Defaults to 15 minutes after creation.
 *   inventory_routing_source?: InventoryRoutingSourceInput, // How Flint chooses the Locations that serve the reservation: one fixed Location, an allocation policy, or a specific policy revision. When omitted, the reservation uses and stores `settings.inventory.default_routing_source`; without that default the request returns `400 INVALID_REQUEST` at `inventory_routing_source`.
 *   owner: InventoryReservationOwnerInput, // Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
 * }
 * @phpstan-type UpdateInventoryReservationRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   expires_at: string|\DateTimeInterface, // New hold deadline: after now and at most 24 hours from now. It can be earlier or later than the current deadline.
 * }
 * @phpstan-type CommitInventoryReservationRequest array{
 *   expected_version?: int, // Optional resource version the caller last read. Enforced when sent.
 *   lines: list<array{
 *   inventory_reservation_line_id: string, // Reservation line this action changes.
 *   target_committed_quantity: int, // Cumulative whole-number quantity that should have reached this target.
 * }>, // Reservation lines this action changes, each with a cumulative target. 1 to 100 lines.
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
 * @phpstan-type ConsumeInventoryReservationRequest array{
 *   expected_version?: int, // Optional resource version the caller last read. Enforced when sent.
 *   lines: list<array{
 *   inventory_reservation_line_id: string, // Reservation line this action changes.
 *   target_consumed_quantity: int, // Cumulative whole-number quantity that should have reached this target.
 * }>, // Reservation lines this action changes, each with a cumulative target. 1 to 100 lines.
 *   provenance?: InventoryProvenanceInput, // When and where the physical handoff happened. When omitted, occurred_at is the command receipt time and source_system is null.
 * }
 * @phpstan-type ReleaseInventoryReservationRequest array{
 *   expected_version?: int, // Optional resource version the caller last read. Enforced when sent.
 *   lines: list<array{
 *   inventory_reservation_line_id: string, // Reservation line this action changes.
 *   target_released_from_committed_quantity?: int, // Cumulative whole-number quantity that should have reached this target.
 *   target_released_from_held_quantity?: int, // Cumulative whole-number quantity that should have reached this target.
 * }>, // Reservation lines this action changes, each with a cumulative target. 1 to 100 lines.
 * }
 */
final class InventoryReservations extends \Flint\Core\Service
{
    /**
     * List inventory reservations
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\InventoryReservation>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/inventory-reservations', [], $params, null);
    }

    /**
     * Create inventory reservation
     *
     * @param CreateInventoryReservationRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\InventoryReservationResult
    {
        return $this->api->call('POST /v1/inventory-reservations', [], $params, $idempotencyKey);
    }

    /**
     * Get inventory reservation
     *
     * @throws \Flint\FlintException
     */
    public function get(string $inventoryReservationId): \Flint\Model\InventoryReservation
    {
        return $this->api->call('GET /v1/inventory-reservations/{inventory_reservation_id}', [$inventoryReservationId], null, null);
    }

    /**
     * Update inventory reservation
     *
     * @param UpdateInventoryReservationRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $inventoryReservationId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryReservation
    {
        return $this->api->call('PATCH /v1/inventory-reservations/{inventory_reservation_id}', [$inventoryReservationId], $params, $idempotencyKey);
    }

    /**
     * Commit inventory reservation
     *
     * @param CommitInventoryReservationRequest $params
     * @throws \Flint\FlintException
     */
    public function commit(string $inventoryReservationId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryReservationResult
    {
        return $this->api->call('POST /v1/inventory-reservations/{inventory_reservation_id}/commit', [$inventoryReservationId], $params, $idempotencyKey);
    }

    /**
     * Consume inventory reservation
     *
     * @param ConsumeInventoryReservationRequest $params
     * @throws \Flint\FlintException
     */
    public function consume(string $inventoryReservationId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryReservationResult
    {
        return $this->api->call('POST /v1/inventory-reservations/{inventory_reservation_id}/consume', [$inventoryReservationId], $params, $idempotencyKey);
    }

    /**
     * Release inventory reservation
     *
     * @param ReleaseInventoryReservationRequest $params
     * @throws \Flint\FlintException
     */
    public function release(string $inventoryReservationId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\InventoryReservationResult
    {
        return $this->api->call('POST /v1/inventory-reservations/{inventory_reservation_id}/release', [$inventoryReservationId], $params, $idempotencyKey);
    }
}
