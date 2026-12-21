<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?BalanceReservePolicyRollingAmountMoney $amount_money
 * @property-read int $hold_days
 * @property-read int $percent
 * @property-read ?string $release_at
 * @property-read string $type
 * Presence-aware response; omitted optional fields return null. */
final class BalanceReservePolicyRolling extends Model {
    /** @param array{'amount_money'?: object{'amount': string, 'currency': string}, 'hold_days': int, 'percent': int, 'release_at'?: string, 'type': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReservePolicyRolling')); }
    /** The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?BalanceReservePolicyRollingAmountMoney
     */
    public function getAmountMoney(): ?BalanceReservePolicyRollingAmountMoney { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** Number of days each new amount is scheduled to stay in reserve under the rolling policy. Format: int32. minimum: 3. maximum: 180.
     * @return int
     */
    public function getHoldDays(): int { return $this->get('hold_days'); }
    public function hasHoldDays(): bool { return $this->has('hold_days'); }
    /** Whole percentage of each eligible payment set aside under the rolling policy. Format: int32. minimum: 1. maximum: 100. multipleOf: 0.0001.
     * @return int
     */
    public function getPercent(): int { return $this->get('percent'); }
    public function hasPercent(): bool { return $this->has('percent'); }
    /** The fixed policy's scheduled release instant in UTC. Format: date-time.
     * @return ?string
     */
    public function getReleaseAt(): ?string { return $this->get('release_at'); }
    public function hasReleaseAt(): bool { return $this->has('release_at'); }
    /** How the reserve is funded. Value enum: "rolling".
     * @return string
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
