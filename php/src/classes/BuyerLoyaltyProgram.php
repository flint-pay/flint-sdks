<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $created_at
 * @property-read list<BuyerLoyaltyProgramEarningRulesItemSpend|BuyerLoyaltyProgramEarningRulesItemOrder|BuyerLoyaltyProgramEarningRulesItemItem|BuyerLoyaltyProgramEarningRulesItemEnrollment|\stdClass> $earning_rules
 * @property-read string $loyalty_program_id
 * @property-read string $name
 * @property-read LoyaltyPointsName $points_name
 * @property-read string $status
 * @property-read string $updated_at
 * Presence-aware response; omitted optional fields return null. */
final class BuyerLoyaltyProgram extends Model {
    /** @param array{'created_at': string, 'earning_rules': list<mixed>, 'loyalty_program_id': string, 'name': string, 'points_name': mixed, 'status': string, 'updated_at': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BuyerLoyaltyProgram')); }
    /** When the resource was created. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. maxItems: 20. [] (Value): {@see BuyerLoyaltyEarningRule}. The earning rule details visible to buyers.
     * @return list<BuyerLoyaltyProgramEarningRulesItemSpend|BuyerLoyaltyProgramEarningRulesItemOrder|BuyerLoyaltyProgramEarningRulesItemItem|BuyerLoyaltyProgramEarningRulesItemEnrollment|\stdClass>
     */
    public function getEarningRules(): array { return $this->get('earning_rules'); }
    public function hasEarningRules(): bool { return $this->has('earning_rules'); }
    /** The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string
     */
    public function getLoyaltyProgramId(): string { return $this->get('loyalty_program_id'); }
    public function hasLoyaltyProgramId(): bool { return $this->has('loyalty_program_id'); }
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
    /** Whether the program is active or paused. Paused programs have status inactive. Value enum: "active", "inactive".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** When the resource last changed. Format: date-time.
     * @return string
     */
    public function getUpdatedAt(): string { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
}
