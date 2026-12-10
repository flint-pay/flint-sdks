<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $plural
 * @property-read string $singular
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyPointsName extends Model {
    /** @param array{'plural': string, 'singular': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyPointsName')); }
    /** What multiple points are called. minLength: 1. maxLength: 32.
     * @return string
     */
    public function getPlural(): string { return $this->get('plural'); }
    public function hasPlural(): bool { return $this->has('plural'); }
    /** What one point is called. minLength: 1. maxLength: 32.
     * @return string
     */
    public function getSingular(): string { return $this->get('singular'); }
    public function hasSingular(): bool { return $this->has('singular'); }
}
