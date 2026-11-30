<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int|null $available_quantity
 * @property-read InventoryRoutingSourcePreviousAttributes|null $inventory_routing_source
 * @property-read string|null $status
 * Presence-aware response; omitted optional fields return null. */
final class LicenseKeyInventoryAvailabilityPreviousAttributes extends Model {
    /** @param array{'available_quantity'?: mixed, 'inventory_routing_source'?: mixed, 'status'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LicenseKeyInventoryAvailabilityPreviousAttributes')); }
    /** The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. anyOf[1] (Value): integer. The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. Format: int64. minimum: 0. maximum: 9999. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getAvailableQuantity(): int|null { return $this->get('available_quantity'); }
    public function hasAvailableQuantity(): bool { return $this->has('available_quantity'); }
    /** Null when stock comes from a license key pool, the only stock source this object describes. anyOf[1] (Value): {@see InventoryRoutingSourcePreviousAttributes}. anyOf[2] (Value): null.
     * @return InventoryRoutingSourcePreviousAttributes|null
     */
    public function getInventoryRoutingSource(): InventoryRoutingSourcePreviousAttributes|null { return $this->get('inventory_routing_source'); }
    public function hasInventoryRoutingSource(): bool { return $this->has('inventory_routing_source'); }
    /** Whether the pool can supply the quantity being checked. Value enum: "in_stock", "low_stock", "out_of_stock". anyOf[1] (Value): string. Whether the pool can supply the quantity being checked. Value enum: "in_stock", "low_stock", "out_of_stock". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getStatus(): string|null { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
