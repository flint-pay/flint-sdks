<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $explanation
 * @property-read BalanceReservePolicyInput|array<array-key, mixed>|\stdClass $policy
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $reserved_money
 * @property-read list<BalanceReserveReleaseInput|array<array-key, mixed>|\stdClass> $scheduled_releases
 * Presence-aware input; omitted fields throw when accessed. */
final class BalanceReserveInput extends Model {
    /** @param array{'explanation': string, 'policy'?: BalanceReservePolicyInput|array<array-key, mixed>|\stdClass, 'reserved_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'scheduled_releases': list<BalanceReserveReleaseInput|array<array-key, mixed>|\stdClass>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReserveInput')); }
    /** Flint's explanation to the merchant for the reserve.
     * @return string
     * @throws SdkError When explanation is omitted; use hasExplanation() or valueOrDefault().
     */
    public function getExplanation(): string { return $this->get('explanation'); }
    public function hasExplanation(): bool { return $this->has('explanation'); }
    /** The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release. Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held.
     * @return BalanceReservePolicyInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When policy is omitted; use hasPolicy() or valueOrDefault().
     */
    public function getPolicy(): mixed { return $this->get('policy'); }
    public function hasPolicy(): bool { return $this->has('policy'); }
    /** The portion of reserve_money held under this Flint-managed reserve. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When reserved_money is omitted; use hasReservedMoney() or valueOrDefault().
     */
    public function getReservedMoney(): mixed { return $this->get('reserved_money'); }
    public function hasReservedMoney(): bool { return $this->has('reserved_money'); }
    /** Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. [] (Value): {@see BalanceReserveReleaseInput}. An amount scheduled for release from the Flint-managed reserve.
     * @return list<BalanceReserveReleaseInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When scheduled_releases is omitted; use hasScheduledReleases() or valueOrDefault().
     */
    public function getScheduledReleases(): array { return $this->get('scheduled_releases'); }
    public function hasScheduledReleases(): bool { return $this->has('scheduled_releases'); }
}
