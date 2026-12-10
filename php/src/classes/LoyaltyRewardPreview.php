<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int $available_points
 * @property-read int $estimated_points
 * @property-read string|null $loyalty_account_id
 * @property-read LoyaltyPointsName|null $points_name
 * @property-read list<LoyaltyRewardPreviewEntry> $rewards
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyRewardPreview extends Model {
    /** @param array{'available_points': int, 'estimated_points': int, 'loyalty_account_id': string|null, 'points_name': mixed, 'rewards': list<mixed>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyRewardPreview')); }
    /** Points the customer can spend now. Format: int64.
     * @return int
     */
    public function getAvailablePoints(): int { return $this->get('available_points'); }
    public function hasAvailablePoints(): bool { return $this->has('available_points'); }
    /** Points this customer would earn from the order if paid now, excluding any enrollment bonus. Format: int64.
     * @return int
     */
    public function getEstimatedPoints(): int { return $this->get('estimated_points'); }
    public function hasEstimatedPoints(): bool { return $this->has('estimated_points'); }
    /** The customer's loyalty account. Null when the customer has no account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string|null
     */
    public function getLoyaltyAccountId(): string|null { return $this->get('loyalty_account_id'); }
    public function hasLoyaltyAccountId(): bool { return $this->has('loyalty_account_id'); }
    /** The program's singular and plural points names. Null when there is no current program. anyOf[1] (Value): {@see LoyaltyPointsName}. The singular and plural names buyers see for program points. anyOf[2] (Value): null.
     * @return LoyaltyPointsName|null
     */
    public function getPointsName(): LoyaltyPointsName|null { return $this->get('points_name'); }
    public function hasPointsName(): bool { return $this->has('points_name'); }
    /** Active rewards evaluated against the order. [] (Value): {@see LoyaltyRewardPreviewEntry}. The result for one active reward.
     * @return list<LoyaltyRewardPreviewEntry>
     */
    public function getRewards(): array { return $this->get('rewards'); }
    public function hasRewards(): bool { return $this->has('rewards'); }
}
