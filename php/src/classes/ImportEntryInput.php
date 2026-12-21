<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ImportEntryErrorInput|array<array-key, mixed>|\stdClass $error
 * @property-read string $import_entry_id
 * @property-read string $import_id
 * @property-read string $key
 * @property-read string $outcome
 * @property-read int $position
 * @property-read string|\DateTimeInterface $processed_at
 * @property-read array{'error'?: ImportEntryErrorInput|array<array-key, mixed>|\stdClass, 'reason'?: string, 'status': string, ...}|object|null $removal
 * @property-read ImportEntryResourceInput|array<array-key, mixed>|\stdClass $resource
 * @property-read string|null $source_reference
 * @property-read string $status
 * Presence-aware input; omitted fields throw when accessed. */
final class ImportEntryInput extends Model {
    /** @param array{'error'?: ImportEntryErrorInput|array<array-key, mixed>|\stdClass, 'import_entry_id': string, 'import_id': string, 'key': string, 'outcome'?: string, 'position': int, 'processed_at'?: string|\DateTimeInterface, 'removal'?: array{'error'?: ImportEntryErrorInput|array<array-key, mixed>|\stdClass, 'reason'?: string, 'status': string, ...}|object|null, 'resource'?: ImportEntryResourceInput|array<array-key, mixed>|\stdClass, 'source_reference': string|null, 'status': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportEntryInput')); }
    /** The error that prevented this entry from succeeding. The error for a failed import entry or a record kept during removal.
     * @return ImportEntryErrorInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When error is omitted; use hasError() or valueOrDefault().
     */
    public function getError(): mixed { return $this->get('error'); }
    public function hasError(): bool { return $this->has('error'); }
    /** Unique identifier for this import entry, prefixed `impe_`. Example: "impe_01KEZF7C00RQTJJBZWQ3XH0FAP".
     * @return string
     * @throws SdkError When import_entry_id is omitted; use hasImportEntryId() or valueOrDefault().
     */
    public function getImportEntryId(): string { return $this->get('import_entry_id'); }
    public function hasImportEntryId(): bool { return $this->has('import_entry_id'); }
    /** The import this entry belongs to. Example: "imp_01KEZF7C001SNC628JC5FXZ3KT".
     * @return string
     * @throws SdkError When import_id is omitted; use hasImportId() or valueOrDefault().
     */
    public function getImportId(): string { return $this->get('import_id'); }
    public function hasImportId(): bool { return $this->has('import_id'); }
    /** The source key for this entry.
     * @return string
     * @throws SdkError When key is omitted; use hasKey() or valueOrDefault().
     */
    public function getKey(): string { return $this->get('key'); }
    public function hasKey(): bool { return $this->has('key'); }
    /** Whether this entry created or matched a record. Present on a successful entry. Value enum: "created", "existing".
     * @return string
     * @throws SdkError When outcome is omitted; use hasOutcome() or valueOrDefault().
     */
    public function getOutcome(): string { return $this->get('outcome'); }
    public function hasOutcome(): bool { return $this->has('outcome'); }
    /** The zero-based submission order within the import. Format: int32.
     * @return int
     * @throws SdkError When position is omitted; use hasPosition() or valueOrDefault().
     */
    public function getPosition(): int { return $this->get('position'); }
    public function hasPosition(): bool { return $this->has('position'); }
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When processed_at is omitted; use hasProcessedAt() or valueOrDefault().
     */
    public function getProcessedAt(): string|\DateTimeInterface { return $this->get('processed_at'); }
    public function hasProcessedAt(): bool { return $this->has('processed_at'); }
    /** The record removal result. Null when Flint has yet to check the entry. anyOf[1] (Value): {@see ImportEntryRemovalInput}. The result of checking a record for removal. anyOf[2] (Value): null.
     * @return array{'error'?: ImportEntryErrorInput|array<array-key, mixed>|\stdClass, 'reason'?: string, 'status': string, ...}|object|null
     * @throws SdkError When removal is omitted; use hasRemoval() or valueOrDefault().
     */
    public function getRemoval(): mixed { return $this->get('removal'); }
    public function hasRemoval(): bool { return $this->has('removal'); }
    /** The record this entry created or matched. Can also be present when a product was created but its opening stock failed. A reference to the record associated with an import entry.
     * @return ImportEntryResourceInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When resource is omitted; use hasResource() or valueOrDefault().
     */
    public function getResource(): mixed { return $this->get('resource'); }
    public function hasResource(): bool { return $this->has('resource'); }
    /** The supplied reference to the source row. Null when the caller omitted the reference.
     * @return string|null
     * @throws SdkError When source_reference is omitted; use hasSourceReference() or valueOrDefault().
     */
    public function getSourceReference(): string|null { return $this->get('source_reference'); }
    public function hasSourceReference(): bool { return $this->has('source_reference'); }
    /** The current state of the entry. Value enum: "pending", "succeeded", "failed", "canceled".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
