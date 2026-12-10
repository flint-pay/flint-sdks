<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $loyalty_earning_rule_id
 * @property-read string|null $name
 * @property-read int|null $points
 * @property-read LoyaltyEarningSchedulePreviousAttributesInput|array<array-key, mixed>|\stdClass|null $schedule
 * @property-read string|null $type
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyEnrollmentEarningRulePreviousAttributesInput extends Model {
    /** @param array{'loyalty_earning_rule_id'?: string|null, 'name'?: string|null, 'points'?: int|null, 'schedule'?: LoyaltyEarningSchedulePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'type'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyEnrollmentEarningRulePreviousAttributesInput')); }
    /** The owned rule ID. Omit on update to add a new rule. anyOf[1] (Value): string. The owned rule ID. Omit on update to add a new rule. minLength: 1. pattern: ^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyer_01KEZF7C00DE33BV27G0AAT1KS". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When loyalty_earning_rule_id is omitted; use hasLoyaltyEarningRuleId() or valueOrDefault().
     */
    public function getLoyaltyEarningRuleId(): mixed { return $this->get('loyalty_earning_rule_id'); }
    public function hasLoyaltyEarningRuleId(): bool { return $this->has('loyalty_earning_rule_id'); }
    /** Name shown to buyers. Null when the rule has no name. anyOf[1] (Value): string. Name shown to buyers. Null when the rule has no name. minLength: 1. maxLength: 255. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When name is omitted; use hasName() or valueOrDefault().
     */
    public function getName(): mixed { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Number of points earned each time this rule awards points. anyOf[1] (Value): integer. Number of points earned each time this rule awards points. Format: int64. minimum: 1. maximum: 1000000. anyOf[2] (Value): null.
     * @return int|null
     * @throws SdkError When points is omitted; use hasPoints() or valueOrDefault().
     */
    public function getPoints(): mixed { return $this->get('points'); }
    public function hasPoints(): bool { return $this->has('points'); }
    /** When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@see LoyaltyEarningSchedulePreviousAttributesInput}. anyOf[2] (Value): null.
     * @return LoyaltyEarningSchedulePreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When schedule is omitted; use hasSchedule() or valueOrDefault().
     */
    public function getSchedule(): mixed { return $this->get('schedule'); }
    public function hasSchedule(): bool { return $this->has('schedule'); }
    /** Selects how the rule earns points. Value enum: "enrollment". anyOf[1] (Value): string. Selects how the rule earns points. Value enum: "enrollment". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): mixed { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
