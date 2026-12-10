<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $archived_reason
 * @property-read int $available_points
 * @property-read string|\DateTimeInterface $created_at
 * @property-read string $customer_id
 * @property-read string|\DateTimeInterface $enrolled_at
 * @property-read string|\DateTimeInterface|null $last_activity_at
 * @property-read int $lifetime_points
 * @property-read string $loyalty_account_id
 * @property-read string $loyalty_program_id
 * @property-read MetadataMapInput|array<array-key, mixed>|\stdClass $metadata
 * @property-read int $points_balance
 * @property-read int $reserved_points
 * @property-read string $status
 * @property-read string|\DateTimeInterface $updated_at
 * @property-read int $version
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyAccountInput extends Model {
    /** @param array{'archived_reason': string|null, 'available_points': int, 'created_at': string|\DateTimeInterface, 'customer_id': string, 'enrolled_at': string|\DateTimeInterface, 'last_activity_at': string|\DateTimeInterface|null, 'lifetime_points': int, 'loyalty_account_id': string, 'loyalty_program_id': string, 'metadata': MetadataMapInput|array<array-key, mixed>|\stdClass, 'points_balance': int, 'reserved_points': int, 'status': string, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyAccountInput')); }
    /** Why the account was archived. Null when the account is still open. Value enum: "merchant", "customer_request", "customer_deleted", null.
     * @return string|null
     * @throws SdkError When archived_reason is omitted; use hasArchivedReason() or valueOrDefault().
     */
    public function getArchivedReason(): string|null { return $this->get('archived_reason'); }
    public function hasArchivedReason(): bool { return $this->has('archived_reason'); }
    /** Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. Format: int64. minimum: 0.
     * @return int
     * @throws SdkError When available_points is omitted; use hasAvailablePoints() or valueOrDefault().
     */
    public function getAvailablePoints(): int { return $this->get('available_points'); }
    public function hasAvailablePoints(): bool { return $this->has('available_points'); }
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
    /** When this account joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When enrolled_at is omitted; use hasEnrolledAt() or valueOrDefault().
     */
    public function getEnrolledAt(): string|\DateTimeInterface { return $this->get('enrolled_at'); }
    public function hasEnrolledAt(): bool { return $this->has('enrolled_at'); }
    /** When the latest earn or redemption posted. Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface|null
     * @throws SdkError When last_activity_at is omitted; use hasLastActivityAt() or valueOrDefault().
     */
    public function getLastActivityAt(): string|\DateTimeInterface|null { return $this->get('last_activity_at'); }
    public function hasLastActivityAt(): bool { return $this->has('last_activity_at'); }
    /** The sum of earns and earn reversals, or zero if the sum is negative. Format: int64. minimum: 0.
     * @return int
     * @throws SdkError When lifetime_points is omitted; use hasLifetimePoints() or valueOrDefault().
     */
    public function getLifetimePoints(): int { return $this->get('lifetime_points'); }
    public function hasLifetimePoints(): bool { return $this->has('lifetime_points'); }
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
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * @return MetadataMapInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When metadata is omitted; use hasMetadata() or valueOrDefault().
     */
    public function getMetadata(): mixed { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** The total points in the account, including reserved points. An earn reversal can leave a negative balance. Format: int64.
     * @return int
     * @throws SdkError When points_balance is omitted; use hasPointsBalance() or valueOrDefault().
     */
    public function getPointsBalance(): int { return $this->get('points_balance'); }
    public function hasPointsBalance(): bool { return $this->has('points_balance'); }
    /** Points held for payment in progress. Format: int64. minimum: 0.
     * @return int
     * @throws SdkError When reserved_points is omitted; use hasReservedPoints() or valueOrDefault().
     */
    public function getReservedPoints(): int { return $this->get('reserved_points'); }
    public function hasReservedPoints(): bool { return $this->has('reserved_points'); }
    /** The account's enrollment status. Value enum: "active", "inactive", "archived".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** When the account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When updated_at is omitted; use hasUpdatedAt() or valueOrDefault().
     */
    public function getUpdatedAt(): string|\DateTimeInterface { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1.
     * @return int
     * @throws SdkError When version is omitted; use hasVersion() or valueOrDefault().
     */
    public function getVersion(): int { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
}
