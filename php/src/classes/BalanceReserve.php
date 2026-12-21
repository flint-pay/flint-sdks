<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $explanation
 * @property-read BalanceReservePolicyFixed|BalanceReservePolicyRolling|\stdClass|null $policy
 * @property-read MoneyValue $reserved_money
 * @property-read list<BalanceReserveRelease> $scheduled_releases
 * Presence-aware response; omitted optional fields return null. */
final class BalanceReserve extends Model {
    /** @param array{'explanation': string, 'policy'?: mixed, 'reserved_money': mixed, 'scheduled_releases': list<mixed>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReserve')); }
    /** Flint's explanation to the merchant for the reserve.
     * @return string
     */
    public function getExplanation(): string { return $this->get('explanation'); }
    public function hasExplanation(): bool { return $this->has('explanation'); }
    /** The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release. Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held.
     * @return BalanceReservePolicyFixed|BalanceReservePolicyRolling|\stdClass|null
     */
    public function getPolicy(): BalanceReservePolicyFixed|BalanceReservePolicyRolling|\stdClass|null { return $this->get('policy'); }
    public function hasPolicy(): bool { return $this->has('policy'); }
    /** The portion of reserve_money held under this Flint-managed reserve. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getReservedMoney(): MoneyValue { return $this->get('reserved_money'); }
    public function hasReservedMoney(): bool { return $this->has('reserved_money'); }
    /** Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. [] (Value): {@see BalanceReserveRelease}. An amount scheduled for release from the Flint-managed reserve.
     * @return list<BalanceReserveRelease>
     */
    public function getScheduledReleases(): array { return $this->get('scheduled_releases'); }
    public function hasScheduledReleases(): bool { return $this->has('scheduled_releases'); }
}
