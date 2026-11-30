<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ImportGiftCardRequestInput|array<array-key, mixed>|\stdClass $gift_card
 * @property-read string $key
 * @property-read ImportEntryRejectionInput|array<array-key, mixed>|\stdClass $rejection
 * @property-read string $source_reference
 * Presence-aware input; omitted fields throw when accessed. */
final class GiftCardImportEntryRequestInput extends Model {
    /** @param mixed $values */
    public function __construct(mixed $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('GiftCardImportEntryRequestInput')); }
    /** The gift card and value to import. A gift card with imported value. Send its existing code, a notification to email a new code, or both.
     * @return ImportGiftCardRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When gift_card is omitted; use hasGiftCard() or valueOrDefault().
     */
    public function getGiftCard(): mixed { return $this->get('gift_card'); }
    public function hasGiftCard(): bool { return $this->has('gift_card'); }
    /** The ID of the card in your old system. Matching is byte for byte. Keep the gift card code out of this field. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When key is omitted; use hasKey() or valueOrDefault().
     */
    public function getKey(): string { return $this->get('key'); }
    public function hasKey(): bool { return $this->has('key'); }
    /** Why the caller rejected the row. Keep the gift card code out of this field. Why the caller rejected a row before importing it.
     * @return ImportEntryRejectionInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When rejection is omitted; use hasRejection() or valueOrDefault().
     */
    public function getRejection(): mixed { return $this->get('rejection'); }
    public function hasRejection(): bool { return $this->has('rejection'); }
    /** Where the entry came from, such as a file line. Keep the gift card code out of this field. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When source_reference is omitted; use hasSourceReference() or valueOrDefault().
     */
    public function getSourceReference(): string { return $this->get('source_reference'); }
    public function hasSourceReference(): bool { return $this->has('source_reference'); }
}
