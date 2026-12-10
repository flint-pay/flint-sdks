<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|\DateTimeInterface $created_at
 * @property-read list<BuyerLoyaltyEarningRuleInput|array<array-key, mixed>|\stdClass> $earning_rules
 * @property-read string $loyalty_program_id
 * @property-read string $name
 * @property-read LoyaltyPointsNameInput|array<array-key, mixed>|\stdClass $points_name
 * @property-read string $status
 * @property-read string|\DateTimeInterface $updated_at
 * Presence-aware input; omitted fields throw when accessed. */
final class BuyerLoyaltyProgramInput extends Model {
    /** @param array{'created_at': string|\DateTimeInterface, 'earning_rules': list<BuyerLoyaltyEarningRuleInput|array<array-key, mixed>|\stdClass>, 'loyalty_program_id': string, 'name': string, 'points_name': LoyaltyPointsNameInput|array<array-key, mixed>|\stdClass, 'status': string, 'updated_at': string|\DateTimeInterface, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BuyerLoyaltyProgramInput')); }
    /** When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_at is omitted; use hasCreatedAt() or valueOrDefault().
     */
    public function getCreatedAt(): string|\DateTimeInterface { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. maxItems: 20. [] (Value): {@see BuyerLoyaltyEarningRuleInput}. The earning rule details visible to buyers.
     * @return list<BuyerLoyaltyEarningRuleInput|array<array-key, mixed>|\stdClass>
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
    /** Whether the program is active or paused. Paused programs have status inactive. Value enum: "active", "inactive".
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
}
