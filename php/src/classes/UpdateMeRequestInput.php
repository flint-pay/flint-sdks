<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $default_payment_method_id
 * @property-read int $expected_version
 * @property-read MarketingConsentWithdrawalRequestInput|array<array-key, mixed>|\stdClass $marketing_consent
 * @property-read string|null $name
 * @property-read string|null $phone
 * Presence-aware input; omitted fields throw when accessed. */
final class UpdateMeRequestInput extends Model {
    /** @param array{'default_payment_method_id'?: string|null, 'expected_version'?: int, 'marketing_consent'?: MarketingConsentWithdrawalRequestInput|array<array-key, mixed>|\stdClass, 'name'?: string|null, 'phone'?: string|null}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('UpdateMeRequestInput')); }
    /** The active off_session payment method to use by default. Omit to leave unchanged; null clears it. minLength: 1. Example: "pm_01KEZF7C0034B248TXXE4NXYFZ".
     * @return string|null
     * @throws SdkError When default_payment_method_id is omitted; use hasDefaultPaymentMethodId() or valueOrDefault().
     */
    public function getDefaultPaymentMethodId(): string|null { return $this->get('default_payment_method_id'); }
    public function hasDefaultPaymentMethodId(): bool { return $this->has('default_payment_method_id'); }
    /** The customer version you read. A different version refuses the update. Format: uint64. minimum: 1.
     * @return int
     * @throws SdkError When expected_version is omitted; use hasExpectedVersion() or valueOrDefault().
     */
    public function getExpectedVersion(): int { return $this->get('expected_version'); }
    public function hasExpectedVersion(): bool { return $this->has('expected_version'); }
    /** Replaced as a whole: send every field you want to keep. Send status withdrawn to stop marketing email from this merchant. A withdrawal keeps the original grant evidence. Records or withdraws consent for marketing email.
     * @return MarketingConsentWithdrawalRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When marketing_consent is omitted; use hasMarketingConsent() or valueOrDefault().
     */
    public function getMarketingConsent(): mixed { return $this->get('marketing_consent'); }
    public function hasMarketingConsent(): bool { return $this->has('marketing_consent'); }
    /** Customer name, up to 255 characters (Unicode code points) after trimming surrounding whitespace. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Joiners and left-to-right and right-to-left marks are allowed. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * @return string|null
     * @throws SdkError When name is omitted; use hasName() or valueOrDefault().
     */
    public function getName(): string|null { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** E.164 phone number. Send null to remove it. minLength: 1.
     * @return string|null
     * @throws SdkError When phone is omitted; use hasPhone() or valueOrDefault().
     */
    public function getPhone(): string|null { return $this->get('phone'); }
    public function hasPhone(): bool { return $this->has('phone'); }
}
