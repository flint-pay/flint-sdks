<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $automatic_enrollment_enabled
 * @property-read bool $earning_enabled
 * @property-read list<LoyaltyEarningRuleCreateRequestInput|array<array-key, mixed>|\stdClass> $earning_rules
 * @property-read MetadataRequestInput|array<array-key, mixed>|\stdClass $metadata
 * @property-read string $name
 * @property-read LoyaltyPointsNameRequestInput|array<array-key, mixed>|\stdClass $points_name
 * @property-read bool $redemption_enabled
 * @property-read string $status
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyProgramsCreateParams extends Model {
    /** @param array{'automatic_enrollment_enabled'?: bool, 'earning_enabled'?: bool, 'earning_rules'?: list<LoyaltyEarningRuleCreateRequestInput|array<array-key, mixed>|\stdClass>, 'metadata'?: MetadataRequestInput|array<array-key, mixed>|\stdClass, 'name': string, 'points_name'?: LoyaltyPointsNameRequestInput|array<array-key, mixed>|\stdClass, 'redemption_enabled'?: bool, 'status'?: string, 'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyProgramsCreateParams')); }
    /** Automatically enrolls an eligible customer on their first paid order. Default: true.
     * @return bool
     * @throws SdkError When automatic_enrollment_enabled is omitted; use hasAutomaticEnrollmentEnabled() or valueOrDefault().
     */
    public function getAutomaticEnrollmentEnabled(): bool { return $this->get('automatic_enrollment_enabled'); }
    public function hasAutomaticEnrollmentEnabled(): bool { return $this->has('automatic_enrollment_enabled'); }
    /** Controls new order earning decisions. Existing earned points can still be taken back after refunds. Default: true.
     * @return bool
     * @throws SdkError When earning_enabled is omitted; use hasEarningEnabled() or valueOrDefault().
     */
    public function getEarningEnabled(): bool { return $this->get('earning_enabled'); }
    public function hasEarningEnabled(): bool { return $this->has('earning_enabled'); }
    /** Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. Omit to start with an empty collection. maxItems: 20. [] (Value): {@see LoyaltyEarningRuleCreateRequestInput}. An earning rule whose type determines what earns points.
     * @return list<LoyaltyEarningRuleCreateRequestInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When earning_rules is omitted; use hasEarningRules() or valueOrDefault().
     */
    public function getEarningRules(): array { return $this->get('earning_rules'); }
    public function hasEarningRules(): bool { return $this->has('earning_rules'); }
    /** Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Caller-owned key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. maxProperties: 50.
     * @return MetadataRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When metadata is omitted; use hasMetadata() or valueOrDefault().
     */
    public function getMetadata(): mixed { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** Name of the program shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When name is omitted; use hasName() or valueOrDefault().
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Send the singular and plural names buyers will see. Default: {"plural":"points","singular":"point"}. The two names buyers will see for one point and for multiple points.
     * @return LoyaltyPointsNameRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When points_name is omitted; use hasPointsName() or valueOrDefault().
     */
    public function getPointsName(): mixed { return $this->get('points_name'); }
    public function hasPointsName(): bool { return $this->has('points_name'); }
    /** Allows new reward applications while the program is active. Default: true.
     * @return bool
     * @throws SdkError When redemption_enabled is omitted; use hasRedemptionEnabled() or valueOrDefault().
     */
    public function getRedemptionEnabled(): bool { return $this->get('redemption_enabled'); }
    public function hasRedemptionEnabled(): bool { return $this->has('redemption_enabled'); }
    /** Set active to make the program available or inactive to pause it. Default: "active". Value enum: "active", "inactive".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string
     * @throws SdkError When Flint-Merchant-Id is omitted; use hasFlintMerchantId() or valueOrDefault().
     */
    public function getFlintMerchantId(): string { return $this->get('Flint-Merchant-Id'); }
    public function hasFlintMerchantId(): bool { return $this->has('Flint-Merchant-Id'); }
    /** Mode of the request context, live or test. Optional; it must match the credential's mode. Value enum: "test", "live".
     * @return string
     * @throws SdkError When Flint-Mode is omitted; use hasFlintMode() or valueOrDefault().
     */
    public function getFlintMode(): string { return $this->get('Flint-Mode'); }
    public function hasFlintMode(): bool { return $this->has('Flint-Mode'); }
    /** Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string
     * @throws SdkError When Flint-Sandbox-Id is omitted; use hasFlintSandboxId() or valueOrDefault().
     */
    public function getFlintSandboxId(): string { return $this->get('Flint-Sandbox-Id'); }
    public function hasFlintSandboxId(): bool { return $this->has('Flint-Sandbox-Id'); }
}
