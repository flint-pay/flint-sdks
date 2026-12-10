[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## FulfillmentEventCreatedMerchantEvent

The `fulfillment_event.created` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. |
| `data` | Required | [FulfillmentEventCreatedMerchantEventData](../models/FulfillmentEventCreatedMerchantEventData.md#fulfillmenteventcreatedmerchanteventdata) | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/FulfillmentEventCreatedMerchantEvent.md#fulfillmenteventcreatedmerchanteventdata-fields-1). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"fulfillment_event.created"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | [FulfillmentEventCreatedMerchantEventRequest](../models/FulfillmentEventCreatedMerchantEventRequest.md#fulfillmenteventcreatedmerchanteventrequest) or null | The originating request. `null` when the event has no originating request ID. |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. |

### FulfillmentEventCreatedMerchantEvent.data fields 1

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/FulfillmentEventCreatedMerchantEvent.md#fulfillmenteventcreatedmerchanteventdata-fields-1object). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. |

### FulfillmentEventCreatedMerchantEvent.data fields 1.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### FulfillmentEventCreatedMerchantEvent.data fields 1.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `buyer_notification_behavior` | Required | string | Controls buyer email handling. Omit or use send to send when recipient, template, and deduplication rules allow it. Use suppress when another system owns buyer messaging. Values: `"send"`, `"suppress"`. |
| `created_at` | Required | string | Timeline entry creation timestamp. Format: `date-time`. |
| `current_status` | Optional | string | Subject status after the recorded transition. Values: [23 declared values](FulfillmentEventInput.md#fulfillmenteventinput-current_status-values). |
| `custom_details` | Optional | Map of string | Free-form details attached to the event. |
| `event_type` | Required | string | The delivery or fulfillment event recorded by this entry. Values: [11 declared values](#fulfillmenteventcreatedmerchanteventdata-fields-1object-event_type-values). |
| `external_event_id` | Optional | string | Event identifier assigned by that integration. |
| `external_status` | Optional | string | Status supplied by that integration before mapping to Flint's public status. |
| `external_system` | Optional | string | Integration that supplied the event. |
| `fulfillment_event_id` | Required | string | Unique identifier for this fulfillment event, prefixed `fev_`. |
| `fulfillment_id` | Required | string | ID of the fulfillment the event belongs to. |
| `location_description` | Optional | string | Where the event happened, such as `Louisville, KY`. |
| `message` | Optional | string | Human-readable text describing the event. |
| `occurred_at` | Optional | string | Provider event timestamp. Format: `date-time`. |
| `order` | Optional | [ExpandedOrderSummary](../models/ExpandedOrderSummary.md#expandedordersummary) or null | Present only when `expand` includes `order`; `null` when expanded and there is no related order. |
| `order_id` | Required | string | ID of the order the fulfillment belongs to. |
| `package_id` | Optional | string | ID of the package the event is attached to. Absent when it isn't attached to a package. |
| `previous_status` | Optional | string | Subject status before the recorded transition. Values: [23 declared values](FulfillmentEventInput.md#fulfillmenteventinput-current_status-values). |
| `quantity_effect` | Optional | string | How the transition changes fulfillment quantities. - `preserve`: Keeps the quantity assigned without marking it fulfilled. - `fulfill`: Moves the quantity from assigned to fulfilled. - `release`: Returns the assigned quantity for reassignment. Values: `"preserve"`, `"fulfill"`, `"release"`. |
| `reason` | Optional | string | Why the fulfillment was paused or an appointment was missed, when the transition recorded a reason. Values: [12 declared values](FulfillmentEventInput.md#fulfillmenteventinput-reason-values). |
| `reason_message` | Optional | string | The caller's note, or Flint's note when Flint made the change. |
| `received_at` | Optional | string | Flint receive timestamp. Format: `date-time`. |
| `shipment_id` | Optional | string | ID of the shipment the event is attached to. Absent when it isn't attached to a shipment. |
| `subject_type` | Required | string | Which resource current_status and previous_status describe. - `fulfillment`: The status belongs to the fulfillment named by fulfillment_id. - `shipment`: The status belongs to the shipment named by shipment_id. - `package`: The status belongs to the package named by package_id. Values: `"fulfillment"`, `"shipment"`, `"package"`. |

#### FulfillmentEventCreatedMerchantEvent.data fields 1.object event_type values

- `"carrier_scan"`
- `"status_changed"`
- `"shipped"`
- `"in_transit"`
- `"out_for_delivery"`
- `"delivered"`
- `"delivery_attempted"`
- `"tracking_updated"`
- `"exception"`
- `"returned"`
- `"custom"`

