<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int|null $available_quantity
 * @property-read array{'inventory_allocation_policy_id'?: string, 'inventory_allocation_policy_revision_id'?: string, 'location_id'?: string, 'type': string, ...}|object|null $inventory_routing_source
 * @property-read string $status
 * Presence-aware input; omitted fields throw when accessed. */
final class InventoryAvailabilityInput extends Model {
    /** @param array{'available_quantity'?: int|null, 'inventory_routing_source': array{'inventory_allocation_policy_id'?: string, 'inventory_allocation_policy_revision_id'?: string, 'location_id'?: string, 'type': string, ...}|object|null, 'status': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('InventoryAvailabilityInput')); }
    /** The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`. Format: int64. minimum: 0. maximum: 9999.
     * @return int|null
     * @throws SdkError When available_quantity is omitted; use hasAvailableQuantity() or valueOrDefault().
     */
    public function getAvailableQuantity(): int|null { return $this->get('available_quantity'); }
    public function hasAvailableQuantity(): bool { return $this->has('available_quantity'); }
    /** The routing source evaluated for the catalog item, payment link, or shop. For an evaluated policy, `inventory_allocation_policy_revision_id` names the revision used. `null` when the read is by a buyer or unauthenticated caller, no routing source applies, or Flint could not select one. anyOf[1] (Value): {@see InventoryRoutingSourceInput}. Where an order, payment link, or reservation routes inventory from: a fixed Location, an inventory allocation policy, or one policy revision. anyOf[2] (Value): null.
     * @return array{'inventory_allocation_policy_id'?: string, 'inventory_allocation_policy_revision_id'?: string, 'location_id'?: string, 'type': string, ...}|object|null
     * @throws SdkError When inventory_routing_source is omitted; use hasInventoryRoutingSource() or valueOrDefault().
     */
    public function getInventoryRoutingSource(): mixed { return $this->get('inventory_routing_source'); }
    public function hasInventoryRoutingSource(): bool { return $this->has('inventory_routing_source'); }
    /** Whether the line has stock or can be backordered. Value enum: "in_stock", "out_of_stock", "not_tracked", "routing_source_required", "low_stock", "backorder".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
