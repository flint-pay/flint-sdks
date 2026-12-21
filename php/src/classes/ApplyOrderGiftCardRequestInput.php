<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $code
 * @property-read int $expected_version
 * @property-read string $gift_card_id
 * @property-read string $store_credit_id
 * Presence-aware input; omitted fields throw when accessed. */
final class ApplyOrderGiftCardRequestInput extends Model {
    /** @param mixed $values */
    public function __construct(mixed $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ApplyOrderGiftCardRequestInput')); }
    /** The gift card's code. Case, spaces and hyphens are ignored. minLength: 1. maxLength: 64.
     * @return string
     * @throws SdkError When code is omitted; use hasCode() or valueOrDefault().
     */
    public function getCode(): string { return $this->get('code'); }
    public function hasCode(): bool { return $this->has('code'); }
    /** Optional order version from the last order read. The mutation fails if the order changed. Format: int64. minimum: 1.
     * @return int
     * @throws SdkError When expected_version is omitted; use hasExpectedVersion() or valueOrDefault().
     */
    public function getExpectedVersion(): int { return $this->get('expected_version'); }
    public function hasExpectedVersion(): bool { return $this->has('expected_version'); }
    /** ID of a card in available_store_credit. Use the headless checkout token for the customer you attached to the order, or the credential issued by checkout email confirmation. Send either this field or code. minLength: 1. pattern: ^gc_[0-9A-HJKMNP-TV-Z]{26}$. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
     * @return string
     * @throws SdkError When gift_card_id is omitted; use hasGiftCardId() or valueOrDefault().
     */
    public function getGiftCardId(): string { return $this->get('gift_card_id'); }
    public function hasGiftCardId(): bool { return $this->has('gift_card_id'); }
    /** ID of a card in available_store_credit. Use the headless checkout token for the customer you attached to the order, or the credential issued by checkout email confirmation. Send either this field or code. minLength: 1. pattern: ^gc_[0-9A-HJKMNP-TV-Z]{26}$. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG".
     * @return string
     * @throws SdkError When store_credit_id is omitted; use hasStoreCreditId() or valueOrDefault().
     */
    public function getStoreCreditId(): string { return $this->get('store_credit_id'); }
    public function hasStoreCreditId(): bool { return $this->has('store_credit_id'); }
}
