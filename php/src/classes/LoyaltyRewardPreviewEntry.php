<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $can_apply
 * @property-read string|null $decline_reason
 * @property-read string|null $description
 * @property-read MoneyValue|null $discount_money
 * @property-read string $loyalty_reward_id
 * @property-read string $name
 * @property-read int $points_cost
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyRewardPreviewEntry extends Model {
    /** @param array{'can_apply': bool, 'decline_reason': string|null, 'description': string|null, 'discount_money': mixed, 'loyalty_reward_id': string, 'name': string, 'points_cost': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyRewardPreviewEntry')); }
    /** Whether the customer can apply the reward now.
     * @return bool
     */
    public function getCanApply(): bool { return $this->get('can_apply'); }
    public function hasCanApply(): bool { return $this->has('can_apply'); }
    /** Why the reward cannot be applied. Null when it can be applied. Value enum: "insufficient_points", "not_eligible", "already_applied", "reward_limit_reached", "not_offered", "not_enrolled", null.
     * @return string|null
     */
    public function getDeclineReason(): string|null { return $this->get('decline_reason'); }
    public function hasDeclineReason(): bool { return $this->has('decline_reason'); }
    /** Catalog description. Null when the merchant has not provided one.
     * @return string|null
     */
    public function getDescription(): string|null { return $this->get('description'); }
    public function hasDescription(): bool { return $this->has('description'); }
    /** The discount this reward would apply. Null when the reward cannot be applied. anyOf[1] (Value): {@see MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency code. anyOf[2] (Value): null.
     * @return MoneyValue|null
     */
    public function getDiscountMoney(): MoneyValue|null { return $this->get('discount_money'); }
    public function hasDiscountMoney(): bool { return $this->has('discount_money'); }
    /** The reward being evaluated. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string
     */
    public function getLoyaltyRewardId(): string { return $this->get('loyalty_reward_id'); }
    public function hasLoyaltyRewardId(): bool { return $this->has('loyalty_reward_id'); }
    /** The reward name shown to the customer.
     * @return string
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Points the reward costs. Format: int64.
     * @return int
     */
    public function getPointsCost(): int { return $this->get('points_cost'); }
    public function hasPointsCost(): bool { return $this->has('points_cost'); }
}
