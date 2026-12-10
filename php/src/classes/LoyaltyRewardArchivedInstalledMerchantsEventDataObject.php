<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $created_at
 * @property-read string|null $description
 * @property-read LoyaltyRewardDiscount $discount
 * @property-read string $loyalty_program_id
 * @property-read string $loyalty_reward_id
 * @property-read array<array-key, string> $metadata
 * @property-read string $name
 * @property-read int $points_cost
 * @property-read string $status
 * @property-read string $type
 * @property-read string $updated_at
 * @property-read int $version
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyRewardArchivedInstalledMerchantsEventDataObject extends Model {
    /** @param array{'created_at': string, 'description': string|null, 'discount': mixed, 'loyalty_program_id': string, 'loyalty_reward_id': string, 'metadata': mixed, 'name': string, 'points_cost': int, 'status': string, 'type': string, 'updated_at': string, 'version': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyRewardArchivedInstalledMerchantsEventDataObject')); }
    /** When the resource was created. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Description shown to buyers. Null when no description is set. minLength: 1. maxLength: 500.
     * @return string|null
     */
    public function getDescription(): string|null { return $this->get('description'); }
    public function hasDescription(): bool { return $this->has('description'); }
    /** The deal. An order keeps a copy when it applies this reward. The discount buyers receive when they redeem a reward.
     * @return LoyaltyRewardDiscount
     */
    public function getDiscount(): LoyaltyRewardDiscount { return $this->get('discount'); }
    public function hasDiscount(): bool { return $this->has('discount'); }
    /** The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string
     */
    public function getLoyaltyProgramId(): string { return $this->get('loyalty_program_id'); }
    public function hasLoyaltyProgramId(): bool { return $this->has('loyalty_program_id'); }
    /** The reward's Flint ID. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string
     */
    public function getLoyaltyRewardId(): string { return $this->get('loyalty_reward_id'); }
    public function hasLoyaltyRewardId(): bool { return $this->has('loyalty_reward_id'); }
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * @return array<array-key, string>
     */
    public function getMetadata(): array { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** Name shown in the catalog and on an order's discount line. minLength: 1. maxLength: 255.
     * @return string
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Number of points required for this reward. Format: int64. minimum: 1. maximum: 10000000.
     * @return int
     */
    public function getPointsCost(): int { return $this->get('points_cost'); }
    public function hasPointsCost(): bool { return $this->has('points_cost'); }
    /** Whether the reward is active, paused, or archived. Value enum: "active", "inactive", "archived".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** The reward's kind. Set on create. Value enum: "discount".
     * @return string
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
    /** When the resource last changed. Format: date-time.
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
