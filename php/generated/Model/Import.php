<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $canceled_at RFC3339 timestamp.
 * @property-read int $canceled_count The number of entries left unprocessed when the import was canceled or expired.
 * @property-read string|null $completed_at RFC3339 timestamp.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read int $created_count The number of entries that created a record.
 * @property-read int $existing_count The number of entries that matched an existing record.
 * @property-read string|null $expires_at When the draft or approval wait expires. Present while draft or pending with approval_required.
 * @property-read int $failed_count The number of entries the caller rejected or Flint could not validate or process.
 * @property-read string $import_id Unique identifier for this import, prefixed `imp_`.
 * @property-read 'customers'|'products'|'gift_cards'|string $import_type The type of records this import creates.
 * @property-read int $kept_count The number of records kept in the current or most recent removal run. Zero until removal runs.
 * @property-read string|null $name The label supplied when this import was created. Null when the caller omitted the label.
 * @property-read int $pending_count The number of entries waiting to be processed.
 * @property-read 'queued'|'approval_required'|string|null $pending_reason Why this import is waiting. Present only while pending.
 * @property-read \Flint\Model\Money|null $pending_value_money The value of entries still pending. Present on gift card imports.
 * @property-read 'processing'|'completed'|null|string|null $removal_status The state of record removal. Null when removal has not been requested.
 * @property-read int $removed_count The number of records removed across removal runs. Zero until removal runs.
 * @property-read bool $send_webhook_events Whether Flint sends ordinary events for records created or removed by this import.
 * @property-read string|null $started_at RFC3339 timestamp.
 * @property-read 'draft'|'pending'|'processing'|'completed'|'canceled'|'expired'|string $status The current state of the import.
 * @property-read list<'cancel'|'remove_records'|'start'|string> $supported_actions Actions the current import can take.
 * @property-read int $total_count The number of entries added to this import.
 * @property-read string $updated_at RFC3339 timestamp.
 */
class Import extends \Flint\FlintObject
{
    protected const FIELDS = ['canceled_at', 'canceled_count', 'completed_at', 'created_at', 'created_count', 'existing_count', 'expires_at', 'failed_count', 'import_id', 'import_type', 'kept_count', 'name', 'pending_count', 'pending_reason', 'pending_value_money', 'removal_status', 'removed_count', 'send_webhook_events', 'started_at', 'status', 'supported_actions', 'total_count', 'updated_at'];
    protected const TYPES = [
        'pending_value_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}
