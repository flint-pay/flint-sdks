<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $closed_at RFC3339 timestamp.
 * @property-read 'received'|'canceled'|'received_with_cancellation'|'returned'|'lost'|'mixed'|null|string|null $closed_reason How the transfer ended. `null` when the transfer isn't closed.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $departed_at RFC3339 timestamp.
 * @property-read string $destination_location_id ID of the Location the stock goes to.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read string $inventory_transfer_id Unique identifier for this inventory transfer, prefixed `invtr_`.
 * @property-read list<\Flint\Model\InventoryTransferLine> $lines Owned collection of transfer lines. Lines have no lifecycle outside this transfer; PATCH replaces the full collection.
 * @property-read string|null $note Free-text note about the transfer.
 * @property-read string $origin_location_id ID of the Location the stock leaves.
 * @property-read string|null $received_at RFC3339 timestamp.
 * @property-read 'draft'|'in_transit'|'partially_resolved'|'closed'|string $status Where the transfer stands, worked out from the quantities that have left the origin and have since been received, returned, or reported lost.
 * @property-read list<'depart'|'receive'|'return_to_origin'|'report_loss'|'cancel'|string> $supported_actions Actions that can change this transfer now. `depart` and `cancel` need units that haven't left the origin. `receive`, `return_to_origin`, and `report_loss` need units in transit. Empty once the transfer is closed.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class InventoryTransfer extends \Flint\FlintObject
{
    protected const FIELDS = ['closed_at', 'closed_reason', 'created_at', 'departed_at', 'destination_location_id', 'external_reference_id', 'idempotency_key', 'inventory_transfer_id', 'lines', 'note', 'origin_location_id', 'received_at', 'status', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'lines' => [\Flint\Model\InventoryTransferLine::class],
    ] + parent::TYPES;
}
