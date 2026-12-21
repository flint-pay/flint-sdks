<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read array{'amount'?: string|null, 'currency'?: string|null, ...}|object|null $amount_money
 * @property-read string|\DateTimeInterface|null $release_at
 * @property-read string|null $type
 * Presence-aware input; omitted fields throw when accessed. */
final class BalanceReservePolicyFixedPreviousAttributesInput extends Model {
    /** @param array{'amount_money'?: array{'amount'?: string|null, 'currency'?: string|null, ...}|object|null, 'release_at'?: string|\DateTimeInterface|null, 'type'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReservePolicyFixedPreviousAttributesInput')); }
    /** The positive amount specified by the fixed reserve policy. anyOf[1] (Value): object and {@see MoneyValuePreviousAttributesInput}. anyOf[1].amount (Optional): (integer string or null). Amount in the currency's minor unit, such as cents for USD. anyOf[1].amount.anyOf[1] (Value): integer string. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 1. anyOf[1].amount.anyOf[2] (Value): null. anyOf[1].amount.anyOf[1] (Value): integer string. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 0. anyOf[1].currency (Optional): string or null. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. anyOf[1].currency.anyOf[1] (Value): string. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. anyOf[1].currency.anyOf[2] (Value): null. anyOf[2] (Value): null.
     * @return array{'amount'?: string|null, 'currency'?: string|null, ...}|object|null
     * @throws SdkError When amount_money is omitted; use hasAmountMoney() or valueOrDefault().
     */
    public function getAmountMoney(): mixed { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** The fixed policy's scheduled release instant in UTC. anyOf[1] (Value): string. The fixed policy's scheduled release instant in UTC. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     * @return string|\DateTimeInterface|null
     * @throws SdkError When release_at is omitted; use hasReleaseAt() or valueOrDefault().
     */
    public function getReleaseAt(): mixed { return $this->get('release_at'); }
    public function hasReleaseAt(): bool { return $this->has('release_at'); }
    /** How the reserve is funded. Value enum: "fixed". anyOf[1] (Value): string. How the reserve is funded. Value enum: "fixed". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): mixed { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
