<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'entry_error'|'duplicate_observation'|'source_correction'|'reconciliation_correction'|'other'|string|null $correction_reason Why this observation replaces an earlier one. Send with `supersedes_return_receipt_id` or `supersedes_return_inspection_id`.
 * @property-read string|null $correction_reason_message Detail about `correction_reason`.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $external_actor_id Your identifier for the actor who recorded the event. Don't put secrets in this field.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read list<\Flint\Model\ReturnDisposition> $generated_dispositions Dispositions Flint created when it recorded this observation. Empty unless the policy's `receipt_disposition_mode` is `automatic`.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read string $inspected_at RFC3339 timestamp.
 * @property-read string $inspection_location_id Location where the returned merchandise was inspected. Must match the receipt receiving_location_id.
 * @property-read list<\Flint\Model\ReturnInspectionLineItem> $line_items The lines recorded.
 * @property-read string $return_id ID of the Return the goods belong to.
 * @property-read string $return_inspection_id Unique identifier for this return inspection, prefixed `retins_`.
 * @property-read string $return_receipt_id ID of the receipt being inspected.
 * @property-read \Flint\Model\ReturnSourceSystem|null $source_system System that recorded the observation. `null` when no source system was recorded.
 * @property-read 'current'|'superseded'|string $status Whether this is the current observation of these units or a correction replaced it.
 * @property-read string|null $superseded_at RFC3339 timestamp.
 * @property-read string|null $superseded_by_return_inspection_id ID of the inspection that corrected this one. Absent while it is current.
 * @property-read string|null $supersedes_return_inspection_id ID of the inspection this one corrects. Refused when a disposition already uses that inspection, when it accepts a rejected unit while a confirmed `no_monetary_action` waits on the line, or when it lowers the line's accepted quantity after one completed.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class ReturnInspection extends \Flint\FlintObject
{
    protected const FIELDS = ['correction_reason', 'correction_reason_message', 'created_at', 'external_actor_id', 'external_reference_id', 'generated_dispositions', 'idempotency_key', 'inspected_at', 'inspection_location_id', 'line_items', 'return_id', 'return_inspection_id', 'return_receipt_id', 'source_system', 'status', 'superseded_at', 'superseded_by_return_inspection_id', 'supersedes_return_inspection_id', 'updated_at', 'version'];
    protected const TYPES = [
        'generated_dispositions' => [\Flint\Model\ReturnDisposition::class],
        'line_items' => [\Flint\Model\ReturnInspectionLineItem::class],
        'source_system' => \Flint\Model\ReturnSourceSystem::class,
    ] + parent::TYPES;
}
