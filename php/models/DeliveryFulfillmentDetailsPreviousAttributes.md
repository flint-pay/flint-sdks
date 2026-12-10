[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## DeliveryFulfillmentDetailsPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `carrier` | Optional | string or null | Carrier responsible for the local delivery. `carrier`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1carrier). |
| `courier_pickup_at` | Optional | string or null | Time at which the courier collected the order. `courier_pickup_at`: [declared alternatives](../models/DeliveryFulfillmentDetailsPreviousAttributes.md#deliveryfulfillmentdetailspreviousattributescourier_pickup_at). |
| `courier_pickup_window_duration_seconds` | Optional | integer or null | Width of the promised courier pickup window, from 0 to 86400 seconds. `courier_pickup_window_duration_seconds`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1courier_pickup_window_duration_seconds). |
| `courier_provider_name` | Optional | string or null | Delivery network or merchant fleet provider handling the job. `courier_provider_name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1courier_provider_name). |
| `courier_support_phone` | Optional | string or null | Buyer-safe support number for the courier or merchant fleet. `courier_support_phone`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1courier_support_phone). |
| `delivered_at` | Optional | string or null | When the items were delivered, in RFC3339 format. `delivered_at`: [declared alternatives](../models/DeliveryFulfillmentDetailsPreviousAttributes.md#deliveryfulfillmentdetailspreviousattributesdelivered_at). |
| `delivery_due_at` | Optional | string or null | Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. `delivery_due_at`: [declared alternatives](../models/DeliveryFulfillmentDetailsPreviousAttributes.md#deliveryfulfillmentdetailspreviousattributesdelivery_due_at). |
| `dispatched_at` | Optional | string or null | When the delivery was dispatched, in RFC3339 format. `dispatched_at`: [declared alternatives](../models/DeliveryFulfillmentDetailsPreviousAttributes.md#deliveryfulfillmentdetailspreviousattributesdispatched_at). |
| `dropoff_notes` | Optional | string or null | Driver-facing notes for the final handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `dropoff_notes`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1dropoff_notes). |
| `external_delivery_id` | Optional | string or null | Stable delivery job ID owned by the courier or merchant dispatch system. `external_delivery_id`: [declared alternatives](../models/DeliveryFulfillmentDetailsPreviousAttributes.md#deliveryfulfillmentdetailspreviousattributesexternal_delivery_id). |
| `instructions` | Optional | string or null | Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `instructions`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1instructions). |
| `no_contact` | Optional | boolean or null | Whether the buyer requested a no-contact handoff. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `no_contact`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1no_contact). |
| `prep_time_duration_seconds` | Optional | integer or null | Expected preparation time before courier pickup, from 0 to 86400 seconds. `prep_time_duration_seconds`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1prep_time_duration_seconds). |
| `ready_at` | Optional | string or null | Time at which the order became ready for courier pickup. `ready_at`: [declared alternatives](../models/DeliveryFulfillmentDetailsPreviousAttributes.md#deliveryfulfillmentdetailspreviousattributesready_at). |
| `service_area_id` | Optional | string or null | Delivery service area assigned to this fulfillment. `service_area_id`: [declared alternatives](../models/DeliveryFulfillmentDetailsPreviousAttributes.md#deliveryfulfillmentdetailspreviousattributesservice_area_id). |
| `timezone` | Optional | string or null | Timezone used to display the local delivery window. Uses an IANA time zone name. `timezone`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1timezone). |
| `tracking_url` | Optional | string or null | Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. `tracking_url`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1tracking_url). |
| `window_end_at` | Optional | string or null | End of the promised delivery window, in RFC3339 format. `window_end_at`: [declared alternatives](../models/DeliveryFulfillmentDetailsPreviousAttributes.md#deliveryfulfillmentdetailspreviousattributeswindow_end_at). |
| `window_start_at` | Optional | string or null | Start of the promised delivery window, in RFC3339 format. `window_start_at`: [declared alternatives](../models/DeliveryFulfillmentDetailsPreviousAttributes.md#deliveryfulfillmentdetailspreviousattributeswindow_start_at). |

### DeliveryFulfillmentDetailsPreviousAttributes.carrier

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.carrier](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1carrier).

### DeliveryFulfillmentDetailsPreviousAttributes.courier_pickup_at

### DeliveryFulfillmentDetailsPreviousAttributes.courier_pickup_at variant 1

anyOf variant 1: Time at which the courier collected the order..

- Value shape: string. Time at which the courier collected the order. Time at which the courier collected the order. Format: `date-time`. 

### DeliveryFulfillmentDetailsPreviousAttributes.courier_pickup_at variant 2

anyOf variant 2.

- Value shape: null. Time at which the courier collected the order. 

### DeliveryFulfillmentDetailsPreviousAttributes.courier_pickup_window_duration_seconds

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_pickup_window_duration_seconds](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1courier_pickup_window_duration_seconds).

### DeliveryFulfillmentDetailsPreviousAttributes.courier_provider_name

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_provider_name](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1courier_provider_name).

### DeliveryFulfillmentDetailsPreviousAttributes.courier_support_phone

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.courier_support_phone](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1courier_support_phone).

### DeliveryFulfillmentDetailsPreviousAttributes.delivered_at

### DeliveryFulfillmentDetailsPreviousAttributes.delivered_at variant 1

anyOf variant 1: When the items were delivered, in RFC3339 format..

- Value shape: string. When the items were delivered, in RFC3339 format. When the items were delivered, in RFC3339 format. Format: `date-time`. 

### DeliveryFulfillmentDetailsPreviousAttributes.delivered_at variant 2

anyOf variant 2.

- Value shape: null. When the items were delivered, in RFC3339 format. 

### DeliveryFulfillmentDetailsPreviousAttributes.delivery_due_at

### DeliveryFulfillmentDetailsPreviousAttributes.delivery_due_at variant 1

anyOf variant 1: Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up..

- Value shape: string. Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. Format: `date-time`. 

### DeliveryFulfillmentDetailsPreviousAttributes.delivery_due_at variant 2

anyOf variant 2.

- Value shape: null. Time by which the order should be delivered. Passing it does not change status or emit an event automatically; the merchant decides how to follow up. 

### DeliveryFulfillmentDetailsPreviousAttributes.dispatched_at

### DeliveryFulfillmentDetailsPreviousAttributes.dispatched_at variant 1

anyOf variant 1: When the delivery was dispatched, in RFC3339 format..

- Value shape: string. When the delivery was dispatched, in RFC3339 format. When the delivery was dispatched, in RFC3339 format. Format: `date-time`. 

### DeliveryFulfillmentDetailsPreviousAttributes.dispatched_at variant 2

anyOf variant 2.

- Value shape: null. When the delivery was dispatched, in RFC3339 format. 

### DeliveryFulfillmentDetailsPreviousAttributes.dropoff_notes

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.dropoff_notes](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1dropoff_notes).

### DeliveryFulfillmentDetailsPreviousAttributes.external_delivery_id

### DeliveryFulfillmentDetailsPreviousAttributes.external_delivery_id variant 1

anyOf variant 1: Stable delivery job ID owned by the courier or merchant dispatch system..

- Value shape: string. Stable delivery job ID owned by the courier or merchant dispatch system. Stable delivery job ID owned by the courier or merchant dispatch system. maxLength: `255`. 

### DeliveryFulfillmentDetailsPreviousAttributes.external_delivery_id variant 2

anyOf variant 2.

- Value shape: null. Stable delivery job ID owned by the courier or merchant dispatch system. 

### DeliveryFulfillmentDetailsPreviousAttributes.instructions

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.instructions](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1instructions).

### DeliveryFulfillmentDetailsPreviousAttributes.no_contact

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.no_contact](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1no_contact).

### DeliveryFulfillmentDetailsPreviousAttributes.prep_time_duration_seconds

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.prep_time_duration_seconds](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1prep_time_duration_seconds).

### DeliveryFulfillmentDetailsPreviousAttributes.ready_at

### DeliveryFulfillmentDetailsPreviousAttributes.ready_at variant 1

anyOf variant 1: Time at which the order became ready for courier pickup..

- Value shape: string. Time at which the order became ready for courier pickup. Time at which the order became ready for courier pickup. Format: `date-time`. 

### DeliveryFulfillmentDetailsPreviousAttributes.ready_at variant 2

anyOf variant 2.

- Value shape: null. Time at which the order became ready for courier pickup. 

### DeliveryFulfillmentDetailsPreviousAttributes.service_area_id

### DeliveryFulfillmentDetailsPreviousAttributes.service_area_id variant 1

anyOf variant 1: Delivery service area assigned to this fulfillment..

- Value shape: string. Delivery service area assigned to this fulfillment. 

### DeliveryFulfillmentDetailsPreviousAttributes.service_area_id variant 2

anyOf variant 2.

- Value shape: null. Delivery service area assigned to this fulfillment. 

### DeliveryFulfillmentDetailsPreviousAttributes.timezone

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.timezone](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1timezone).

### DeliveryFulfillmentDetailsPreviousAttributes.tracking_url

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.local_delivery_details variant 1.tracking_url](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1local_delivery_details-variant-1tracking_url).

### DeliveryFulfillmentDetailsPreviousAttributes.window_end_at

### DeliveryFulfillmentDetailsPreviousAttributes.window_end_at variant 1

anyOf variant 1: End of the promised delivery window, in RFC3339 format..

- Value shape: string. End of the promised delivery window, in RFC3339 format. End of the promised delivery window, in RFC3339 format. Format: `date-time`. 

### DeliveryFulfillmentDetailsPreviousAttributes.window_end_at variant 2

anyOf variant 2.

- Value shape: null. End of the promised delivery window, in RFC3339 format. 

### DeliveryFulfillmentDetailsPreviousAttributes.window_start_at

### DeliveryFulfillmentDetailsPreviousAttributes.window_start_at variant 1

anyOf variant 1: Start of the promised delivery window, in RFC3339 format..

- Value shape: string. Start of the promised delivery window, in RFC3339 format. Start of the promised delivery window, in RFC3339 format. Format: `date-time`. 

### DeliveryFulfillmentDetailsPreviousAttributes.window_start_at variant 2

anyOf variant 2.

- Value shape: null. Start of the promised delivery window, in RFC3339 format. 

