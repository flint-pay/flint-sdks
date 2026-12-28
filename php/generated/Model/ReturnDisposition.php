<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $canceled_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor|null $canceled_by Who canceled the disposition. Merchant reads only.
 * @property-read 'created_in_error'|'changed_disposition'|'duplicate'|'other'|string|null $cancellation_reason Why the disposition was canceled.
 * @property-read string|null $cancellation_reason_message Detail sent with the cancellation. Merchant reads only.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor $created_by Who created the disposition.
 * @property-read 'sellable'|'quality_control'|'damaged'|'quarantined'|'repair'|'refurbish'|'liquidate'|'donate'|'discard'|'return_to_buyer'|'lost'|string $disposition_type What happens to the received units.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read 'inventory_effect_failed'|'inventory_item_unmapped'|string|null $failure_code Reason code for a failed merchandise disposition, when available.
 * @property-read string|null $failure_message Explanation of a failed merchandise disposition, when available.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read string|null $inventory_location_id ID of the Location whose stock the disposition changes. Required for `sellable`, `quality_control`, `damaged`, `quarantined`, and `lost`; rejected for the other types.
 * @property-read list<string> $inventory_movement_ids IDs of the inventory movements the disposition wrote. Empty when it moved no stock.
 * @property-read string|null $inventory_receipt_id ID of the inventory receipt the disposition recorded. Absent when it recorded none.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $occurred_at RFC3339 timestamp.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read 'inspection_result'|'return_policy'|'warehouse_override'|'safety_requirement'|'other'|string $reason Why the disposition was made.
 * @property-read string|null $reason_message Optional detail about `reason`, kept with the record.
 * @property-read string|null $replaced_by_return_disposition_id ID of the disposition that took over this one. Present when a replacement canceled it.
 * @property-read string|null $replaces_return_disposition_id ID of the `failed` or `canceled` disposition this one replaces. It takes over that disposition's unused capacity.
 * @property-read string $return_disposition_id Unique identifier for this return disposition, prefixed `retdsp_`.
 * @property-read string $return_id ID of the Return the disposition belongs to.
 * @property-read string|null $return_inspection_id Inspection that owns return_inspection_line_item_id. `null` when return_inspection_line_item_id is null.
 * @property-read string|null $return_inspection_line_item_id ID of the inspection line the disposition covers. Absent when it covers a receipt line.
 * @property-read string|null $return_line_item_id ID of the Return line the units belong to.
 * @property-read string|null $return_receipt_id Receipt that owns return_receipt_line_item_id. `null` when return_receipt_line_item_id is null.
 * @property-read string|null $return_receipt_line_item_id ID of the receipt line the disposition covers. Absent when it covers an inspection line.
 * @property-read 'pending'|'succeeded'|'failed'|'canceled'|string $status Whether inventory has applied the disposition.
 * @property-read list<'cancel'|'retry'|string> $supported_actions Actions that can succeed now. Empty unless the parent Return is open. cancel is listed only before the inventory effect starts.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class ReturnDisposition extends \Flint\FlintObject
{
    protected const FIELDS = ['canceled_at', 'canceled_by', 'cancellation_reason', 'cancellation_reason_message', 'created_at', 'created_by', 'disposition_type', 'external_reference_id', 'failure_code', 'failure_message', 'idempotency_key', 'inventory_location_id', 'inventory_movement_ids', 'inventory_receipt_id', 'metadata', 'occurred_at', 'quantity', 'reason', 'reason_message', 'replaced_by_return_disposition_id', 'replaces_return_disposition_id', 'return_disposition_id', 'return_id', 'return_inspection_id', 'return_inspection_line_item_id', 'return_line_item_id', 'return_receipt_id', 'return_receipt_line_item_id', 'status', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'canceled_by' => \Flint\Model\ReturnActor::class,
        'created_by' => \Flint\Model\ReturnActor::class,
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}
