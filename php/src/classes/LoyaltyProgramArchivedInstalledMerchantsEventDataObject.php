<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $automatic_enrollment_enabled
 * @property-read string $created_at
 * @property-read bool $earning_enabled
 * @property-read list<LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemSpend|LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemOrder|LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemItem|LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemEnrollment|\stdClass> $earning_rules
 * @property-read string $loyalty_program_id
 * @property-read array<array-key, string> $metadata
 * @property-read string $name
 * @property-read LoyaltyPointsName $points_name
 * @property-read bool $redemption_enabled
 * @property-read string $status
 * @property-read string $updated_at
 * @property-read int $version
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyProgramArchivedInstalledMerchantsEventDataObject extends Model {
    /** @param array{'automatic_enrollment_enabled': bool, 'created_at': string, 'earning_enabled': bool, 'earning_rules': list<mixed>, 'loyalty_program_id': string, 'metadata': mixed, 'name': string, 'points_name': mixed, 'redemption_enabled': bool, 'status': string, 'updated_at': string, 'version': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyProgramArchivedInstalledMerchantsEventDataObject')); }
    /** Automatically enrolls an eligible customer on their first paid order.
     * @return bool
     */
    public function getAutomaticEnrollmentEnabled(): bool { return $this->get('automatic_enrollment_enabled'); }
    public function hasAutomaticEnrollmentEnabled(): bool { return $this->has('automatic_enrollment_enabled'); }
    /** When the resource was created. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Controls new order earning decisions. Existing earned points can still be taken back after refunds.
     * @return bool
     */
    public function getEarningEnabled(): bool { return $this->get('earning_enabled'); }
    public function hasEarningEnabled(): bool { return $this->has('earning_enabled'); }
    /** Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. maxItems: 20. [] (Value): {@see LoyaltyEarningRule}. An earning rule whose type determines what earns points.
     * @return list<LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemSpend|LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemOrder|LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemItem|LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemEnrollment|\stdClass>
     */
    public function getEarningRules(): array { return $this->get('earning_rules'); }
    public function hasEarningRules(): bool { return $this->has('earning_rules'); }
    /** The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string
     */
    public function getLoyaltyProgramId(): string { return $this->get('loyalty_program_id'); }
    public function hasLoyaltyProgramId(): bool { return $this->has('loyalty_program_id'); }
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * @return array<array-key, string>
     */
    public function getMetadata(): array { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** Name of the program shown to buyers. minLength: 1. maxLength: 255.
     * @return string
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** The singular and plural names of the program's points. The singular and plural names buyers see for program points.
     * @return LoyaltyPointsName
     */
    public function getPointsName(): LoyaltyPointsName { return $this->get('points_name'); }
    public function hasPointsName(): bool { return $this->has('points_name'); }
    /** Allows new reward applications while the program is active.
     * @return bool
     */
    public function getRedemptionEnabled(): bool { return $this->get('redemption_enabled'); }
    public function hasRedemptionEnabled(): bool { return $this->has('redemption_enabled'); }
    /** Whether the program is active, paused, or archived. Value enum: "active", "inactive", "archived".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** When the resource last changed. Format: date-time.
     * @return string
     */
    public function getUpdatedAt(): string { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1.
     * @return int
     */
    public function getVersion(): int { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
}
