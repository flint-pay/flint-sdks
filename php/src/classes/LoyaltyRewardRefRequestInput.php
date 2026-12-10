<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $loyalty_reward_id
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyRewardRefRequestInput extends Model {
    /** @param array{'loyalty_reward_id': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyRewardRefRequestInput')); }
    /** The reward to apply. minLength: 1. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     * @return string
     * @throws SdkError When loyalty_reward_id is omitted; use hasLoyaltyRewardId() or valueOrDefault().
     */
    public function getLoyaltyRewardId(): string { return $this->get('loyalty_reward_id'); }
    public function hasLoyaltyRewardId(): bool { return $this->has('loyalty_reward_id'); }
}
