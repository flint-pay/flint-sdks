<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read list<GiftCardImportEntryRequestInput|array<array-key, mixed>|\stdClass> $entries
 * @property-read string $import_type
 * Presence-aware input; omitted fields throw when accessed. */
final class CreateGiftCardImportEntriesRequestInput extends Model {
    /** @param array{'entries': list<GiftCardImportEntryRequestInput|array<array-key, mixed>|\stdClass>, 'import_type': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateGiftCardImportEntriesRequestInput')); }
    /** The gift card entries to add in submission order. minItems: 1. maxItems: 1000. [] (Value): {@see GiftCardImportEntryRequestInput}. A gift card to import or a row the caller rejected.
     * @return list<GiftCardImportEntryRequestInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When entries is omitted; use hasEntries() or valueOrDefault().
     */
    public function getEntries(): array { return $this->get('entries'); }
    public function hasEntries(): bool { return $this->has('entries'); }
    /** The type of records in this batch. Must match the import. Value enum: "gift_cards".
     * @return string
     * @throws SdkError When import_type is omitted; use hasImportType() or valueOrDefault().
     */
    public function getImportType(): string { return $this->get('import_type'); }
    public function hasImportType(): bool { return $this->has('import_type'); }
}
