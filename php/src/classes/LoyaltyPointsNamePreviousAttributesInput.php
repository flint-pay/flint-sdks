<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $plural
 * @property-read string|null $singular
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyPointsNamePreviousAttributesInput extends Model {
    /** @param array{'plural'?: string|null, 'singular'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyPointsNamePreviousAttributesInput')); }
    /** What multiple points are called. anyOf[1] (Value): string. What multiple points are called. minLength: 1. maxLength: 32. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When plural is omitted; use hasPlural() or valueOrDefault().
     */
    public function getPlural(): mixed { return $this->get('plural'); }
    public function hasPlural(): bool { return $this->has('plural'); }
    /** What one point is called. anyOf[1] (Value): string. What one point is called. minLength: 1. maxLength: 32. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When singular is omitted; use hasSingular() or valueOrDefault().
     */
    public function getSingular(): mixed { return $this->get('singular'); }
    public function hasSingular(): bool { return $this->has('singular'); }
}
