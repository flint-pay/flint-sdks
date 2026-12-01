<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $owner
 * Presence-aware input; omitted fields throw when accessed. */
final class PaymentsAccountPreviousAttributesInput extends Model {
    /** @param array{'owner'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentsAccountPreviousAttributesInput')); }
    /** Who controls the payments account. Value enum: "flint", "merchant". anyOf[1] (Value): string. Who controls the payments account. Value enum: "flint", "merchant". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When owner is omitted; use hasOwner() or valueOrDefault().
     */
    public function getOwner(): mixed { return $this->get('owner'); }
    public function hasOwner(): bool { return $this->has('owner'); }
}
