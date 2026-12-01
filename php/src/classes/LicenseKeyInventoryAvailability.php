<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int $available_quantity
 * @property-read InventoryRoutingSource|null $inventory_routing_source
 * @property-read string $status
 * Presence-aware response; omitted optional fields return null. */
final class LicenseKeyInventoryAvailability extends Model {
    /** @param array{'available_quantity': int, 'inventory_routing_source': mixed, 'status': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LicenseKeyInventoryAvailability')); }
    /** The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. Format: int64. minimum: 0. maximum: 9999.
     * @return int
     */
    public function getAvailableQuantity(): int { return $this->get('available_quantity'); }
    public function hasAvailableQuantity(): bool { return $this->has('available_quantity'); }
    /** Null when stock comes from a license key pool, the only stock source this object describes. anyOf[1] (Value): {@see InventoryRoutingSource}. Where an order, payment link, or reservation routes inventory from: a fixed Location, an inventory allocation policy, or one policy revision. anyOf[2] (Value): null.
     * @return InventoryRoutingSource|null
     */
    public function getInventoryRoutingSource(): InventoryRoutingSource|null { return $this->get('inventory_routing_source'); }
    public function hasInventoryRoutingSource(): bool { return $this->has('inventory_routing_source'); }
    /** Whether the pool can supply the quantity being checked. Value enum: "in_stock", "low_stock", "out_of_stock".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
