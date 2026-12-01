[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentLinkLineItemsItemBundleInventoryAvailability

Current stock in purchase units for a fixed variant or bundle on merchant reads. Omitted for event tiers, ad hoc and variant choice lines, and when stock could not be read.

Routed inventory and license key stock for one order line, computed at read time. Reads hold no stock.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_quantity` | Optional | (integer or null) or null | `available_quantity`: [declared alternatives](../models/PaymentLinkLineItemsItemBundleInventoryAvailability.md#paymentlinklineitemsitembundleinventoryavailabilityavailable_quantity). |
| `inventory_routing_source` | Required | [InventoryRoutingSource](../models/InventoryRoutingSource.md#inventoryroutingsource) or null |  |
| `status` | Required | string | Whether the line has stock or can be backordered. Values: `"in_stock"`, `"out_of_stock"`, `"not_tracked"`, `"routing_source_required"`, `"low_stock"`, `"backorder"`. |

### PaymentLinkLineItemsItemBundleInventoryAvailability.available_quantity

### PaymentLinkLineItemsItemBundleInventoryAvailability.available_quantity variant 1

anyOf variant 1.

- Value shape: (integer or null). The largest whole quantity one order line can buy, capped at 9,999. Zero when the line can only be backordered. For a bundle this counts whole bundles. When both routed inventory and imported license keys apply, Flint uses the lower quantity. Availability accounts for offered delivery methods where applicable and includes backorders only when checkout can accept them. Held and committed stock is excluded. `null` when `status` is `not_tracked` or `routing_source_required`. On product and bundle catalog reads, the count is available to Dashboard users and credentials with `commerce.inventory.read` or `commerce.inventory.write`. Format: `int64`. minimum: `0`. maximum: `9999`. 

### PaymentLinkLineItemsItemBundleInventoryAvailability.available_quantity variant 2

anyOf variant 2.

- Value shape: null.  

