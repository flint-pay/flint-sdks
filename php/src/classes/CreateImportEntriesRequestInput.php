<?php
declare(strict_types=1);
namespace Flint;
/** Presence-aware input; omitted fields throw when accessed. */
final class CreateImportEntriesRequestInput extends Model {
    /** @param array{'entries': list<CustomerImportEntryRequestInput|array<array-key, mixed>|\stdClass>, 'import_type': string}|object|array{'entries': list<ProductImportEntryRequestInput|array<array-key, mixed>|\stdClass>, 'import_type': string}|object|array{'entries': list<GiftCardImportEntryRequestInput|array<array-key, mixed>|\stdClass>, 'import_type': string}|object $values */
    public function __construct(mixed $values, array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateImportEntriesRequestInput')); }
}
