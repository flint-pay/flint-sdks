<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $automatic_enrollment_enabled
 * @property-read string|\DateTimeInterface $created_at
 * @property-read bool $earning_enabled
 * @property-read list<LoyaltyEarningRuleInput|array<array-key, mixed>|\stdClass> $earning_rules
 * @property-read string $loyalty_program_id
 * @property-read MetadataMapInput|array<array-key, mixed>|\stdClass $metadata
 * @property-read string $name
 * @property-read LoyaltyPointsNameInput|array<array-key, mixed>|\stdClass $points_name
 * @property-read bool $redemption_enabled
 * @property-read string $status
 * @property-read string|\DateTimeInterface $updated_at
 * @property-read int $version
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyProgramInput extends Model {
    /** @param array{'automatic_enrollment_enabled': bool, 'created_at': string|\DateTimeInterface, 'earning_enabled': bool, 'earning_rules': list<LoyaltyEarningRuleInput|array<array-key, mixed>|\stdClass>, 'loyalty_program_id': string, 'metadata': MetadataMapInput|array<array-key, mixed>|\stdClass, 'name': string, 'points_name': LoyaltyPointsNameInput|array<array-key, mixed>|\stdClass, 'redemption_enabled': bool, 'status': string, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyProgramInput')); }
    /** Automatically enrolls an eligible customer on their first paid order.
     * @return bool
     * @throws SdkError When automatic_enrollment_enabled is omitted; use hasAutomaticEnrollmentEnabled() or valueOrDefault().
     */
    public function getAutomaticEnrollmentEnabled(): bool { return $this->get('automatic_enrollment_enabled'); }
    public function hasAutomaticEnrollmentEnabled(): bool { return $this->has('automatic_enrollment_enabled'); }
    /** When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_at is omitted; use hasCreatedAt() or valueOrDefault().
     */
    public function getCreatedAt(): string|\DateTimeInterface { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Controls new order earning decisions. Existing earned points can still be taken back after refunds.
     * @return bool
     * @throws SdkError When earning_enabled is omitted; use hasEarningEnabled() or valueOrDefault().
     */
    public function getEarningEnabled(): bool { return $this->get('earning_enabled'); }
    public function hasEarningEnabled(): bool { return $this->has('earning_enabled'); }
    /** Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. maxItems: 20. [] (Value): {@see LoyaltyEarningRuleInput}. An earning rule whose type determines what earns points.
     * @return list<LoyaltyEarningRuleInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When earning_rules is omitted; use hasEarningRules() or valueOrDefault().
     */
    public function getEarningRules(): array { return $this->get('earning_rules'); }
    public function hasEarningRules(): bool { return $this->has('earning_rules'); }
    /** The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * @return string
     * @throws SdkError When loyalty_program_id is omitted; use hasLoyaltyProgramId() or valueOrDefault().
     */
    public function getLoyaltyProgramId(): string { return $this->get('loyalty_program_id'); }
    public function hasLoyaltyProgramId(): bool { return $this->has('loyalty_program_id'); }
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * @return MetadataMapInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When metadata is omitted; use hasMetadata() or valueOrDefault().
     */
    public function getMetadata(): mixed { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** Name of the program shown to buyers. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When name is omitted; use hasName() or valueOrDefault().
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** The singular and plural names of the program's points. The singular and plural names buyers see for program points.
     * @return LoyaltyPointsNameInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When points_name is omitted; use hasPointsName() or valueOrDefault().
     */
    public function getPointsName(): mixed { return $this->get('points_name'); }
    public function hasPointsName(): bool { return $this->has('points_name'); }
    /** Allows new reward applications while the program is active.
     * @return bool
     * @throws SdkError When redemption_enabled is omitted; use hasRedemptionEnabled() or valueOrDefault().
     */
    public function getRedemptionEnabled(): bool { return $this->get('redemption_enabled'); }
    public function hasRedemptionEnabled(): bool { return $this->has('redemption_enabled'); }
    /** Whether the program is active, paused, or archived. Value enum: "active", "inactive", "archived".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** When the resource last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When updated_at is omitted; use hasUpdatedAt() or valueOrDefault().
     */
    public function getUpdatedAt(): string|\DateTimeInterface { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1.
     * @return int
     * @throws SdkError When version is omitted; use hasVersion() or valueOrDefault().
     */
    public function getVersion(): int { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
}
