<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read array{'amount': string, 'currency': string}|object $amount_money
 * @property-read int $hold_days
 * @property-read int $percent
 * @property-read string|\DateTimeInterface $release_at
 * @property-read string $type
 * Presence-aware input; omitted fields throw when accessed. */
final class BalanceReservePolicyInput extends Model {
    /** @param array{'amount_money': array{'amount': string, 'currency': string}|object, 'release_at': string|\DateTimeInterface, 'type': string}|object|array{'hold_days': int, 'percent': int, 'type': string}|object $values */
    public function __construct(mixed $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReservePolicyInput')); }
    /** The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code. amount (Required): integer string. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 1. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 0. currency (Required): string. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * @return array{'amount': string, 'currency': string}|object
     * @throws SdkError When amount_money is omitted; use hasAmountMoney() or valueOrDefault().
     */
    public function getAmountMoney(): array|object { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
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
    /** The fixed policy's scheduled release instant in UTC. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When release_at is omitted; use hasReleaseAt() or valueOrDefault().
     */
    public function getReleaseAt(): string|\DateTimeInterface { return $this->get('release_at'); }
    public function hasReleaseAt(): bool { return $this->has('release_at'); }
    /** How the reserve is funded. Value enum: "fixed", "rolling".
     * @return string
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
