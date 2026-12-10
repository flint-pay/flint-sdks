<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $plural
 * @property-read string|null $singular
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyPointsNamePreviousAttributes extends Model {
    /** @param array{'plural'?: mixed, 'singular'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyPointsNamePreviousAttributes')); }
    /** What multiple points are called. anyOf[1] (Value): string. What multiple points are called. minLength: 1. maxLength: 32. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getPlural(): string|null { return $this->get('plural'); }
    public function hasPlural(): bool { return $this->has('plural'); }
    /** What one point is called. anyOf[1] (Value): string. What one point is called. minLength: 1. maxLength: 32. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getSingular(): string|null { return $this->get('singular'); }
    public function hasSingular(): bool { return $this->has('singular'); }
}
