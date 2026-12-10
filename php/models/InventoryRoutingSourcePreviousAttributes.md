[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## InventoryRoutingSourcePreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `inventory_allocation_policy_id` | Optional | string or null | ID of the allocation policy that routes demand. `inventory_allocation_policy_id`: [declared alternatives](../models/InventoryRoutingSourcePreviousAttributes.md#inventoryroutingsourcepreviousattributesinventory_allocation_policy_id). |
| `inventory_allocation_policy_revision_id` | Optional | string or null | ID of the allocation policy revision that routes demand. `inventory_allocation_policy_revision_id`: [declared alternatives](../models/InventoryRoutingSourcePreviousAttributes.md#inventoryroutingsourcepreviousattributesinventory_allocation_policy_revision_id). |
| `location_id` | Optional | string or null | ID of the fixed Location that serves all demand. `location_id`: [declared alternatives](../models/InventoryRoutingSourcePreviousAttributes.md#inventoryroutingsourcepreviousattributeslocation_id). |
| `type` | Optional | string or null | How Flint routes demand to Locations. Values: `"fixed_location"`, `"policy"`, `"policy_revision"`. `type`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_routing_source-variant-1type). |

### InventoryRoutingSourcePreviousAttributes.inventory_allocation_policy_id

### InventoryRoutingSourcePreviousAttributes.inventory_allocation_policy_id variant 1

anyOf variant 1: ID of the allocation policy that routes demand..

- Value shape: string. ID of the allocation policy that routes demand. 

### InventoryRoutingSourcePreviousAttributes.inventory_allocation_policy_id variant 2

anyOf variant 2.

- Value shape: null. ID of the allocation policy that routes demand. 

### InventoryRoutingSourcePreviousAttributes.inventory_allocation_policy_revision_id

### InventoryRoutingSourcePreviousAttributes.inventory_allocation_policy_revision_id variant 1

anyOf variant 1: ID of the allocation policy revision that routes demand..

- Value shape: string. ID of the allocation policy revision that routes demand. 

### InventoryRoutingSourcePreviousAttributes.inventory_allocation_policy_revision_id variant 2

anyOf variant 2.

- Value shape: null. ID of the allocation policy revision that routes demand. 

### InventoryRoutingSourcePreviousAttributes.location_id

### InventoryRoutingSourcePreviousAttributes.location_id variant 1

anyOf variant 1: ID of the fixed Location that serves all demand..

- Value shape: string. ID of the fixed Location that serves all demand. 

### InventoryRoutingSourcePreviousAttributes.location_id variant 2

anyOf variant 2.

- Value shape: null. ID of the fixed Location that serves all demand. 

### InventoryRoutingSourcePreviousAttributes.type

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.inventory_routing_source variant 1.type](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesinventory_routing_source-variant-1type).

