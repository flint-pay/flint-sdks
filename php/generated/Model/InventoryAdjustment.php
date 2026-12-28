<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $external_actor_id Your identifier for the actor who recorded the event. Don't put secrets in this field.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read string $inventory_adjustment_id Unique identifier for this inventory adjustment, prefixed `invadj_`.
 * @property-read list<\Flint\Model\InventoryAdjustmentLine> $lines Stock changes, one for each inventory item and Location, from 1 to 100 lines.
 * @property-read string|null $note Free-text note explaining the change. Required when `reason` is `correction`.
 * @property-read string $occurred_at RFC3339 timestamp.
 * @property-read 'received'|'returned'|'sold'|'theft'|'loss'|'condition_changed'|'counted'|'correction'|string $reason Why the stock changed. It decides which fields each line takes.
 * @property-read \Flint\Model\InventorySourceSystem|null $source_system System the change came from, such as a point-of-sale or warehouse system. `null` when the request named no source system.
 */
class InventoryAdjustment extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'external_actor_id', 'idempotency_key', 'inventory_adjustment_id', 'lines', 'note', 'occurred_at', 'reason', 'source_system'];
    protected const TYPES = [
        'lines' => [\Flint\Model\InventoryAdjustmentLine::class],
        'source_system' => \Flint\Model\InventorySourceSystem::class,
    ] + parent::TYPES;
}
