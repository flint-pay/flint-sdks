<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $name
 * @property-read int $points
 * @property-read string $type
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyTransactionEarning extends Model {
    /** @param array{'name': string|null, 'points': int, 'type': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyTransactionEarning')); }
    /** The rule's name when points were posted. Null when the rule had no name.
     * @return string|null
     */
    public function getName(): string|null { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Signed points contributed by this rule. Format: int64.
     * @return int
     */
    public function getPoints(): int { return $this->get('points'); }
    public function hasPoints(): bool { return $this->has('points'); }
    /** The type of the earning rule. Value enum: "spend", "order", "item", "enrollment".
     * @return string
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}
