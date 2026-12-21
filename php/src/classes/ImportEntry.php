<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?ImportEntryError $error
 * @property-read string $import_entry_id
 * @property-read string $import_id
 * @property-read string $key
 * @property-read ?string $outcome
 * @property-read int $position
 * @property-read ?string $processed_at
 * @property-read ImportEntryRemoval|null $removal
 * @property-read ?ImportEntryResource $resource
 * @property-read string|null $source_reference
 * @property-read string $status
 * Presence-aware response; omitted optional fields return null. */
final class ImportEntry extends Model {
    /** @param array{'error'?: mixed, 'import_entry_id': string, 'import_id': string, 'key': string, 'outcome'?: string, 'position': int, 'processed_at'?: string, 'removal'?: mixed, 'resource'?: mixed, 'source_reference': string|null, 'status': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportEntry')); }
    /** The error that prevented this entry from succeeding. The error for a failed import entry or a record kept during removal.
     * @return ?ImportEntryError
     */
    public function getError(): ?ImportEntryError { return $this->get('error'); }
    public function hasError(): bool { return $this->has('error'); }
    /** Unique identifier for this import entry, prefixed `impe_`.
     * @return string
     */
    public function getImportEntryId(): string { return $this->get('import_entry_id'); }
    public function hasImportEntryId(): bool { return $this->has('import_entry_id'); }
    /** The import this entry belongs to.
     * @return string
     */
    public function getImportId(): string { return $this->get('import_id'); }
    public function hasImportId(): bool { return $this->has('import_id'); }
    /** The source key for this entry.
     * @return string
     */
    public function getKey(): string { return $this->get('key'); }
    public function hasKey(): bool { return $this->has('key'); }
    /** Whether this entry created or matched a record. Present on a successful entry. Value enum: "created", "existing".
     * @return ?string
     */
    public function getOutcome(): ?string { return $this->get('outcome'); }
    public function hasOutcome(): bool { return $this->has('outcome'); }
    /** The zero-based submission order within the import. Format: int32.
     * @return int
     */
    public function getPosition(): int { return $this->get('position'); }
    public function hasPosition(): bool { return $this->has('position'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return ?string
     */
    public function getProcessedAt(): ?string { return $this->get('processed_at'); }
    public function hasProcessedAt(): bool { return $this->has('processed_at'); }
    /** The record removal result. Null when Flint has yet to check the entry. anyOf[1] (Value): {@see ImportEntryRemoval}. The result of checking a record for removal. anyOf[2] (Value): null.
     * @return ImportEntryRemoval|null
     */
    public function getRemoval(): ImportEntryRemoval|null { return $this->get('removal'); }
    public function hasRemoval(): bool { return $this->has('removal'); }
    /** The record this entry created or matched. Can also be present when a product was created but its opening stock failed. A reference to the record associated with an import entry.
     * @return ?ImportEntryResource
     */
    public function getResource(): ?ImportEntryResource { return $this->get('resource'); }
    public function hasResource(): bool { return $this->has('resource'); }
    /** The supplied reference to the source row. Null when the caller omitted the reference.
     * @return string|null
     */
    public function getSourceReference(): string|null { return $this->get('source_reference'); }
    public function hasSourceReference(): bool { return $this->has('source_reference'); }
    /** The current state of the entry. Value enum: "pending", "succeeded", "failed", "canceled".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
