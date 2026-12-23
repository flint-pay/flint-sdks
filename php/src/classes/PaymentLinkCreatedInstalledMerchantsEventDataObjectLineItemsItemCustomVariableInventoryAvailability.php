<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int|null $available_quantity
 * @property-read InventoryRoutingSource|null $inventory_routing_source
 * @property-read string $status
 * Presence-aware response; omitted optional fields return null. */
final class PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableInventoryAvailability extends Model {
    /** @param array{'available_quantity'?: int|null, 'inventory_routing_source': mixed, 'status': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentLinkCreatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableInventoryAvailability')); }
    /**  anyOf[1] (Value): (integer or null). The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`. Format: int64. minimum: 0. maximum: 9999. anyOf[2] (Value): null.
     * @return int|null
     */
    public function getAvailableQuantity(): int|null { return $this->get('available_quantity'); }
    public function hasAvailableQuantity(): bool { return $this->has('available_quantity'); }
    /**  anyOf[1] (Value): {@see InventoryRoutingSource}. The routing source evaluated for the catalog item, payment link, or shop. For an evaluated policy, `inventory_allocation_policy_revision_id` names the revision used. `null` when the read is by a buyer or unauthenticated caller, no routing source applies, or Flint could not select one. anyOf[2] (Value): null.
     * @return InventoryRoutingSource|null
     */
    public function getInventoryRoutingSource(): InventoryRoutingSource|null { return $this->get('inventory_routing_source'); }
    public function hasInventoryRoutingSource(): bool { return $this->has('inventory_routing_source'); }
    /** Whether the line has stock or can be backordered. Value enum: "in_stock", "out_of_stock", "not_tracked", "routing_source_required", "low_stock", "backorder".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
