[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## InventoryAvailabilityPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_quantity` | Optional | integer or null | The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`. `available_quantity`: [declared alternatives](../models/InventoryAvailabilityPreviousAttributes.md#inventoryavailabilitypreviousattributesavailable_quantity). |
| `inventory_routing_source` | Optional | [InventoryRoutingSourcePreviousAttributes](../models/InventoryRoutingSourcePreviousAttributes.md#inventoryroutingsourcepreviousattributes) or null | The routing source evaluated for the catalog item, payment link, or shop. For an evaluated policy, `inventory_allocation_policy_revision_id` names the revision used. `null` when the read is by a buyer or unauthenticated caller, no routing source applies, or Flint could not select one. `inventory_routing_source`: [declared alternatives](../models/InventoryAvailabilityPreviousAttributes.md#inventoryavailabilitypreviousattributesinventory_routing_source). |
| `status` | Optional | string or null | Whether the line has stock or can be backordered. Values: `"in_stock"`, `"out_of_stock"`, `"not_tracked"`, `"routing_source_required"`, `"low_stock"`, `"backorder"`. `status`: [declared alternatives](../models/InventoryAvailabilityPreviousAttributes.md#inventoryavailabilitypreviousattributesstatus). |

### InventoryAvailabilityPreviousAttributes.available_quantity

### InventoryAvailabilityPreviousAttributes.available_quantity variant 1

anyOf variant 1: The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`..

- Value shape: integer. The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`. The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`. Format: `int64`. minimum: `0`. maximum: `9999`. 

### InventoryAvailabilityPreviousAttributes.available_quantity variant 2

anyOf variant 2.

- Value shape: null. The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`. 

### InventoryAvailabilityPreviousAttributes.inventory_routing_source

The routing source evaluated for the catalog item, payment link, or shop. For an evaluated policy, `inventory_allocation_policy_revision_id` names the revision used. `null` when the read is by a buyer or unauthenticated caller, no routing source applies, or Flint could not select one.

Field definitions: [shared fields](OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_routing_source).

### InventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1

anyOf InventoryRoutingSourcePreviousAttributes.

- Optional: `inventory_allocation_policy_id`, `inventory_allocation_policy_revision_id`, `location_id`, `type`.

### InventoryAvailabilityPreviousAttributes.inventory_routing_source variant 2

anyOf variant 2.

- Undeclared: `inventory_allocation_policy_id`, `inventory_allocation_policy_revision_id`, `location_id`, `type`.
- Value shape: null. The routing source evaluated for the catalog item, payment link, or shop. For an evaluated policy, `inventory_allocation_policy_revision_id` names the revision used. `null` when the read is by a buyer or unauthenticated caller, no routing source applies, or Flint could not select one. 

### InventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.inventory_allocation_policy_id

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.inventory_allocation_policy_id](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_routing_source-variant-1inventory_allocation_policy_id).

### InventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.inventory_allocation_policy_revision_id

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.inventory_allocation_policy_revision_id](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_routing_source-variant-1inventory_allocation_policy_revision_id).

### InventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.location_id

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.location_id](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_routing_source-variant-1location_id).

### InventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.type

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.type](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_routing_source-variant-1type).

### InventoryAvailabilityPreviousAttributes.status

### InventoryAvailabilityPreviousAttributes.status variant 1

anyOf variant 1: Whether the line has stock or can be backordered..

- Value shape: string. Whether the line has stock or can be backordered. Values: `"in_stock"`, `"out_of_stock"`, `"not_tracked"`, `"routing_source_required"`, `"low_stock"`, `"backorder"`.

### InventoryAvailabilityPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. Whether the line has stock or can be backordered. 

