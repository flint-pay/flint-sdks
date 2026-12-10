<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $loyalty_earning_rule_id
 * @property-read string|null $name
 * @property-read int $points
 * @property-read array{'ends_at'?: string|\DateTimeInterface, 'starts_at'?: string|\DateTimeInterface, 'timezone'?: string}|object|null $schedule
 * @property-read string $type
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyEnrollmentEarningRuleUpdateRequestInput extends Model {
    /** @param array{'loyalty_earning_rule_id'?: string, 'name'?: string|null, 'points': int, 'schedule'?: array{'ends_at'?: string|\DateTimeInterface, 'starts_at'?: string|\DateTimeInterface, 'timezone'?: string}|object|null, 'type': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyEnrollmentEarningRuleUpdateRequestInput')); }
    /** The owned rule ID. Omit on update to add a new rule. minLength: 1. pattern: ^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyer_01KEZF7C00DE33BV27G0AAT1KS".
     * @return string
     * @throws SdkError When loyalty_earning_rule_id is omitted; use hasLoyaltyEarningRuleId() or valueOrDefault().
     */
    public function getLoyaltyEarningRuleId(): string { return $this->get('loyalty_earning_rule_id'); }
    public function hasLoyaltyEarningRuleId(): bool { return $this->has('loyalty_earning_rule_id'); }
    /** Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: 1. maxLength: 255.
     * @return string|null
     * @throws SdkError When name is omitted; use hasName() or valueOrDefault().
     */
    public function getName(): string|null { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Number of points earned each time this rule awards points. Format: int64. minimum: 1. maximum: 1000000.
     * @return int
     * @throws SdkError When points is omitted; use hasPoints() or valueOrDefault().
     */
    public function getPoints(): int { return $this->get('points'); }
    public function hasPoints(): bool { return $this->has('points'); }
    /** When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@see LoyaltyEarningScheduleRequestInput}. Replaced as a whole: send every schedule field you want to keep. minProperties: 1. anyOf[2] (Value): null.
     * @return array{'ends_at'?: string|\DateTimeInterface, 'starts_at'?: string|\DateTimeInterface, 'timezone'?: string}|object|null
     * @throws SdkError When schedule is omitted; use hasSchedule() or valueOrDefault().
     */
    public function getSchedule(): mixed { return $this->get('schedule'); }
    public function hasSchedule(): bool { return $this->has('schedule'); }
    /** Selects how the rule earns points. Value enum: "enrollment".
     * @return string
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
