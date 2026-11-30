<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read Import $import
 * @property-read list<ImportEntry> $import_entries
 * Presence-aware response; omitted optional fields return null. */
final class CreateImportEntriesResult extends Model {
    /** @param array{'import': mixed, 'import_entries': list<mixed>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateImportEntriesResult')); }
    /** The import after adding the batch. A job that creates records from staged entries.
     * @return Import
     */
    public function getImport(): Import { return $this->get('import'); }
    public function hasImport(): bool { return $this->has('import'); }
    /** The entries added by this request in submission order. [] (Value): {@see ImportEntry}. The current result for one record submitted to an import.
     * @return list<ImportEntry>
     */
    public function getImportEntries(): array { return $this->get('import_entries'); }
    public function hasImportEntries(): bool { return $this->has('import_entries'); }
}
