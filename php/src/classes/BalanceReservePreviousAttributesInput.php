<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $explanation
 * @property-read BalanceReservePolicyPreviousAttributesInput|array<array-key, mixed>|\stdClass|null $policy
 * @property-read MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null $reserved_money
 * @property-read list<BalanceReserveReleasePreviousAttributesInput|array<array-key, mixed>|\stdClass>|null $scheduled_releases
 * Presence-aware input; omitted fields throw when accessed. */
final class BalanceReservePreviousAttributesInput extends Model {
    /** @param array{'explanation'?: string|null, 'policy'?: BalanceReservePolicyPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'reserved_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'scheduled_releases'?: list<BalanceReserveReleasePreviousAttributesInput|array<array-key, mixed>|\stdClass>|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReservePreviousAttributesInput')); }
    /** Flint's explanation to the merchant for the reserve. anyOf[1] (Value): string. Flint's explanation to the merchant for the reserve. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When explanation is omitted; use hasExplanation() or valueOrDefault().
     */
    public function getExplanation(): mixed { return $this->get('explanation'); }
    public function hasExplanation(): bool { return $this->has('explanation'); }
    /** The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release. anyOf[1] (Value): {@see BalanceReservePolicyPreviousAttributesInput}. anyOf[2] (Value): null.
     * @return BalanceReservePolicyPreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When policy is omitted; use hasPolicy() or valueOrDefault().
     */
    public function getPolicy(): mixed { return $this->get('policy'); }
    public function hasPolicy(): bool { return $this->has('policy'); }
    /** The portion of reserve_money held under this Flint-managed reserve. anyOf[1] (Value): {@see MoneyValuePreviousAttributesInput}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When reserved_money is omitted; use hasReservedMoney() or valueOrDefault().
     */
    public function getReservedMoney(): mixed { return $this->get('reserved_money'); }
    public function hasReservedMoney(): bool { return $this->has('reserved_money'); }
    /** Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. anyOf[1] (Value): Array of {@see BalanceReserveReleasePreviousAttributesInput}. Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. anyOf[1][] (Value): {@see BalanceReserveReleasePreviousAttributesInput}. anyOf[2] (Value): null.
     * @return list<BalanceReserveReleasePreviousAttributesInput|array<array-key, mixed>|\stdClass>|null
     * @throws SdkError When scheduled_releases is omitted; use hasScheduledReleases() or valueOrDefault().
     */
    public function getScheduledReleases(): mixed { return $this->get('scheduled_releases'); }
    public function hasScheduledReleases(): bool { return $this->has('scheduled_releases'); }
}
