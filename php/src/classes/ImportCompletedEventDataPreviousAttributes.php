<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $canceled_at
 * @property-read int|null $canceled_count
 * @property-read string|null $completed_at
 * @property-read string|null $created_at
 * @property-read int|null $created_count
 * @property-read int|null $existing_count
 * @property-read string|null $expires_at
 * @property-read int|null $failed_count
 * @property-read string|null $import_id
 * @property-read string|null $import_type
 * @property-read int|null $kept_count
 * @property-read string|null $name
 * @property-read int|null $pending_count
 * @property-read string|null $pending_reason
 * @property-read MoneyValuePreviousAttributes|null $pending_value_money
 * @property-read string|null $removal_status
 * @property-read int|null $removed_count
 * @property-read bool|null $send_webhook_events
 * @property-read string|null $started_at
 * @property-read string|null $status
 * @property-read list<string>|null $supported_actions
 * @property-read int|null $total_count
 * @property-read string|null $updated_at
 * Presence-aware response; omitted optional fields return null. */
final class ImportCompletedEventDataPreviousAttributes extends Model {
    /** @param array{'canceled_at'?: mixed, 'canceled_count'?: mixed, 'completed_at'?: mixed, 'created_at'?: mixed, 'created_count'?: mixed, 'existing_count'?: mixed, 'expires_at'?: mixed, 'failed_count'?: mixed, 'import_id'?: mixed, 'import_type'?: mixed, 'kept_count'?: mixed, 'name'?: mixed, 'pending_count'?: mixed, 'pending_reason'?: mixed, 'pending_value_money'?: mixed, 'removal_status'?: mixed, 'removed_count'?: mixed, 'send_webhook_events'?: mixed, 'started_at'?: mixed, 'status'?: mixed, 'supported_actions'?: mixed, 'total_count'?: mixed, 'updated_at'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportCompletedEventDataPreviousAttributes')); }
    /** RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCanceledAt(): string|null { return $this->get('canceled_at'); }
    public function hasCanceledAt(): bool { return $this->has('canceled_at'); }
    /** The number of entries left unprocessed when the import was canceled or expired. anyOf[1] (Value): integer. The number of entries left unprocessed when the import was canceled or expired. Format: int32. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getCanceledCount(): int|null { return $this->get('canceled_count'); }
    public function hasCanceledCount(): bool { return $this->has('canceled_count'); }
    /** RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCompletedAt(): string|null { return $this->get('completed_at'); }
    public function hasCompletedAt(): bool { return $this->has('completed_at'); }
    /** RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCreatedAt(): string|null { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The number of entries that created a record. anyOf[1] (Value): integer. The number of entries that created a record. Format: int32. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getCreatedCount(): int|null { return $this->get('created_count'); }
    public function hasCreatedCount(): bool { return $this->has('created_count'); }
    /** The number of entries that matched an existing record. anyOf[1] (Value): integer. The number of entries that matched an existing record. Format: int32. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getExistingCount(): int|null { return $this->get('existing_count'); }
    public function hasExistingCount(): bool { return $this->has('existing_count'); }
    /** When the draft or approval wait expires. Present while draft or pending with approval_required. anyOf[1] (Value): string. When the draft or approval wait expires. Present while draft or pending with approval_required. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getExpiresAt(): string|null { return $this->get('expires_at'); }
    public function hasExpiresAt(): bool { return $this->has('expires_at'); }
    /** The number of entries the caller rejected or Flint could not validate or process. anyOf[1] (Value): integer. The number of entries the caller rejected or Flint could not validate or process. Format: int32. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getFailedCount(): int|null { return $this->get('failed_count'); }
    public function hasFailedCount(): bool { return $this->has('failed_count'); }
    /** Unique identifier for this import, prefixed `imp_`. anyOf[1] (Value): string. Unique identifier for this import, prefixed `imp_`. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getImportId(): string|null { return $this->get('import_id'); }
    public function hasImportId(): bool { return $this->has('import_id'); }
    /** The type of records this import creates. Value enum: "customers", "products", "gift_cards". anyOf[1] (Value): string. The type of records this import creates. Value enum: "customers", "products", "gift_cards". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getImportType(): string|null { return $this->get('import_type'); }
    public function hasImportType(): bool { return $this->has('import_type'); }
    /** The number of records kept in the current or most recent removal run. Zero until removal runs. anyOf[1] (Value): integer. The number of records kept in the current or most recent removal run. Zero until removal runs. Format: int32. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getKeptCount(): int|null { return $this->get('kept_count'); }
    public function hasKeptCount(): bool { return $this->has('kept_count'); }
    /** The label supplied when this import was created. Null when the caller omitted the label. anyOf[1] (Value): string. The label supplied when this import was created. Null when the caller omitted the label. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getName(): string|null { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** The number of entries waiting to be processed. anyOf[1] (Value): integer. The number of entries waiting to be processed. Format: int32. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getPendingCount(): int|null { return $this->get('pending_count'); }
    public function hasPendingCount(): bool { return $this->has('pending_count'); }
    /** Why this import is waiting. Present only while pending. Value enum: "queued", "approval_required". anyOf[1] (Value): string. Why this import is waiting. Present only while pending. Value enum: "queued", "approval_required". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getPendingReason(): string|null { return $this->get('pending_reason'); }
    public function hasPendingReason(): bool { return $this->has('pending_reason'); }
    /** The value of entries still pending. Present on gift card imports. anyOf[1] (Value): {@see MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributes|null
     */
    public function getPendingValueMoney(): MoneyValuePreviousAttributes|null { return $this->get('pending_value_money'); }
    public function hasPendingValueMoney(): bool { return $this->has('pending_value_money'); }
    /** The state of record removal. Null when removal has not been requested. Value enum: "processing", "completed", null. anyOf[1] (Value): string. The state of record removal. Null when removal has not been requested. Value enum: "processing", "completed", null. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getRemovalStatus(): string|null { return $this->get('removal_status'); }
    public function hasRemovalStatus(): bool { return $this->has('removal_status'); }
    /** The number of records removed across removal runs. Zero until removal runs. anyOf[1] (Value): integer. The number of records removed across removal runs. Zero until removal runs. Format: int32. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getRemovedCount(): int|null { return $this->get('removed_count'); }
    public function hasRemovedCount(): bool { return $this->has('removed_count'); }
    /** Whether Flint sends ordinary events for records created or removed by this import. anyOf[1] (Value): boolean. Whether Flint sends ordinary events for records created or removed by this import. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getSendWebhookEvents(): bool|null { return $this->get('send_webhook_events'); }
    public function hasSendWebhookEvents(): bool { return $this->has('send_webhook_events'); }
    /** RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getStartedAt(): string|null { return $this->get('started_at'); }
    public function hasStartedAt(): bool { return $this->has('started_at'); }
    /** The current state of the import. Value enum: "draft", "pending", "processing", "completed", "canceled", "expired". anyOf[1] (Value): string. The current state of the import. Value enum: "draft", "pending", "processing", "completed", "canceled", "expired". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getStatus(): string|null { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Actions the current import can take. [] enum: "cancel", "remove_records", "start". anyOf[1] (Value): Array of string. Actions the current import can take. [] enum: "cancel", "remove_records", "start". anyOf[1][] (Value): string.  Value enum: "cancel", "remove_records", "start". anyOf[2] (Value): null.
     * @return list<string>|null
     */
    public function getSupportedActions(): array|null { return $this->get('supported_actions'); }
    public function hasSupportedActions(): bool { return $this->has('supported_actions'); }
    /** The number of entries added to this import. anyOf[1] (Value): integer. The number of entries added to this import. Format: int32. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getTotalCount(): int|null { return $this->get('total_count'); }
    public function hasTotalCount(): bool { return $this->has('total_count'); }
    /** RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getUpdatedAt(): string|null { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
}
