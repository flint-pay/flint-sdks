<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $release_at
 * @property-read BalanceReserveReleasePreviousAttributesScheduledAmountMoney|null $scheduled_amount_money
 * Presence-aware response; omitted optional fields return null. */
final class BalanceReserveReleasePreviousAttributes extends Model {
    /** @param array{'release_at'?: mixed, 'scheduled_amount_money'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BalanceReserveReleasePreviousAttributes')); }
    /** Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. anyOf[1] (Value): string. Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getReleaseAt(): string|null { return $this->get('release_at'); }
    public function hasReleaseAt(): bool { return $this->has('release_at'); }
    /** Amount scheduled for release at this instant. anyOf[1] (Value): {@see BalanceReserveReleasePreviousAttributesScheduledAmountMoney}. anyOf[2] (Value): null.
     * @return BalanceReserveReleasePreviousAttributesScheduledAmountMoney|null
     */
    public function getScheduledAmountMoney(): BalanceReserveReleasePreviousAttributesScheduledAmountMoney|null { return $this->get('scheduled_amount_money'); }
    public function hasScheduledAmountMoney(): bool { return $this->has('scheduled_amount_money'); }
}
