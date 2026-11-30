<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $key
 * @property-read ImportProductRequestInput|array<array-key, mixed>|\stdClass $product
 * @property-read ImportEntryRejectionInput|array<array-key, mixed>|\stdClass $rejection
 * @property-read string $source_reference
 * Presence-aware input; omitted fields throw when accessed. */
final class ProductImportEntryRequestInput extends Model {
    /** @param mixed $values */
    public function __construct(mixed $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ProductImportEntryRequestInput')); }
    /** The source product key. Matching is byte for byte. Keep personal data out of this field. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When key is omitted; use hasKey() or valueOrDefault().
     */
    public function getKey(): string { return $this->get('key'); }
    public function hasKey(): bool { return $this->has('key'); }
    /** The product to create with its variants. A product to create during an import.
     * @return ImportProductRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When product is omitted; use hasProduct() or valueOrDefault().
     */
    public function getProduct(): mixed { return $this->get('product'); }
    public function hasProduct(): bool { return $this->has('product'); }
    /** Why the caller rejected the row before importing it. Why the caller rejected a row before importing it.
     * @return ImportEntryRejectionInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When rejection is omitted; use hasRejection() or valueOrDefault().
     */
    public function getRejection(): mixed { return $this->get('rejection'); }
    public function hasRejection(): bool { return $this->has('rejection'); }
    /** Where the entry came from, such as a range of file lines. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When source_reference is omitted; use hasSourceReference() or valueOrDefault().
     */
    public function getSourceReference(): string { return $this->get('source_reference'); }
    public function hasSourceReference(): bool { return $this->has('source_reference'); }
}
