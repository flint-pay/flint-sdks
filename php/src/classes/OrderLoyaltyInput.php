<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $can_apply_reward
 * @property-read int|null $earned_points
 * @property-read int|null $estimated_points
 * @property-read string $loyalty_program_id
 * @property-read LoyaltyPointsNameInput|array<array-key, mixed>|\stdClass $points_name
 * Presence-aware input; omitted fields throw when accessed. */
final class OrderLoyaltyInput extends Model {
    /** @param array{'can_apply_reward': bool, 'earned_points': int|null, 'estimated_points': int|null, 'loyalty_program_id': string, 'points_name': LoyaltyPointsNameInput|array<array-key, mixed>|\stdClass, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrderLoyaltyInput')); }
    /** Whether the order can accept a reward and the program has an active reward available. Independent of any customer's balance.
     * @return bool
     * @throws SdkError When can_apply_reward is omitted; use hasCanApplyReward() or valueOrDefault().
     */
    public function getCanApplyReward(): bool { return $this->get('can_apply_reward'); }
    public function hasCanApplyReward(): bool { return $this->has('can_apply_reward'); }
    /** Net points earned after refunds and funding changes. The recorded value is frozen once the loyalty account or program is archived. Points post asynchronously, usually seconds after the order is paid in full. Zero when the order did not earn. Null when the earning decision has yet to be recorded, including for a paid order with no customer yet. Format: int64.
     * @return int|null
     * @throws SdkError When earned_points is omitted; use hasEarnedPoints() or valueOrDefault().
     */
    public function getEarnedPoints(): int|null { return $this->get('earned_points'); }
    public function hasEarnedPoints(): bool { return $this->has('earned_points'); }
    /** Estimated points from the order if paid now, excluding any enrollment bonus. The final amount can differ. Zero when the program is not earning or the customer would not earn. For an order with no customer and automatic enrollment enabled, the estimate assumes the buyer becomes a customer. A returning guest earns only after confirming their email. Null when the order is paid or closed. Format: int64.
     * @return int|null
     * @throws SdkError When estimated_points is omitted; use hasEstimatedPoints() or valueOrDefault().
     */
    public function getEstimatedPoints(): int|null { return $this->get('estimated_points'); }
    public function hasEstimatedPoints(): bool { return $this->has('estimated_points'); }
    /** The program evaluating this order or the program that made its earning decision. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * @return string
     * @throws SdkError When loyalty_program_id is omitted; use hasLoyaltyProgramId() or valueOrDefault().
     */
    public function getLoyaltyProgramId(): string { return $this->get('loyalty_program_id'); }
    public function hasLoyaltyProgramId(): bool { return $this->has('loyalty_program_id'); }
    /** The singular and plural names of the program's points. The singular and plural names buyers see for program points.
     * @return LoyaltyPointsNameInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When points_name is omitted; use hasPointsName() or valueOrDefault().
     */
    public function getPointsName(): mixed { return $this->get('points_name'); }
    public function hasPointsName(): bool { return $this->has('points_name'); }
}
