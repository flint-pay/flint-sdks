<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read array{'amount'?: string|null, 'currency'?: string|null, ...}|object|null $amount_money
 * @property-read int|null $hold_days
 * @property-read int|null $percent
 * @property-read string|\DateTimeInterface|null $release_at
 * @property-read string|null $type
 * Presence-aware input; omitted fields throw when accessed. */
final class BalanceReservePolicyPreviousAttributesInput extends Model {
    /** @param BalanceReservePolicyFixedPreviousAttributesInput|array<array-key, mixed>|\stdClass|BalanceReservePolicyRollingPreviousAttributesInput|array<array-key, mixed>|\stdClass $values */
    public function __construct(mixed $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReservePolicyPreviousAttributesInput')); }
    /** The positive amount specified by the fixed reserve policy. anyOf[1] (Value): object and {@see MoneyValuePreviousAttributesInput}. anyOf[1].amount (Optional): (integer string or null). Amount in the currency's minor unit, such as cents for USD. anyOf[1].amount.anyOf[1] (Value): integer string. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 1. anyOf[1].amount.anyOf[2] (Value): null. anyOf[1].amount.anyOf[1] (Value): integer string. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 0. anyOf[1].currency (Optional): string or null. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. anyOf[1].currency.anyOf[1] (Value): string. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. anyOf[1].currency.anyOf[2] (Value): null. anyOf[2] (Value): null.
     * @return array{'amount'?: string|null, 'currency'?: string|null, ...}|object|null
     * @throws SdkError When amount_money is omitted; use hasAmountMoney() or valueOrDefault().
     */
    public function getAmountMoney(): mixed { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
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
    /** The fixed policy's scheduled release instant in UTC. anyOf[1] (Value): string. The fixed policy's scheduled release instant in UTC. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     * @return string|\DateTimeInterface|null
     * @throws SdkError When release_at is omitted; use hasReleaseAt() or valueOrDefault().
     */
    public function getReleaseAt(): mixed { return $this->get('release_at'); }
    public function hasReleaseAt(): bool { return $this->has('release_at'); }
    /** How the reserve is funded. Value enum: "fixed", "rolling". anyOf[1] (Value): string. How the reserve is funded. Value enum: "fixed", "rolling". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): mixed { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
