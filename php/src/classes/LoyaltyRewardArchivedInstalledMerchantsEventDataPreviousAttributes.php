<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $created_at
 * @property-read string|null $description
 * @property-read LoyaltyRewardDiscountPreviousAttributes|null $discount
 * @property-read string|null $loyalty_program_id
 * @property-read string|null $loyalty_reward_id
 * @property-read array<array-key, string>|null $metadata
 * @property-read string|null $name
 * @property-read int|null $points_cost
 * @property-read string|null $status
 * @property-read string|null $type
 * @property-read string|null $updated_at
 * @property-read int|null $version
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyRewardArchivedInstalledMerchantsEventDataPreviousAttributes extends Model {
    /** @param array{'created_at'?: mixed, 'description'?: mixed, 'discount'?: mixed, 'loyalty_program_id'?: mixed, 'loyalty_reward_id'?: mixed, 'metadata'?: mixed, 'name'?: mixed, 'points_cost'?: mixed, 'status'?: mixed, 'type'?: mixed, 'updated_at'?: mixed, 'version'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyRewardArchivedInstalledMerchantsEventDataPreviousAttributes')); }
    /** When the resource was created. anyOf[1] (Value): string. When the resource was created. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCreatedAt(): string|null { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Description shown to buyers. Null when no description is set. anyOf[1] (Value): string. Description shown to buyers. Null when no description is set. minLength: 1. maxLength: 500. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getDescription(): string|null { return $this->get('description'); }
    public function hasDescription(): bool { return $this->has('description'); }
    /** The deal. An order keeps a copy when it applies this reward. anyOf[1] (Value): {@see LoyaltyRewardDiscountPreviousAttributes}. anyOf[2] (Value): null.
     * @return LoyaltyRewardDiscountPreviousAttributes|null
     */
    public function getDiscount(): LoyaltyRewardDiscountPreviousAttributes|null { return $this->get('discount'); }
    public function hasDiscount(): bool { return $this->has('discount'); }
    /** The program's Flint ID. anyOf[1] (Value): string. The program's Flint ID. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getLoyaltyProgramId(): string|null { return $this->get('loyalty_program_id'); }
    public function hasLoyaltyProgramId(): bool { return $this->has('loyalty_program_id'); }
    /** The reward's Flint ID. anyOf[1] (Value): string. The reward's Flint ID. pattern: ^lyr_[0-7][0-9A-HJKMNP-TV-Z]{25}$. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getLoyaltyRewardId(): string|null { return $this->get('loyalty_reward_id'); }
    public function hasLoyaltyRewardId(): bool { return $this->has('loyalty_reward_id'); }
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. anyOf[1] (Value): {@see MetadataMapPreviousAttributes}. anyOf[2] (Value): null.
     * @return array<array-key, string>|null
     */
    public function getMetadata(): array|null { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** Name shown in the catalog and on an order's discount line. anyOf[1] (Value): string. Name shown in the catalog and on an order's discount line. minLength: 1. maxLength: 255. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getName(): string|null { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Number of points required for this reward. anyOf[1] (Value): integer. Number of points required for this reward. Format: int64. minimum: 1. maximum: 10000000. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getPointsCost(): int|null { return $this->get('points_cost'); }
    public function hasPointsCost(): bool { return $this->has('points_cost'); }
    /** Whether the reward is active, paused, or archived. Value enum: "active", "inactive", "archived". anyOf[1] (Value): string. Whether the reward is active, paused, or archived. Value enum: "active", "inactive", "archived". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getStatus(): string|null { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** The reward's kind. Set on create. Value enum: "discount". anyOf[1] (Value): string. The reward's kind. Set on create. Value enum: "discount". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getType(): string|null { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
    /** When the resource last changed. anyOf[1] (Value): string. When the resource last changed. Format: date-time. anyOf[2] (Value): null.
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
