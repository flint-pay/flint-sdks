<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $plural
 * @property-read string $singular
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyPointsNameInput extends Model {
    /** @param array{'plural': string, 'singular': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyPointsNameInput')); }
    /** What multiple points are called. minLength: 1. maxLength: 32.
     * @return string
     * @throws SdkError When plural is omitted; use hasPlural() or valueOrDefault().
     */
    public function getPlural(): string { return $this->get('plural'); }
    public function hasPlural(): bool { return $this->has('plural'); }
    /** What one point is called. minLength: 1. maxLength: 32.
     * @return string
     * @throws SdkError When singular is omitted; use hasSingular() or valueOrDefault().
     */
    public function getSingular(): string { return $this->get('singular'); }
    public function hasSingular(): bool { return $this->has('singular'); }
}
