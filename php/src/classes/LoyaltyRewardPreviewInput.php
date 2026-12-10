<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int $available_points
 * @property-read int $estimated_points
 * @property-read string|null $loyalty_account_id
 * @property-read array{'plural': string, 'singular': string}|object|null $points_name
 * @property-read list<LoyaltyRewardPreviewEntryInput|array<array-key, mixed>|\stdClass> $rewards
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyRewardPreviewInput extends Model {
    /** @param array{'available_points': int, 'estimated_points': int, 'loyalty_account_id': string|null, 'points_name': array{'plural': string, 'singular': string}|object|null, 'rewards': list<LoyaltyRewardPreviewEntryInput|array<array-key, mixed>|\stdClass>, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyRewardPreviewInput')); }
    /** Points the customer can spend now. Format: int64.
     * @return int
     * @throws SdkError When available_points is omitted; use hasAvailablePoints() or valueOrDefault().
     */
    public function getAvailablePoints(): int { return $this->get('available_points'); }
    public function hasAvailablePoints(): bool { return $this->has('available_points'); }
    /** Points this customer would earn from the order if paid now, excluding any enrollment bonus. Format: int64.
     * @return int
     * @throws SdkError When estimated_points is omitted; use hasEstimatedPoints() or valueOrDefault().
     */
    public function getEstimatedPoints(): int { return $this->get('estimated_points'); }
    public function hasEstimatedPoints(): bool { return $this->has('estimated_points'); }
    /** The customer's loyalty account. Null when the customer has no account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
     * @return string|null
     * @throws SdkError When loyalty_account_id is omitted; use hasLoyaltyAccountId() or valueOrDefault().
     */
    public function getLoyaltyAccountId(): string|null { return $this->get('loyalty_account_id'); }
    public function hasLoyaltyAccountId(): bool { return $this->has('loyalty_account_id'); }
    /** The program's singular and plural points names. Null when there is no current program. anyOf[1] (Value): {@see LoyaltyPointsNameInput}. The singular and plural names buyers see for program points. anyOf[2] (Value): null.
     * @return array{'plural': string, 'singular': string}|object|null
     * @throws SdkError When points_name is omitted; use hasPointsName() or valueOrDefault().
     */
    public function getPointsName(): mixed { return $this->get('points_name'); }
    public function hasPointsName(): bool { return $this->has('points_name'); }
    /** Active rewards evaluated against the order. [] (Value): {@see LoyaltyRewardPreviewEntryInput}. The result for one active reward.
     * @return list<LoyaltyRewardPreviewEntryInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When rewards is omitted; use hasRewards() or valueOrDefault().
     */
    public function getRewards(): array { return $this->get('rewards'); }
    public function hasRewards(): bool { return $this->has('rewards'); }
}
