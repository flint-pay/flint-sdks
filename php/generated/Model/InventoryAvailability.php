<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $available_quantity The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`.
 * @property-read \Flint\Model\InventoryRoutingSource|null $inventory_routing_source The routing source evaluated for the catalog item, payment link, or shop. For an evaluated policy, `inventory_allocation_policy_revision_id` names the revision used. `null` when the read is by a buyer or unauthenticated caller, no routing source applies, or Flint could not select one.
 * @property-read 'in_stock'|'out_of_stock'|'not_tracked'|'routing_source_required'|'low_stock'|'backorder'|string $status Whether the line has stock or can be backordered.
 */
class InventoryAvailability extends \Flint\FlintObject
{
    protected const FIELDS = ['available_quantity', 'inventory_routing_source', 'status'];
    protected const TYPES = [
        'inventory_routing_source' => \Flint\Model\InventoryRoutingSource::class,
    ] + parent::TYPES;
}
