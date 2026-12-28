<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $backordered_quantity_delta Whole-number quantity; fractional quantities are not supported.
 * @property-read int $committed_quantity_delta Whole-number quantity; fractional quantities are not supported.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\ResourceReference|null $created_by The credential that recorded this movement. `null` when Flint recorded it on its own, such as an expired hold or a fulfillment handoff.
 * @property-read int $damaged_quantity_delta Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $external_actor_id Your identifier for the actor who recorded the event. Don't put secrets in this field.
 * @property-read int $held_quantity_delta Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read int $incoming_quantity_delta Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\InventoryItem|null $inventory_item The inventory item this movement is about. Present only when the list request asked for expand=inventory_item.
 * @property-read string $inventory_item_id ID of the inventory item the stock is for.
 * @property-read int $inventory_level_claim_version Claim version of the inventory level after this movement. Advances when held or committed quantities change.
 * @property-read string $inventory_level_id ID of the inventory level this movement changed.
 * @property-read int $inventory_level_physical_version Physical version of the inventory level after this movement. Advances when on-hand or condition quantities change.
 * @property-read int $inventory_level_version Version of the inventory level after this movement.
 * @property-read string $inventory_movement_id Unique identifier for this inventory movement, prefixed `invm_`.
 * @property-read string $location_id ID of the Location that holds the stock.
 * @property-read string|null $note Note recorded with the command that wrote this movement. Absent when it had none.
 * @property-read string $occurred_at RFC3339 timestamp.
 * @property-read int $on_hand_quantity_delta Whole-number quantity; fractional quantities are not supported.
 * @property-read int $quality_control_quantity_delta Whole-number quantity; fractional quantities are not supported.
 * @property-read int $quarantined_quantity_delta Whole-number quantity; fractional quantities are not supported.
 * @property-read 'received'|'returned'|'sold'|'theft'|'loss'|'condition_changed'|'counted'|'correction'|string|null $reason The adjustment's reason. Present only on adjustment movements; other movement types already describe what happened.
 * @property-read \Flint\Model\InventoryLevel $resulting_inventory_level The inventory level as it stood after this movement.
 * @property-read string|null $return_disposition_id ID of the Return disposition whose receipt wrote this movement. Absent on other movements.
 * @property-read string|null $return_id ID of the Return whose receipt wrote this movement. Absent on other movements.
 * @property-read int $safety_stock_quantity_delta Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $source_observation_sequence Sequence of the observation in your source system that wrote this movement. Absent when no sequence was sent.
 * @property-read \Flint\Model\ResourceReference $source_reference The GET-able resource whose write recorded this movement.
 * @property-read \Flint\Model\InventorySourceSystem|null $source_system System the change came from, such as a point-of-sale or warehouse system. `null` when the request named no source system.
 * @property-read 'adjustment'|'count_applied'|'reservation_consumed'|'reservation_committed'|'reservation_commitment_released'|'reservation_expired'|'reservation_held'|'reservation_hold_released'|'reservation_reallocated_in'|'reservation_reallocated_out'|'return_received'|'safety_stock_change'|'transfer_departed'|'transfer_received'|'transfer_returned'|'transfer_lost'|string $type What caused this movement.
 */
class InventoryMovement extends \Flint\FlintObject
{
    protected const FIELDS = ['backordered_quantity_delta', 'committed_quantity_delta', 'created_at', 'created_by', 'damaged_quantity_delta', 'external_actor_id', 'held_quantity_delta', 'idempotency_key', 'incoming_quantity_delta', 'inventory_item', 'inventory_item_id', 'inventory_level_claim_version', 'inventory_level_id', 'inventory_level_physical_version', 'inventory_level_version', 'inventory_movement_id', 'location_id', 'note', 'occurred_at', 'on_hand_quantity_delta', 'quality_control_quantity_delta', 'quarantined_quantity_delta', 'reason', 'resulting_inventory_level', 'return_disposition_id', 'return_id', 'safety_stock_quantity_delta', 'source_observation_sequence', 'source_reference', 'source_system', 'type'];
    protected const TYPES = [
        'created_by' => \Flint\Model\ResourceReference::class,
        'inventory_item' => \Flint\Model\InventoryItem::class,
        'resulting_inventory_level' => \Flint\Model\InventoryLevel::class,
        'source_reference' => \Flint\Model\ResourceReference::class,
        'source_system' => \Flint\Model\InventorySourceSystem::class,
    ] + parent::TYPES;
}
