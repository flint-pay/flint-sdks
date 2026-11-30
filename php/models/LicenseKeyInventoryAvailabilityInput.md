[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LicenseKeyInventoryAvailabilityInput

Current stock of imported license keys for a purchase. Generated keys have no pool stock limit.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_quantity` | Required | integer | The number of purchase units available, including keys held for the order, capped at 9,999. The count uses whole units because fractional quantities are not supported. Format: `int64`. minimum: `0`. maximum: `9999`. |
| `inventory_routing_source` | Required | [InventoryRoutingSourceInput](../models/InventoryRoutingSourceInput.md#inventoryroutingsourceinput) or null | Null when stock comes from a license key pool, the only stock source this object describes. |
| `status` | Required | string | Whether the pool can supply the quantity being checked. Values: `"in_stock"`, `"low_stock"`, `"out_of_stock"`. |

