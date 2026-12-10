<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $created_at
 * @property-read string $customer_id
 * @property-read string|null $description
 * @property-read list<LoyaltyTransactionEarning>|null $earnings
 * @property-read string $loyalty_account_id
 * @property-read string $loyalty_program_id
 * @property-read string|null $loyalty_reward_id
 * @property-read string $loyalty_transaction_id
 * @property-read array<array-key, string> $metadata
 * @property-read string|null $order_id
 * @property-read string $origin
 * @property-read int $points
 * @property-read string $transaction_type
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyTransactionCreatedInstalledMerchantsEventDataObject extends Model {
    /** @param array{'created_at': string, 'customer_id': string, 'description': string|null, 'earnings': list<mixed>|null, 'loyalty_account_id': string, 'loyalty_program_id': string, 'loyalty_reward_id': string|null, 'loyalty_transaction_id': string, 'metadata': mixed, 'order_id': string|null, 'origin': string, 'points': int, 'transaction_type': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyTransactionCreatedInstalledMerchantsEventDataObject')); }
    /** When the resource was created. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string
     */
    public function getCustomerId(): string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** Description shown to the buyer. Null when no description is recorded. maxLength: 255.
     * @return string|null
     */
    public function getDescription(): string|null { return $this->get('description'); }
    public function hasDescription(): bool { return $this->has('description'); }
    /** Points per earning rule for program earns and earn reversals. Null when no program earning rules contributed to the posting. [] (Value): {@see LoyaltyTransactionEarning}. The points contributed by one earning rule.
     * @return list<LoyaltyTransactionEarning>|null
     */
    public function getEarnings(): array|null { return $this->get('earnings'); }
    public function hasEarnings(): bool { return $this->has('earnings'); }
    /** The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string
     */
    public function getLoyaltyAccountId(): string { return $this->get('loyalty_account_id'); }
    public function hasLoyaltyAccountId(): bool { return $this->has('loyalty_account_id'); }
    /** The Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string
     */
    public function getLoyaltyProgramId(): string { return $this->get('loyalty_program_id'); }
    public function hasLoyaltyProgramId(): bool { return $this->has('loyalty_program_id'); }
    /** The related reward ID for a redemption or redemption reversal. Null when the posting has no associated reward. The reward must belong to the account's program. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string|null
     */
    public function getLoyaltyRewardId(): string|null { return $this->get('loyalty_reward_id'); }
    public function hasLoyaltyRewardId(): bool { return $this->has('loyalty_reward_id'); }
    /** The Flint ID of the transaction. pattern: ^lyt_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string
     */
    public function getLoyaltyTransactionId(): string { return $this->get('loyalty_transaction_id'); }
    public function hasLoyaltyTransactionId(): bool { return $this->has('loyalty_transaction_id'); }
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * @return array<array-key, string>
     */
    public function getMetadata(): array { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** The related order ID. Null when the posting has no associated order. On an API posting this labels the transaction without affecting order earning. pattern: ^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string|null
     */
    public function getOrderId(): string|null { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** Whether Flint or an API caller posted this entry. Value enum: "program", "api".
     * @return string
     */
    public function getOrigin(): string { return $this->get('origin'); }
    public function hasOrigin(): bool { return $this->has('origin'); }
    /** The signed change to the account's balance. Always nonzero. Format: int64.
     * @return int
     */
    public function getPoints(): int { return $this->get('points'); }
    public function hasPoints(): bool { return $this->has('points'); }
    /** Why points were added or removed. Value enum: "earn", "earn_reversal", "redeem", "redeem_reversal", "adjustment", "forfeiture".
     * @return string
     */
    public function getTransactionType(): string { return $this->get('transaction_type'); }
    public function hasTransactionType(): bool { return $this->has('transaction_type'); }
}
