<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int $hold_days
 * @property-read int $percent
 * @property-read string $type
 * Presence-aware input; omitted fields throw when accessed. */
final class BalanceReservePolicyRollingInput extends Model {
    /** @param array{'hold_days': int, 'percent': int, 'type': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReservePolicyRollingInput')); }
    /** Number of days each new amount is scheduled to stay in reserve under the rolling policy. Format: int32. minimum: 3. maximum: 180.
     * @return int
     * @throws SdkError When hold_days is omitted; use hasHoldDays() or valueOrDefault().
     */
    public function getHoldDays(): int { return $this->get('hold_days'); }
    public function hasHoldDays(): bool { return $this->has('hold_days'); }
    /** Whole percentage of each eligible payment set aside under the rolling policy. Format: int32. minimum: 1. maximum: 100. multipleOf: 0.0001.
     * @return int
     * @throws SdkError When percent is omitted; use hasPercent() or valueOrDefault().
     */
    public function getPercent(): int { return $this->get('percent'); }
    public function hasPercent(): bool { return $this->has('percent'); }
    /** How the reserve is funded. Value enum: "rolling".
     * @return string
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
