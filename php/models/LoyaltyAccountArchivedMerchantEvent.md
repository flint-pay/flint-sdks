[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyAccountArchivedMerchantEvent

The `loyalty_account.archived` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. |
| `data` | Required | [LoyaltyAccountArchivedMerchantEventData](../models/LoyaltyAccountArchivedMerchantEventData.md#loyaltyaccountarchivedmerchanteventdata) | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/LoyaltyAccountArchivedMerchantEvent.md#loyaltyaccountarchivedmerchanteventdata-fields-1). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"loyalty_account.archived"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | [LoyaltyAccountArchivedMerchantEventRequest](../models/LoyaltyAccountArchivedMerchantEventRequest.md#loyaltyaccountarchivedmerchanteventrequest) or null | The originating request. `null` when the event has no originating request ID. |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. |

### LoyaltyAccountArchivedMerchantEvent.data fields 1

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/LoyaltyAccountArchivedMerchantEvent.md#loyaltyaccountarchivedmerchanteventdata-fields-1object). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/LoyaltyAccountArchivedMerchantEvent.md#loyaltyaccountarchivedmerchanteventdata-fields-1previous_attributes). |

### LoyaltyAccountArchivedMerchantEvent.data fields 1.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](LoyaltyAccount.md#loyaltyaccount).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.object.metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Field definitions: [shared fields](LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributes).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.archived_reason

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.archived_reason](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesarchived_reason).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.available_points

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.available_points](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesavailable_points).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.created_at

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.created_at](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributescreated_at).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.customer_id

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.customer_id](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributescustomer_id).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.enrolled_at

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.enrolled_at](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesenrolled_at).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.last_activity_at

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.last_activity_at](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributeslast_activity_at).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.lifetime_points

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.lifetime_points](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributeslifetime_points).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.loyalty_account_id

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.loyalty_account_id](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesloyalty_account_id).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.loyalty_program_id

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.loyalty_program_id](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesloyalty_program_id).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.metadata

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.points_balance

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.points_balance](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributespoints_balance).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.reserved_points

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.reserved_points](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesreserved_points).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.status

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.status](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesstatus).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.updated_at

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.updated_at](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributesupdated_at).

### LoyaltyAccountArchivedMerchantEvent.data fields 1.previous_attributes.version

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.version](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version).

