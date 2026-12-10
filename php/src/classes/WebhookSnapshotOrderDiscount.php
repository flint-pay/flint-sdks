<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read MoneyValue $amount_money
 * @property-read MoneyValue $applied_money
 * @property-read ?string $customer_facing_name
 * @property-read ?string $discount_class
 * @property-read string|null $loyalty_account_id
 * @property-read int|null $loyalty_points
 * @property-read string|null $loyalty_reward_id
 * @property-read list<string> $order_charge_ids
 * @property-read string $order_discount_id
 * @property-read string $order_id
 * @property-read list<string> $order_line_item_ids
 * @property-read ?string $promotion_code
 * @property-read ?string $promotion_id
 * @property-read ?string $source
 * @property-read string $status
 * Presence-aware response; omitted optional fields return null. */
final class WebhookSnapshotOrderDiscount extends Model {
    /** @param array{'amount_money': mixed, 'applied_money': mixed, 'customer_facing_name'?: string, 'discount_class'?: string, 'loyalty_account_id'?: string|null, 'loyalty_points'?: int|null, 'loyalty_reward_id'?: string|null, 'order_charge_ids': list<string>, 'order_discount_id': string, 'order_id': string, 'order_line_item_ids': list<string>, 'promotion_code'?: string, 'promotion_id'?: string, 'source'?: string, 'status': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('WebhookSnapshotOrderDiscount')); }
    /** Discount amount before limits apply, such as 20% of $100 resolving to $20. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getAmountMoney(): MoneyValue { return $this->get('amount_money'); }
    public function hasAmountMoney(): bool { return $this->has('amount_money'); }
    /** Amount the discount took off. It is less than `amount_money` when a limit applies, such as a discount that would take the order below zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValue
     */
    public function getAppliedMoney(): MoneyValue { return $this->get('applied_money'); }
    public function hasAppliedMoney(): bool { return $this->has('applied_money'); }
    /** Name the buyer sees for the discount.
     * @return ?string
     */
    public function getCustomerFacingName(): ?string { return $this->get('customer_facing_name'); }
    public function hasCustomerFacingName(): bool { return $this->has('customer_facing_name'); }
    /** Which part of the order the discount reduces. Value enum: "order", "line_item", "service_charge".
     * @return ?string
     */
    public function getDiscountClass(): ?string { return $this->get('discount_class'); }
    public function hasDiscountClass(): bool { return $this->has('discount_class'); }
    /** The loyalty account charged for the reward. Null when another discount source was used.
     * @return string|null
     */
    public function getLoyaltyAccountId(): string|null { return $this->get('loyalty_account_id'); }
    public function hasLoyaltyAccountId(): bool { return $this->has('loyalty_account_id'); }
    /** The reward's points cost when it was applied. Null when another discount source was used. Format: int64.
     * @return int|null
     */
    public function getLoyaltyPoints(): int|null { return $this->get('loyalty_points'); }
    public function hasLoyaltyPoints(): bool { return $this->has('loyalty_points'); }
    /** The applied reward. Null when another discount source was used.
     * @return string|null
     */
    public function getLoyaltyRewardId(): string|null { return $this->get('loyalty_reward_id'); }
    public function hasLoyaltyRewardId(): bool { return $this->has('loyalty_reward_id'); }
    /** IDs of the charges this discount reduces. [] (Value): string.
     * @return list<string>
     */
    public function getOrderChargeIds(): array { return $this->get('order_charge_ids'); }
    public function hasOrderChargeIds(): bool { return $this->has('order_charge_ids'); }
    /** Order discount ID. It starts with ad_. Pass it to POST /v1/orders/{order_id}/discounts/remove to remove the discount.
     * @return string
     */
    public function getOrderDiscountId(): string { return $this->get('order_discount_id'); }
    public function hasOrderDiscountId(): bool { return $this->has('order_discount_id'); }
    /** ID of the order the discount applies to.
     * @return string
     */
    public function getOrderId(): string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** IDs of the order line items this discount applies to. [] (Value): string.
     * @return list<string>
     */
    public function getOrderLineItemIds(): array { return $this->get('order_line_item_ids'); }
    public function hasOrderLineItemIds(): bool { return $this->has('order_line_item_ids'); }
    /** Promotion code used to create this discount. Present only when source is promotion and a code was used.
     * @return ?string
     */
    public function getPromotionCode(): ?string { return $this->get('promotion_code'); }
    public function hasPromotionCode(): bool { return $this->has('promotion_code'); }
    /** Promotion that created this discount. Present only when source is promotion.
     * @return ?string
     */
    public function getPromotionId(): ?string { return $this->get('promotion_id'); }
    public function hasPromotionId(): bool { return $this->has('promotion_id'); }
    /** Where the discount came from. Value enum: "manual", "promotion", "plan_change_credit", "proration", "prepaid_delivery", "loyalty_reward".
     * @return ?string
     */
    public function getSource(): ?string { return $this->get('source'); }
    public function hasSource(): bool { return $this->has('source'); }
    /** Redemption state of the discount. Value enum: "pending", "redeemed", "canceled".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
