<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<CustomerImportEntryRequestInput|array<array-key, mixed>|\stdClass> $entries
 * @property-read string $import_type
 * Presence-aware input; omitted fields throw when accessed. */
final class CreateCustomerImportEntriesRequestInput extends Model {
    /** @param array{'entries': list<CustomerImportEntryRequestInput|array<array-key, mixed>|\stdClass>, 'import_type': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateCustomerImportEntriesRequestInput')); }
    /** The customer entries to add in submission order. minItems: 1. maxItems: 1000. [] (Value): {@see CustomerImportEntryRequestInput}. A customer to import or a row the caller rejected.
     * @return list<CustomerImportEntryRequestInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When entries is omitted; use hasEntries() or valueOrDefault().
     */
    public function getEntries(): array { return $this->get('entries'); }
    public function hasEntries(): bool { return $this->has('entries'); }
    /** The type of records in this batch. Must match the import. Value enum: "customers".
     * @return string
     * @throws SdkError When import_type is omitted; use hasImportType() or valueOrDefault().
     */
    public function getImportType(): string { return $this->get('import_type'); }
    public function hasImportType(): bool { return $this->has('import_type'); }
}
