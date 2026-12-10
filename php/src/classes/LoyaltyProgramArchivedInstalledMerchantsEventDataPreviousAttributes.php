<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool|null $automatic_enrollment_enabled
 * @property-read string|null $created_at
 * @property-read bool|null $earning_enabled
 * @property-read list<mixed>|null $earning_rules
 * @property-read string|null $loyalty_program_id
 * @property-read array<array-key, string>|null $metadata
 * @property-read string|null $name
 * @property-read LoyaltyPointsNamePreviousAttributes|null $points_name
 * @property-read bool|null $redemption_enabled
 * @property-read string|null $status
 * @property-read string|null $updated_at
 * @property-read int|null $version
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyProgramArchivedInstalledMerchantsEventDataPreviousAttributes extends Model {
    /** @param array{'automatic_enrollment_enabled'?: mixed, 'created_at'?: mixed, 'earning_enabled'?: mixed, 'earning_rules'?: mixed, 'loyalty_program_id'?: mixed, 'metadata'?: mixed, 'name'?: mixed, 'points_name'?: mixed, 'redemption_enabled'?: mixed, 'status'?: mixed, 'updated_at'?: mixed, 'version'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyProgramArchivedInstalledMerchantsEventDataPreviousAttributes')); }
    /** Automatically enrolls an eligible customer on their first paid order. anyOf[1] (Value): boolean. Automatically enrolls an eligible customer on their first paid order. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getAutomaticEnrollmentEnabled(): bool|null { return $this->get('automatic_enrollment_enabled'); }
    public function hasAutomaticEnrollmentEnabled(): bool { return $this->has('automatic_enrollment_enabled'); }
    /** When the resource was created. anyOf[1] (Value): string. When the resource was created. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCreatedAt(): string|null { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Controls new order earning decisions. Existing earned points can still be taken back after refunds. anyOf[1] (Value): boolean. Controls new order earning decisions. Existing earned points can still be taken back after refunds. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getEarningEnabled(): bool|null { return $this->get('earning_enabled'); }
    public function hasEarningEnabled(): bool { return $this->has('earning_enabled'); }
    /** Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. anyOf[1] (Value): Array of {@see LoyaltyEarningRulePreviousAttributes}. Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. maxItems: 20. anyOf[1][] (Value): {@see LoyaltyEarningRulePreviousAttributes}. An earning rule whose type determines what earns points. anyOf[2] (Value): null.
     * @return list<mixed>|null
     */
    public function getEarningRules(): array|null { return $this->get('earning_rules'); }
    public function hasEarningRules(): bool { return $this->has('earning_rules'); }
    /** The program's Flint ID. anyOf[1] (Value): string. The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getLoyaltyProgramId(): string|null { return $this->get('loyalty_program_id'); }
    public function hasLoyaltyProgramId(): bool { return $this->has('loyalty_program_id'); }
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. anyOf[1] (Value): {@see MetadataMapPreviousAttributes}. anyOf[2] (Value): null.
     * @return array<array-key, string>|null
     */
    public function getMetadata(): array|null { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** Name of the program shown to buyers. anyOf[1] (Value): string. Name of the program shown to buyers. minLength: 1. maxLength: 255. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getName(): string|null { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** The singular and plural names of the program's points. anyOf[1] (Value): {@see LoyaltyPointsNamePreviousAttributes}. anyOf[2] (Value): null.
     * @return LoyaltyPointsNamePreviousAttributes|null
     */
    public function getPointsName(): LoyaltyPointsNamePreviousAttributes|null { return $this->get('points_name'); }
    public function hasPointsName(): bool { return $this->has('points_name'); }
    /** Allows new reward applications while the program is active. anyOf[1] (Value): boolean. Allows new reward applications while the program is active. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getRedemptionEnabled(): bool|null { return $this->get('redemption_enabled'); }
    public function hasRedemptionEnabled(): bool { return $this->has('redemption_enabled'); }
    /** Whether the program is active, paused, or archived. Value enum: "active", "inactive", "archived". anyOf[1] (Value): string. Whether the program is active, paused, or archived. Value enum: "active", "inactive", "archived". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getStatus(): string|null { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** When the resource last changed. anyOf[1] (Value): string. When the resource last changed. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getUpdatedAt(): string|null { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** Persisted version of this resource's owned state. Expanded resources and external observations can change independently. anyOf[1] (Value): integer. Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getVersion(): int|null { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
}
