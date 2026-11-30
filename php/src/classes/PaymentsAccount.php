<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $owner
 * Presence-aware response; omitted optional fields return null. */
final class PaymentsAccount extends Model {
    /** @param array{'owner': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentsAccount')); }
    /** Who controls the payments account. Value enum: "flint", "merchant".
     * @return string
     */
    public function getOwner(): string { return $this->get('owner'); }
    public function hasOwner(): bool { return $this->has('owner'); }
}
