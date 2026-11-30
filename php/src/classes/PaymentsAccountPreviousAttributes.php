<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $owner
 * Presence-aware response; omitted optional fields return null. */
final class PaymentsAccountPreviousAttributes extends Model {
    /** @param array{'owner'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentsAccountPreviousAttributes')); }
    /** Who controls the payments account. Value enum: "flint", "merchant". anyOf[1] (Value): string. Who controls the payments account. Value enum: "flint", "merchant". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getOwner(): string|null { return $this->get('owner'); }
    public function hasOwner(): bool { return $this->has('owner'); }
}
