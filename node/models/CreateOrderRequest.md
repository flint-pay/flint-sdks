[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateOrderRequest

The request body for: Create order.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `buyer_note` | Optional | string | A note to the buyer. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `1000`. |
| `client_reference` | Optional | string | Your reference for the buyer or cart. Requires an API key or partner app token. Send 1 to 255 characters without a NUL character. Flint preserves every character, and the reference cannot change after creation. minLength: `1`. maxLength: `255`. |
| `customer_id` | Optional | string | ID of the customer this order belongs to. minLength: `1`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `delivery` | Optional | [OrderDeliveryRequest](../models/OrderDeliveryRequest.md#orderdeliveryrequest) | Quotes the exact delivery method and atomically selects it with its charge and inventory hold. Requires orders-write and delivery-write. Shipment and local delivery with one choice group are supported. Cannot be combined with delivery_destination or handover. Complete delivery preference to quote and select together with the order's delivery charge and inventory hold. |
| `delivery_destination` | Optional | [OrderDeliveryDestinationRequest](../models/OrderDeliveryDestinationRequest.md#orderdeliverydestinationrequest) | Shipment or local-delivery destination for an order created without a delivery selection. The delivery destination you set when creating or updating an order, with an address and an optional recipient. |
| `discounts` | Optional | Array of [CreateOrderDiscount](../models/CreateOrderDiscount.md#createorderdiscount) | Discounts applied to the order, each with its amount, status, and the line items and charges it covers. |
| `external_reference_id` | Optional | string | Caller-owned identifier for this resource in an external system. minLength: `1`. maxLength: `255`. Example: `"warehouse-1842"`. |
| `handover` | Optional | [OrderHandover](../models/OrderHandover.md#orderhandover) | Sets the location where the buyer receives the goods. Choose carry_out to hand them over at payment or pickup to hold them for collection. Neither requires a delivery selection. Cannot be combined with delivery_destination. How the buyer receives goods at a location in place of a delivery selection. `handover`: [declared alternatives](../models/CreateOrderRequest.md#createorderrequesthandover). |
| `internal_note` | Optional | string | A note for your team. Buyer reads leave it out. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `1000`. |
| `inventory_routing_source` | Optional | [InventoryRoutingSourceRequest](../models/InventoryRoutingSourceRequest.md#inventoryroutingsourcerequest) | Where tracked demand is routed. When no source is stored or sent, Flint uses settings.inventory.default_routing_source, then the active Location in the current environment that has had inventory allocation enabled the longest. If no Location is eligible, send a routing source or configure the merchant default. The order stores the resolved source. Where you want inventory routed from: a fixed Location, an inventory allocation policy, or one policy revision, selected by `type`. |
| `line_items` | Required | Array of [CreateOrderLineItemRequest](../models/CreateOrderLineItemRequest.md#createorderlineitemrequest) | Items the order sells, each with its pricing, tax, and fulfillment quantities. minItems: `1`. |
| `metadata` | Optional | [MetadataMap](../models/MetadataMap.md#metadatamap) | Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Caller-owned key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. maxProperties: `50`. Map values: minLength: `1`. maxLength: `4096`. `metadata`: [field definitions](../models/CreateBundleRequest.md#createbundlerequestmetadata). |
| `requested_tip` | Optional | [CreateOrderTip](../models/CreateOrderTip.md#createordertip) | Optional requested tip. Its effective amount must satisfy the CreateOrderTip limit. Requested tip expressed as either a flat amount or a percentage. Send exactly one of amount_money or percent. |
| `tax` | Optional | [OrderTaxRequest](../models/OrderTaxRequest.md#ordertaxrequest) | Tax settings for the order. Tax settings for a new order: whether tax is enabled, its calculation, location, and exemption selection. |

### CreateOrderRequest.handover

Sets the location where the buyer receives the goods. Choose carry_out to hand them over at payment or pickup to hold them for collection. Neither requires a delivery selection. Cannot be combined with delivery_destination. How the buyer receives goods at a location in place of a delivery selection.

Field definitions: [shared fields](OrderHandoverRequestInput.md#orderhandoverrequestinput).

### CreateOrderRequest.handover variant 1: `type` = `"carry_out"`

oneOf with type: "carry_out": How the buyer receives goods at a location in place of a delivery selection..

- Constraints for `type`: Values: `"carry_out"`.

### CreateOrderRequest.handover variant 2: `type` = `"pickup"`

oneOf with type: "pickup": How the buyer receives goods at a location in place of a delivery selection..

- Constraints for `type`: Values: `"pickup"`.

### CreateOrderRequest.metadata

Field definitions: [CreateBundleRequest.metadata](../models/CreateBundleRequest.md#createbundlerequestmetadata).

