<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int|null $hold_days
 * @property-read int|null $percent
 * @property-read string|null $type
 * Presence-aware input; omitted fields throw when accessed. */
final class BalanceReservePolicyRollingPreviousAttributesInput extends Model {
    /** @param array{'hold_days'?: int|null, 'percent'?: int|null, 'type'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReservePolicyRollingPreviousAttributesInput')); }
    /** Number of days each new amount is scheduled to stay in reserve under the rolling policy. anyOf[1] (Value): integer. Number of days each new amount is scheduled to stay in reserve under the rolling policy. Format: int32. minimum: 3. maximum: 180. anyOf[2] (Value): null.
     * @return int|null
     * @throws SdkError When hold_days is omitted; use hasHoldDays() or valueOrDefault().
     */
    public function getHoldDays(): mixed { return $this->get('hold_days'); }
    public function hasHoldDays(): bool { return $this->has('hold_days'); }
    /** Whole percentage of each eligible payment set aside under the rolling policy. anyOf[1] (Value): integer. Whole percentage of each eligible payment set aside under the rolling policy. Format: int32. minimum: 1. maximum: 100. multipleOf: 0.0001. anyOf[2] (Value): null.
     * @return int|null
     * @throws SdkError When percent is omitted; use hasPercent() or valueOrDefault().
     */
    public function getPercent(): mixed { return $this->get('percent'); }
    public function hasPercent(): bool { return $this->has('percent'); }
    /** How the reserve is funded. Value enum: "rolling". anyOf[1] (Value): string. How the reserve is funded. Value enum: "rolling". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): mixed { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
