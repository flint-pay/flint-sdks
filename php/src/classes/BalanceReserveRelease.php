<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $release_at
 * @property-read BalanceReserveReleaseScheduledAmountMoney $scheduled_amount_money
 * Presence-aware response; omitted optional fields return null. */
final class BalanceReserveRelease extends Model {
    /** @param array{'release_at': string, 'scheduled_amount_money': object{'amount': string, 'currency': string}, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReserveRelease')); }
    /** Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Format: date-time.
     * @return string
     */
    public function getReleaseAt(): string { return $this->get('release_at'); }
    public function hasReleaseAt(): bool { return $this->has('release_at'); }
    /** Amount scheduled for release at this instant. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return BalanceReserveReleaseScheduledAmountMoney
     */
    public function getScheduledAmountMoney(): BalanceReserveReleaseScheduledAmountMoney { return $this->get('scheduled_amount_money'); }
    public function hasScheduledAmountMoney(): bool { return $this->has('scheduled_amount_money'); }
}
