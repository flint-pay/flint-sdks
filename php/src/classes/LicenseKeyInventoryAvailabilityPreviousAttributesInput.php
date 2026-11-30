<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int|null $available_quantity
 * @property-read InventoryRoutingSourcePreviousAttributesInput|array<array-key, mixed>|\stdClass|null $inventory_routing_source
 * @property-read string|null $status
 * Presence-aware input; omitted fields throw when accessed. */
final class LicenseKeyInventoryAvailabilityPreviousAttributesInput extends Model {
    /** @param array{'available_quantity'?: int|null, 'inventory_routing_source'?: InventoryRoutingSourcePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'status'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LicenseKeyInventoryAvailabilityPreviousAttributesInput')); }
    /** The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. anyOf[1] (Value): integer. The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. Format: int64. minimum: 0. maximum: 9999. anyOf[2] (Value): null.
     * @return int|null
     * @throws SdkError When available_quantity is omitted; use hasAvailableQuantity() or valueOrDefault().
     */
    public function getAvailableQuantity(): mixed { return $this->get('available_quantity'); }
    public function hasAvailableQuantity(): bool { return $this->has('available_quantity'); }
    /** Null when stock comes from a license key pool, the only stock source this object describes. anyOf[1] (Value): {@see InventoryRoutingSourcePreviousAttributesInput}. anyOf[2] (Value): null.
     * @return InventoryRoutingSourcePreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When inventory_routing_source is omitted; use hasInventoryRoutingSource() or valueOrDefault().
     */
    public function getInventoryRoutingSource(): mixed { return $this->get('inventory_routing_source'); }
    public function hasInventoryRoutingSource(): bool { return $this->has('inventory_routing_source'); }
    /** Whether the pool can supply the quantity being checked. Value enum: "in_stock", "low_stock", "out_of_stock". anyOf[1] (Value): string. Whether the pool can supply the quantity being checked. Value enum: "in_stock", "low_stock", "out_of_stock". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): mixed { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
