<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $explanation
 * @property-read \stdClass|null $policy
 * @property-read MoneyValuePreviousAttributes|null $reserved_money
 * @property-read list<BalanceReserveReleasePreviousAttributes>|null $scheduled_releases
 * Presence-aware response; omitted optional fields return null. */
final class BalanceReservePreviousAttributes extends Model {
    /** @param array{'explanation'?: mixed, 'policy'?: mixed, 'reserved_money'?: mixed, 'scheduled_releases'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReservePreviousAttributes')); }
    /** Flint's explanation to the merchant for the reserve. anyOf[1] (Value): string. Flint's explanation to the merchant for the reserve. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getExplanation(): string|null { return $this->get('explanation'); }
    public function hasExplanation(): bool { return $this->has('explanation'); }
    /** The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release. anyOf[1] (Value): {@see BalanceReservePolicyPreviousAttributes}. anyOf[2] (Value): null.
     * @return \stdClass|null
     */
    public function getPolicy(): \stdClass|null { return $this->get('policy'); }
    public function hasPolicy(): bool { return $this->has('policy'); }
    /** The portion of reserve_money held under this Flint-managed reserve. anyOf[1] (Value): {@see MoneyValuePreviousAttributes}. anyOf[2] (Value): null.
     * @return MoneyValuePreviousAttributes|null
     */
    public function getReservedMoney(): MoneyValuePreviousAttributes|null { return $this->get('reserved_money'); }
    public function hasReservedMoney(): bool { return $this->has('reserved_money'); }
    /** Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. anyOf[1] (Value): Array of {@see BalanceReserveReleasePreviousAttributes}. Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. anyOf[1][] (Value): {@see BalanceReserveReleasePreviousAttributes}. anyOf[2] (Value): null.
     * @return list<BalanceReserveReleasePreviousAttributes>|null
     */
    public function getScheduledReleases(): array|null { return $this->get('scheduled_releases'); }
    public function hasScheduledReleases(): bool { return $this->has('scheduled_releases'); }
}
