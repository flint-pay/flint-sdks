<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $archived_reason
 * @property-read int $available_points
 * @property-read string $created_at
 * @property-read string $customer_id
 * @property-read string $enrolled_at
 * @property-read string|null $last_activity_at
 * @property-read int $lifetime_points
 * @property-read string $loyalty_account_id
 * @property-read string $loyalty_program_id
 * @property-read array<array-key, string> $metadata
 * @property-read int $points_balance
 * @property-read int $reserved_points
 * @property-read string $status
 * @property-read string $updated_at
 * @property-read int $version
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyAccountArchivedInstalledMerchantsEventDataObject extends Model {
    /** @param array{'archived_reason': string|null, 'available_points': int, 'created_at': string, 'customer_id': string, 'enrolled_at': string, 'last_activity_at': string|null, 'lifetime_points': int, 'loyalty_account_id': string, 'loyalty_program_id': string, 'metadata': mixed, 'points_balance': int, 'reserved_points': int, 'status': string, 'updated_at': string, 'version': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyAccountArchivedInstalledMerchantsEventDataObject')); }
    /** Why the account was archived. Null when the account is still open. Value enum: "merchant", "customer_request", "customer_deleted", null.
     * @return string|null
     */
    public function getArchivedReason(): string|null { return $this->get('archived_reason'); }
    public function hasArchivedReason(): bool { return $this->has('archived_reason'); }
    /** Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. Format: int64. minimum: 0.
     * @return int
     */
    public function getAvailablePoints(): int { return $this->get('available_points'); }
    public function hasAvailablePoints(): bool { return $this->has('available_points'); }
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
    /** When this account joined the program. Format: date-time.
     * @return string
     */
    public function getEnrolledAt(): string { return $this->get('enrolled_at'); }
    public function hasEnrolledAt(): bool { return $this->has('enrolled_at'); }
    /** When the latest earn or redemption posted. Null when neither has posted. Format: date-time.
     * @return string|null
     */
    public function getLastActivityAt(): string|null { return $this->get('last_activity_at'); }
    public function hasLastActivityAt(): bool { return $this->has('last_activity_at'); }
    /** The sum of earns and earn reversals, or zero if the sum is negative. Format: int64. minimum: 0.
     * @return int
     */
    public function getLifetimePoints(): int { return $this->get('lifetime_points'); }
    public function hasLifetimePoints(): bool { return $this->has('lifetime_points'); }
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
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * @return array<array-key, string>
     */
    public function getMetadata(): array { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** The total points in the account, including reserved points. An earn reversal can leave a negative balance. Format: int64.
     * @return int
     */
    public function getPointsBalance(): int { return $this->get('points_balance'); }
    public function hasPointsBalance(): bool { return $this->has('points_balance'); }
    /** Points held for payment in progress. Format: int64. minimum: 0.
     * @return int
     */
    public function getReservedPoints(): int { return $this->get('reserved_points'); }
    public function hasReservedPoints(): bool { return $this->has('reserved_points'); }
    /** The account's enrollment status. Value enum: "active", "inactive", "archived".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** When the account last changed. Format: date-time.
     * @return string
     */
    public function getUpdatedAt(): string { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1.
     * @return int
     */
    public function getVersion(): int { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
}
