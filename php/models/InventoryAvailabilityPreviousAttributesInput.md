[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## InventoryAvailabilityPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_quantity` | Optional | integer or null | The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`. `available_quantity`: [declared alternatives](../models/InventoryAvailabilityPreviousAttributesInput.md#inventoryavailabilitypreviousattributesinputavailable_quantity). |
| `inventory_routing_source` | Optional | [InventoryRoutingSourcePreviousAttributesInput](../models/InventoryRoutingSourcePreviousAttributesInput.md#inventoryroutingsourcepreviousattributesinput) or null | The routing source evaluated for the catalog item, payment link, or shop. For an evaluated policy, `inventory_allocation_policy_revision_id` names the revision used. `null` when the read is by a buyer or unauthenticated caller, no routing source applies, or Flint could not select one. |
| `status` | Optional | string or null | Whether the line has stock or can be backordered. Values: `"in_stock"`, `"out_of_stock"`, `"not_tracked"`, `"routing_source_required"`, `"low_stock"`, `"backorder"`. `status`: [declared alternatives](../models/InventoryAvailabilityPreviousAttributesInput.md#inventoryavailabilitypreviousattributesinputstatus). |

### InventoryAvailabilityPreviousAttributesInput.available_quantity

### InventoryAvailabilityPreviousAttributesInput.available_quantity variant 1

anyOf variant 1: The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`..

- Value shape: integer. The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`. The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`. Format: `int64`. minimum: `0`. maximum: `9999`. 

### InventoryAvailabilityPreviousAttributesInput.available_quantity variant 2

anyOf variant 2.

- Value shape: null. The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`. 

### InventoryAvailabilityPreviousAttributesInput.status

### InventoryAvailabilityPreviousAttributesInput.status variant 1

anyOf variant 1: Whether the line has stock or can be backordered..

- Value shape: string. Whether the line has stock or can be backordered. Values: `"in_stock"`, `"out_of_stock"`, `"not_tracked"`, `"routing_source_required"`, `"low_stock"`, `"backorder"`.

### InventoryAvailabilityPreviousAttributesInput.status variant 2

anyOf variant 2.

- Value shape: null. Whether the line has stock or can be backordered. 

