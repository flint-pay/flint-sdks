<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|\DateTimeInterface $created_at
 * @property-read string $customer_id
 * @property-read string|null $description
 * @property-read list<LoyaltyTransactionEarningInput|array<array-key, mixed>|\stdClass>|null $earnings
 * @property-read string $loyalty_account_id
 * @property-read string $loyalty_program_id
 * @property-read string|null $loyalty_reward_id
 * @property-read string $loyalty_transaction_id
 * @property-read string|null $order_id
 * @property-read string $origin
 * @property-read int $points
 * @property-read string $transaction_type
 * Presence-aware input; omitted fields throw when accessed. */
final class BuyerLoyaltyTransactionInput extends Model {
    /** @param array{'created_at': string|\DateTimeInterface, 'customer_id': string, 'description': string|null, 'earnings': list<LoyaltyTransactionEarningInput|array<array-key, mixed>|\stdClass>|null, 'loyalty_account_id': string, 'loyalty_program_id': string, 'loyalty_reward_id': string|null, 'loyalty_transaction_id': string, 'order_id': string|null, 'origin': string, 'points': int, 'transaction_type': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BuyerLoyaltyTransactionInput')); }
    /** When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_at is omitted; use hasCreatedAt() or valueOrDefault().
     */
    public function getCreatedAt(): string|\DateTimeInterface { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * @return string
     * @throws SdkError When customer_id is omitted; use hasCustomerId() or valueOrDefault().
     */
    public function getCustomerId(): string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** Description shown to the buyer. Null when no description is recorded. maxLength: 255.
     * @return string|null
     * @throws SdkError When description is omitted; use hasDescription() or valueOrDefault().
     */
    public function getDescription(): string|null { return $this->get('description'); }
    public function hasDescription(): bool { return $this->has('description'); }
    /** Points per earning rule for program earns and earn reversals. Null when no program earning rules contributed to the posting. [] (Value): {@see LoyaltyTransactionEarningInput}. The points contributed by one earning rule.
     * @return list<LoyaltyTransactionEarningInput|array<array-key, mixed>|\stdClass>|null
     * @throws SdkError When earnings is omitted; use hasEarnings() or valueOrDefault().
     */
    public function getEarnings(): array|null { return $this->get('earnings'); }
    public function hasEarnings(): bool { return $this->has('earnings'); }
    /** The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
     * @return string
     * @throws SdkError When loyalty_account_id is omitted; use hasLoyaltyAccountId() or valueOrDefault().
     */
    public function getLoyaltyAccountId(): string { return $this->get('loyalty_account_id'); }
    public function hasLoyaltyAccountId(): bool { return $this->has('loyalty_account_id'); }
    /** The Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * @return string
     * @throws SdkError When loyalty_program_id is omitted; use hasLoyaltyProgramId() or valueOrDefault().
     */
    public function getLoyaltyProgramId(): string { return $this->get('loyalty_program_id'); }
    public function hasLoyaltyProgramId(): bool { return $this->has('loyalty_program_id'); }
    /** The related reward ID for a redemption or redemption reversal. Null when the posting has no associated reward. The reward must belong to the account's program. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyr_01KEZF7C00GZKT1QDMQAHRE08N".
     * @return string|null
     * @throws SdkError When loyalty_reward_id is omitted; use hasLoyaltyRewardId() or valueOrDefault().
     */
    public function getLoyaltyRewardId(): string|null { return $this->get('loyalty_reward_id'); }
    public function hasLoyaltyRewardId(): bool { return $this->has('loyalty_reward_id'); }
    /** The Flint ID of the transaction. pattern: ^lyt_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyt_01KEZF7C00T5DD31YDX4MD4FSK".
     * @return string
     * @throws SdkError When loyalty_transaction_id is omitted; use hasLoyaltyTransactionId() or valueOrDefault().
     */
    public function getLoyaltyTransactionId(): string { return $this->get('loyalty_transaction_id'); }
    public function hasLoyaltyTransactionId(): bool { return $this->has('loyalty_transaction_id'); }
    /** The related order ID. Null when the posting has no associated order. On an API posting this labels the transaction without affecting order earning. pattern: ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * @return string|null
     * @throws SdkError When order_id is omitted; use hasOrderId() or valueOrDefault().
     */
    public function getOrderId(): string|null { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** Whether Flint or an API caller posted this entry. Value enum: "program", "api".
     * @return string
     * @throws SdkError When origin is omitted; use hasOrigin() or valueOrDefault().
     */
    public function getOrigin(): string { return $this->get('origin'); }
    public function hasOrigin(): bool { return $this->has('origin'); }
    /** The signed change to the account's balance. Always nonzero. Format: int64.
     * @return int
     * @throws SdkError When points is omitted; use hasPoints() or valueOrDefault().
     */
    public function getPoints(): int { return $this->get('points'); }
    public function hasPoints(): bool { return $this->has('points'); }
    /** Why points were added or removed. Value enum: "earn", "earn_reversal", "redeem", "redeem_reversal", "adjustment", "forfeiture".
     * @return string
     * @throws SdkError When transaction_type is omitted; use hasTransactionType() or valueOrDefault().
     */
    public function getTransactionType(): string { return $this->get('transaction_type'); }
    public function hasTransactionType(): bool { return $this->has('transaction_type'); }
}
