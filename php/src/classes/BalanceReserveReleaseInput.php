<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|\DateTimeInterface $release_at
 * @property-read array{'amount': string, 'currency': string}|object $scheduled_amount_money
 * Presence-aware input; omitted fields throw when accessed. */
final class BalanceReserveReleaseInput extends Model {
    /** @param array{'release_at': string|\DateTimeInterface, 'scheduled_amount_money': array{'amount': string, 'currency': string}|object, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReserveReleaseInput')); }
    /** Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When release_at is omitted; use hasReleaseAt() or valueOrDefault().
     */
    public function getReleaseAt(): string|\DateTimeInterface { return $this->get('release_at'); }
    public function hasReleaseAt(): bool { return $this->has('release_at'); }
    /** Amount scheduled for release at this instant. Monetary amount represented as integer minor units plus an ISO 4217 currency code. amount (Required): integer string. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 1. Amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 0. currency (Required): string. Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: 3. maxLength: 3. pattern: ^[A-Z]{3}$.
     * @return array{'amount': string, 'currency': string}|object
     * @throws SdkError When scheduled_amount_money is omitted; use hasScheduledAmountMoney() or valueOrDefault().
     */
    public function getScheduledAmountMoney(): array|object { return $this->get('scheduled_amount_money'); }
    public function hasScheduledAmountMoney(): bool { return $this->has('scheduled_amount_money'); }
}
