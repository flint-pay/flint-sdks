<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|\DateTimeInterface|null $release_at
 * @property-read array{'amount'?: string|null, 'currency'?: string|null, ...}|object|null $scheduled_amount_money
 * Presence-aware input; omitted fields throw when accessed. */
final class BalanceReserveReleasePreviousAttributesInput extends Model {
    /** @param array{'release_at'?: string|\DateTimeInterface|null, 'scheduled_amount_money'?: array{'amount'?: string|null, 'currency'?: string|null, ...}|object|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReserveReleasePreviousAttributesInput')); }
    /** Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. anyOf[1] (Value): string. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     * @return string|\DateTimeInterface|null
     * @throws SdkError When release_at is omitted; use hasReleaseAt() or valueOrDefault().
     */
    public function getReleaseAt(): mixed { return $this->get('release_at'); }
    public function hasReleaseAt(): bool { return $this->has('release_at'); }
    /** Amount scheduled for release at this instant. anyOf[1] (Value): object and {@see MoneyValuePreviousAttributesInput}. anyOf[1].amount (Optional): (integer string or null). Amount in the currency's minor unit, such as cents for USD. anyOf[1].amount.anyOf[1] (Value): integer string. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 1. anyOf[1].amount.anyOf[2] (Value): null. anyOf[1].amount.anyOf[1] (Value): integer string. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 0. anyOf[1].currency (Optional): string or null. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. anyOf[1].currency.anyOf[1] (Value): string. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$. anyOf[1].currency.anyOf[2] (Value): null. anyOf[2] (Value): null.
     * @return array{'amount'?: string|null, 'currency'?: string|null, ...}|object|null
     * @throws SdkError When scheduled_amount_money is omitted; use hasScheduledAmountMoney() or valueOrDefault().
     */
    public function getScheduledAmountMoney(): mixed { return $this->get('scheduled_amount_money'); }
    public function hasScheduledAmountMoney(): bool { return $this->has('scheduled_amount_money'); }
}
