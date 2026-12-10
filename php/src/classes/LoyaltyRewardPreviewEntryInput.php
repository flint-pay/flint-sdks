<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $can_apply
 * @property-read string|null $decline_reason
 * @property-read string|null $description
 * @property-read array{'amount': string, 'currency': string}|object|null $discount_money
 * @property-read string $loyalty_reward_id
 * @property-read string $name
 * @property-read int $points_cost
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyRewardPreviewEntryInput extends Model {
    /** @param array{'can_apply': bool, 'decline_reason': string|null, 'description': string|null, 'discount_money': array{'amount': string, 'currency': string}|object|null, 'loyalty_reward_id': string, 'name': string, 'points_cost': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyRewardPreviewEntryInput')); }
    /** Whether the customer can apply the reward now.
     * @return bool
     * @throws SdkError When can_apply is omitted; use hasCanApply() or valueOrDefault().
     */
    public function getCanApply(): bool { return $this->get('can_apply'); }
    public function hasCanApply(): bool { return $this->has('can_apply'); }
    /** Why the reward cannot be applied. Null when it can be applied. Value enum: "insufficient_points", "not_eligible", "already_applied", "reward_limit_reached", "not_offered", "not_enrolled", null.
     * @return string|null
     * @throws SdkError When decline_reason is omitted; use hasDeclineReason() or valueOrDefault().
     */
    public function getDeclineReason(): string|null { return $this->get('decline_reason'); }
    public function hasDeclineReason(): bool { return $this->has('decline_reason'); }
    /** Catalog description. Null when the merchant has not provided one.
     * @return string|null
     * @throws SdkError When description is omitted; use hasDescription() or valueOrDefault().
     */
    public function getDescription(): string|null { return $this->get('description'); }
    public function hasDescription(): bool { return $this->has('description'); }
    /** The discount this reward would apply. Null when the reward cannot be applied. anyOf[1] (Value): {@see MoneyValueInput}. Monetary amount represented as integer minor units plus an ISO 4217 currency code. anyOf[2] (Value): null.
     * @return array{'amount': string, 'currency': string}|object|null
     * @throws SdkError When discount_money is omitted; use hasDiscountMoney() or valueOrDefault().
     */
    public function getDiscountMoney(): mixed { return $this->get('discount_money'); }
    public function hasDiscountMoney(): bool { return $this->has('discount_money'); }
    /** The reward being evaluated. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     * @return string
     * @throws SdkError When loyalty_reward_id is omitted; use hasLoyaltyRewardId() or valueOrDefault().
     */
    public function getLoyaltyRewardId(): string { return $this->get('loyalty_reward_id'); }
    public function hasLoyaltyRewardId(): bool { return $this->has('loyalty_reward_id'); }
    /** The reward name shown to the customer.
     * @return string
     * @throws SdkError When name is omitted; use hasName() or valueOrDefault().
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Points the reward costs. Format: int64.
     * @return int
     * @throws SdkError When points_cost is omitted; use hasPointsCost() or valueOrDefault().
     */
    public function getPointsCost(): int { return $this->get('points_cost'); }
    public function hasPointsCost(): bool { return $this->has('points_cost'); }
}
