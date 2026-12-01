[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LicenseKeyInventoryAvailabilityPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_quantity` | Optional | integer or null | The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. `available_quantity`: [declared alternatives](../models/LicenseKeyInventoryAvailabilityPreviousAttributesInput.md#licensekeyinventoryavailabilitypreviousattributesinputavailable_quantity). |
| `inventory_routing_source` | Optional | [InventoryRoutingSourcePreviousAttributesInput](../models/InventoryRoutingSourcePreviousAttributesInput.md#inventoryroutingsourcepreviousattributesinput) or null | Null when stock comes from a license key pool, the only stock source this object describes. |
| `status` | Optional | string or null | Whether the pool can supply the quantity being checked. Values: `"in_stock"`, `"low_stock"`, `"out_of_stock"`. `status`: [declared alternatives](../models/LicenseKeyInventoryAvailabilityPreviousAttributesInput.md#licensekeyinventoryavailabilitypreviousattributesinputstatus). |

### LicenseKeyInventoryAvailabilityPreviousAttributesInput.available_quantity

### LicenseKeyInventoryAvailabilityPreviousAttributesInput.available_quantity variant 1

anyOf variant 1: The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported..

- Value shape: integer. The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. Format: `int64`. minimum: `0`. maximum: `9999`. 

### LicenseKeyInventoryAvailabilityPreviousAttributesInput.available_quantity variant 2

anyOf variant 2.

- Value shape: null. The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. 

### LicenseKeyInventoryAvailabilityPreviousAttributesInput.status

### LicenseKeyInventoryAvailabilityPreviousAttributesInput.status variant 1

anyOf variant 1: Whether the pool can supply the quantity being checked..

- Value shape: string. Whether the pool can supply the quantity being checked. Values: `"in_stock"`, `"low_stock"`, `"out_of_stock"`.

### LicenseKeyInventoryAvailabilityPreviousAttributesInput.status variant 2

anyOf variant 2.

- Value shape: null. Whether the pool can supply the quantity being checked. 

