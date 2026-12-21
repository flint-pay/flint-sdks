<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?string $canceled_at
 * @property-read int $canceled_count
 * @property-read ?string $completed_at
 * @property-read string $created_at
 * @property-read int $created_count
 * @property-read int $existing_count
 * @property-read ?string $expires_at
 * @property-read int $failed_count
 * @property-read string $import_id
 * @property-read string $import_type
 * @property-read ?int $kept_count
 * @property-read string|null $name
 * @property-read int $pending_count
 * @property-read ?string $pending_reason
 * @property-read ?MoneyValue $pending_value_money
 * @property-read string|null $removal_status
 * @property-read ?int $removed_count
 * @property-read bool $send_webhook_events
 * @property-read ?string $started_at
 * @property-read string $status
 * @property-read list<string> $supported_actions
 * @property-read int $total_count
 * @property-read string $updated_at
 * Presence-aware response; omitted optional fields return null. */
final class ImportCompletedEventDataObject extends Model {
    /** @param array{'canceled_at'?: string, 'canceled_count': int, 'completed_at'?: string, 'created_at': string, 'created_count': int, 'existing_count': int, 'expires_at'?: string, 'failed_count': int, 'import_id': string, 'import_type': string, 'kept_count'?: int, 'name': string|null, 'pending_count': int, 'pending_reason'?: string, 'pending_value_money'?: mixed, 'removal_status'?: string|null, 'removed_count'?: int, 'send_webhook_events': bool, 'started_at'?: string, 'status': string, 'supported_actions': list<string>, 'total_count': int, 'updated_at': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportCompletedEventDataObject')); }
    /** RFC3339 timestamp. Format: date-time.
     * @return ?string
     */
    public function getCanceledAt(): ?string { return $this->get('canceled_at'); }
    public function hasCanceledAt(): bool { return $this->has('canceled_at'); }
    /** The number of entries left unprocessed when the import was canceled or expired. Format: int32.
     * @return int
     */
    public function getCanceledCount(): int { return $this->get('canceled_count'); }
    public function hasCanceledCount(): bool { return $this->has('canceled_count'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return ?string
     */
    public function getCompletedAt(): ?string { return $this->get('completed_at'); }
    public function hasCompletedAt(): bool { return $this->has('completed_at'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The number of entries that created a record. Format: int32.
     * @return int
     */
    public function getCreatedCount(): int { return $this->get('created_count'); }
    public function hasCreatedCount(): bool { return $this->has('created_count'); }
    /** The number of entries that matched an existing record. Format: int32.
     * @return int
     */
    public function getExistingCount(): int { return $this->get('existing_count'); }
    public function hasExistingCount(): bool { return $this->has('existing_count'); }
    /** When the draft or approval wait expires. Present while draft or pending with approval_required. Format: date-time.
     * @return ?string
     */
    public function getExpiresAt(): ?string { return $this->get('expires_at'); }
    public function hasExpiresAt(): bool { return $this->has('expires_at'); }
    /** The number of entries the caller rejected or Flint could not validate or process. Format: int32.
     * @return int
     */
    public function getFailedCount(): int { return $this->get('failed_count'); }
    public function hasFailedCount(): bool { return $this->has('failed_count'); }
    /** Unique identifier for this import, prefixed `imp_`.
     * @return string
     */
    public function getImportId(): string { return $this->get('import_id'); }
    public function hasImportId(): bool { return $this->has('import_id'); }
    /** The type of records this import creates. Value enum: "customers", "products", "gift_cards".
     * @return string
     */
    public function getImportType(): string { return $this->get('import_type'); }
    public function hasImportType(): bool { return $this->has('import_type'); }
    /** The number of records kept in the current or most recent removal run. Zero until removal runs. Format: int32.
     * @return ?int
     */
    public function getKeptCount(): ?int { return $this->get('kept_count'); }
    public function hasKeptCount(): bool { return $this->has('kept_count'); }
    /** The label supplied when this import was created. Null when the caller omitted the label.
     * @return string|null
     */
    public function getName(): string|null { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** The number of entries waiting to be processed. Format: int32.
     * @return int
     */
    public function getPendingCount(): int { return $this->get('pending_count'); }
    public function hasPendingCount(): bool { return $this->has('pending_count'); }
    /** Why this import is waiting. Present only while pending. Value enum: "queued", "approval_required".
     * @return ?string
     */
    public function getPendingReason(): ?string { return $this->get('pending_reason'); }
    public function hasPendingReason(): bool { return $this->has('pending_reason'); }
    /** The value of entries still pending. Present on gift card imports. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getPendingValueMoney(): ?MoneyValue { return $this->get('pending_value_money'); }
    public function hasPendingValueMoney(): bool { return $this->has('pending_value_money'); }
    /** The state of record removal. Null when removal has not been requested. Value enum: "processing", "completed", null.
     * @return string|null
     */
    public function getRemovalStatus(): string|null { return $this->get('removal_status'); }
    public function hasRemovalStatus(): bool { return $this->has('removal_status'); }
    /** The number of records removed across removal runs. Zero until removal runs. Format: int32.
     * @return ?int
     */
    public function getRemovedCount(): ?int { return $this->get('removed_count'); }
    public function hasRemovedCount(): bool { return $this->has('removed_count'); }
    /** Whether Flint sends ordinary events for records created or removed by this import.
     * @return bool
     */
    public function getSendWebhookEvents(): bool { return $this->get('send_webhook_events'); }
    public function hasSendWebhookEvents(): bool { return $this->has('send_webhook_events'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return ?string
     */
    public function getStartedAt(): ?string { return $this->get('started_at'); }
    public function hasStartedAt(): bool { return $this->has('started_at'); }
    /** The current state of the import. Value enum: "draft", "pending", "processing", "completed", "canceled", "expired".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Actions the current import can take. [] enum: "cancel", "remove_records", "start". [] (Value): string.  Value enum: "cancel", "remove_records", "start".
     * @return list<string>
     */
    public function getSupportedActions(): array { return $this->get('supported_actions'); }
    public function hasSupportedActions(): bool { return $this->has('supported_actions'); }
    /** The number of entries added to this import. Format: int32.
     * @return int
     */
    public function getTotalCount(): int { return $this->get('total_count'); }
    public function hasTotalCount(): bool { return $this->has('total_count'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getUpdatedAt(): string { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
}
