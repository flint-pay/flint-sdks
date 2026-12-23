[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## InventoryAvailabilityInput

Routed inventory and license key stock for one order line, computed at read time. Reads hold no stock.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_quantity` | Optional | integer or null | The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`. Format: `int64`. minimum: `0`. maximum: `9999`. |
| `inventory_routing_source` | Required | [InventoryRoutingSourceInput](../models/InventoryRoutingSourceInput.md#inventoryroutingsourceinput) or null | The routing source evaluated for the catalog item, payment link, or shop. For an evaluated policy, `inventory_allocation_policy_revision_id` names the revision used. `null` when the read is by a buyer or unauthenticated caller, no routing source applies, or Flint could not select one. |
| `status` | Required | string | Whether the line has stock or can be backordered. Values: `"in_stock"`, `"out_of_stock"`, `"not_tracked"`, `"routing_source_required"`, `"low_stock"`, `"backorder"`. |

