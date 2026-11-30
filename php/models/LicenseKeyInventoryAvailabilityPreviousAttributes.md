[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LicenseKeyInventoryAvailabilityPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_quantity` | Optional | integer or null | The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. `available_quantity`: [declared alternatives](../models/LicenseKeyInventoryAvailabilityPreviousAttributes.md#licensekeyinventoryavailabilitypreviousattributesavailable_quantity). |
| `inventory_routing_source` | Optional | [InventoryRoutingSourcePreviousAttributes](../models/InventoryRoutingSourcePreviousAttributes.md#inventoryroutingsourcepreviousattributes) or null | Null when stock comes from a license key pool, the only stock source this object describes. `inventory_routing_source`: [declared alternatives](../models/LicenseKeyInventoryAvailabilityPreviousAttributes.md#licensekeyinventoryavailabilitypreviousattributesinventory_routing_source). |
| `status` | Optional | string or null | Whether the pool can supply the quantity being checked. Values: `"in_stock"`, `"low_stock"`, `"out_of_stock"`. `status`: [declared alternatives](../models/LicenseKeyInventoryAvailabilityPreviousAttributes.md#licensekeyinventoryavailabilitypreviousattributesstatus). |

### LicenseKeyInventoryAvailabilityPreviousAttributes.available_quantity

### LicenseKeyInventoryAvailabilityPreviousAttributes.available_quantity variant 1

anyOf variant 1: The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported..

- Value shape: integer. The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. Format: `int64`. minimum: `0`. maximum: `9999`. 

### LicenseKeyInventoryAvailabilityPreviousAttributes.available_quantity variant 2

anyOf variant 2.

- Value shape: null. The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. 

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source

Null when stock comes from a license key pool, the only stock source this object describes.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `inventory_allocation_policy_id` | Conditional | string or null | ID of the allocation policy that routes demand. `inventory_allocation_policy_id`: [declared alternatives](../models/LicenseKeyInventoryAvailabilityPreviousAttributes.md#licensekeyinventoryavailabilitypreviousattributesinventory_routing_source-variant-1inventory_allocation_policy_id). |
| `inventory_allocation_policy_revision_id` | Conditional | string or null | ID of the allocation policy revision that routes demand. `inventory_allocation_policy_revision_id`: [declared alternatives](../models/LicenseKeyInventoryAvailabilityPreviousAttributes.md#licensekeyinventoryavailabilitypreviousattributesinventory_routing_source-variant-1inventory_allocation_policy_revision_id). |
| `location_id` | Conditional | string or null | ID of the fixed Location that serves all demand. `location_id`: [declared alternatives](../models/LicenseKeyInventoryAvailabilityPreviousAttributes.md#licensekeyinventoryavailabilitypreviousattributesinventory_routing_source-variant-1location_id). |
| `type` | Conditional | string or null | How Flint routes demand to Locations. Values: `"fixed_location"`, `"policy"`, `"policy_revision"`. `type`: [declared alternatives](../models/InventoryRoutingSourcePreviousAttributes.md#inventoryroutingsourcepreviousattributestype). |

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1

anyOf InventoryRoutingSourcePreviousAttributes.

- Optional: `inventory_allocation_policy_id`, `inventory_allocation_policy_revision_id`, `location_id`, `type`.

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source variant 2

anyOf variant 2.

- Undeclared: `inventory_allocation_policy_id`, `inventory_allocation_policy_revision_id`, `location_id`, `type`.
- Value shape: null. Null when stock comes from a license key pool, the only stock source this object describes. 

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.inventory_allocation_policy_id

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.inventory_allocation_policy_id variant 1

anyOf variant 1: ID of the allocation policy that routes demand..

- Value shape: string. ID of the allocation policy that routes demand. ID of the allocation policy that routes demand. Example: `"invp_01KEZF7C0076BZX855WAGC5SQK"`. 

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.inventory_allocation_policy_id variant 2

anyOf variant 2.

- Value shape: null. ID of the allocation policy that routes demand. 

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.inventory_allocation_policy_revision_id

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.inventory_allocation_policy_revision_id variant 1

anyOf variant 1: ID of the allocation policy revision that routes demand..

- Value shape: string. ID of the allocation policy revision that routes demand. ID of the allocation policy revision that routes demand. Example: `"invpv_01KEZF7C00JSFTTBKC1JY614JJ"`. 

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.inventory_allocation_policy_revision_id variant 2

anyOf variant 2.

- Value shape: null. ID of the allocation policy revision that routes demand. 

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.location_id

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.location_id variant 1

anyOf variant 1: ID of the fixed Location that serves all demand..

- Value shape: string. ID of the fixed Location that serves all demand. ID of the fixed Location that serves all demand. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. 

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.location_id variant 2

anyOf variant 2.

- Value shape: null. ID of the fixed Location that serves all demand. 

### LicenseKeyInventoryAvailabilityPreviousAttributes.inventory_routing_source variant 1.type

Declared alternatives: [InventoryRoutingSourcePreviousAttributes.type](../models/InventoryRoutingSourcePreviousAttributes.md#inventoryroutingsourcepreviousattributestype).

### LicenseKeyInventoryAvailabilityPreviousAttributes.status

### LicenseKeyInventoryAvailabilityPreviousAttributes.status variant 1

anyOf variant 1: Whether the pool can supply the quantity being checked..

- Value shape: string. Whether the pool can supply the quantity being checked. Values: `"in_stock"`, `"low_stock"`, `"out_of_stock"`.

### LicenseKeyInventoryAvailabilityPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. Whether the pool can supply the quantity being checked. 

