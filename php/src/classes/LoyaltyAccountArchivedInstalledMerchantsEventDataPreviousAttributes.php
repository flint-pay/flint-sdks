<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $archived_reason
 * @property-read int|null $available_points
 * @property-read string|null $created_at
 * @property-read string|null $customer_id
 * @property-read string|null $enrolled_at
 * @property-read string|null $last_activity_at
 * @property-read int|null $lifetime_points
 * @property-read string|null $loyalty_account_id
 * @property-read string|null $loyalty_program_id
 * @property-read array<array-key, string>|null $metadata
 * @property-read int|null $points_balance
 * @property-read int|null $reserved_points
 * @property-read string|null $status
 * @property-read string|null $updated_at
 * @property-read int|null $version
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyAccountArchivedInstalledMerchantsEventDataPreviousAttributes extends Model {
    /** @param array{'archived_reason'?: mixed, 'available_points'?: mixed, 'created_at'?: mixed, 'customer_id'?: mixed, 'enrolled_at'?: mixed, 'last_activity_at'?: mixed, 'lifetime_points'?: mixed, 'loyalty_account_id'?: mixed, 'loyalty_program_id'?: mixed, 'metadata'?: mixed, 'points_balance'?: mixed, 'reserved_points'?: mixed, 'status'?: mixed, 'updated_at'?: mixed, 'version'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyAccountArchivedInstalledMerchantsEventDataPreviousAttributes')); }
    /** Why the account was archived. Null when the account is still open. Value enum: "merchant", "customer_request", "customer_deleted", null. anyOf[1] (Value): string. Why the account was archived. Null when the account is still open. Value enum: "merchant", "customer_request", "customer_deleted", null. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getArchivedReason(): string|null { return $this->get('archived_reason'); }
    public function hasArchivedReason(): bool { return $this->has('archived_reason'); }
    /** Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. anyOf[1] (Value): integer. Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. Format: int64. minimum: 0. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getAvailablePoints(): int|null { return $this->get('available_points'); }
    public function hasAvailablePoints(): bool { return $this->has('available_points'); }
    /** When the resource was created. anyOf[1] (Value): string. When the resource was created. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCreatedAt(): string|null { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The Flint ID of the customer. anyOf[1] (Value): string. The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCustomerId(): string|null { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** When this account joined the program. anyOf[1] (Value): string. When this account joined the program. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getEnrolledAt(): string|null { return $this->get('enrolled_at'); }
    public function hasEnrolledAt(): bool { return $this->has('enrolled_at'); }
    /** When the latest earn or redemption posted. Null when neither has posted. anyOf[1] (Value): string. When the latest earn or redemption posted. Null when neither has posted. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getLastActivityAt(): string|null { return $this->get('last_activity_at'); }
    public function hasLastActivityAt(): bool { return $this->has('last_activity_at'); }
    /** The sum of earns and earn reversals, or zero if the sum is negative. anyOf[1] (Value): integer. The sum of earns and earn reversals, or zero if the sum is negative. Format: int64. minimum: 0. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getLifetimePoints(): int|null { return $this->get('lifetime_points'); }
    public function hasLifetimePoints(): bool { return $this->has('lifetime_points'); }
    /** The Flint ID of the account. anyOf[1] (Value): string. The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getLoyaltyAccountId(): string|null { return $this->get('loyalty_account_id'); }
    public function hasLoyaltyAccountId(): bool { return $this->has('loyalty_account_id'); }
    /** The Flint ID of the program. anyOf[1] (Value): string. The Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getLoyaltyProgramId(): string|null { return $this->get('loyalty_program_id'); }
    public function hasLoyaltyProgramId(): bool { return $this->has('loyalty_program_id'); }
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. anyOf[1] (Value): {@see MetadataMapPreviousAttributes}. anyOf[2] (Value): null.
     * @return array<array-key, string>|null
     */
    public function getMetadata(): array|null { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** The total points in the account, including reserved points. An earn reversal can leave a negative balance. anyOf[1] (Value): integer. The total points in the account, including reserved points. An earn reversal can leave a negative balance. Format: int64. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getPointsBalance(): int|null { return $this->get('points_balance'); }
    public function hasPointsBalance(): bool { return $this->has('points_balance'); }
    /** Points held for payment in progress. anyOf[1] (Value): integer. Points held for payment in progress. Format: int64. minimum: 0. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getReservedPoints(): int|null { return $this->get('reserved_points'); }
    public function hasReservedPoints(): bool { return $this->has('reserved_points'); }
    /** The account's enrollment status. Value enum: "active", "inactive", "archived". anyOf[1] (Value): string. The account's enrollment status. Value enum: "active", "inactive", "archived". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getStatus(): string|null { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** When the account last changed. anyOf[1] (Value): string. When the account last changed. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getUpdatedAt(): string|null { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** Persisted version of this resource's owned state. Expanded resources and external observations can change independently. anyOf[1] (Value): integer. Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getVersion(): int|null { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
}
