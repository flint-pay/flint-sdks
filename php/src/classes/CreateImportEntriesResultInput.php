<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ImportInput|array<array-key, mixed>|\stdClass $import
 * @property-read list<ImportEntryInput|array<array-key, mixed>|\stdClass> $import_entries
 * Presence-aware input; omitted fields throw when accessed. */
final class CreateImportEntriesResultInput extends Model {
    /** @param array{'import': ImportInput|array<array-key, mixed>|\stdClass, 'import_entries': list<ImportEntryInput|array<array-key, mixed>|\stdClass>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateImportEntriesResultInput')); }
    /** The import after adding the batch. A job that creates records from staged entries.
     * @return ImportInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When import is omitted; use hasImport() or valueOrDefault().
     */
    public function getImport(): mixed { return $this->get('import'); }
    public function hasImport(): bool { return $this->has('import'); }
    /** The entries added by this request in submission order. [] (Value): {@see ImportEntryInput}. The current result for one record submitted to an import.
     * @return list<ImportEntryInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When import_entries is omitted; use hasImportEntries() or valueOrDefault().
     */
    public function getImportEntries(): array { return $this->get('import_entries'); }
    public function hasImportEntries(): bool { return $this->has('import_entries'); }
}
