[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyProgramArchivedMerchantEvent

The `loyalty_program.archived` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. |
| `data` | Required | [LoyaltyProgramArchivedMerchantEventData](../models/LoyaltyProgramArchivedMerchantEventData.md#loyaltyprogramarchivedmerchanteventdata) | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/LoyaltyProgramArchivedMerchantEvent.md#loyaltyprogramarchivedmerchanteventdata-fields-1). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"loyalty_program.archived"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | [LoyaltyProgramArchivedMerchantEventRequest](../models/LoyaltyProgramArchivedMerchantEventRequest.md#loyaltyprogramarchivedmerchanteventrequest) or null | The originating request. `null` when the event has no originating request ID. |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. |

### LoyaltyProgramArchivedMerchantEvent.data fields 1

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/LoyaltyProgramArchivedMerchantEvent.md#loyaltyprogramarchivedmerchanteventdata-fields-1object). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/LoyaltyProgramArchivedMerchantEvent.md#loyaltyprogramarchivedmerchanteventdata-fields-1previous_attributes). |

### LoyaltyProgramArchivedMerchantEvent.data fields 1.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](LoyaltyProgram.md#loyaltyprogram).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.object.earning_rules[]

Declared alternatives: [LoyaltyProgramResponse.data.earning_rules[]](../models/LoyaltyProgramResponse.md#loyaltyprogramresponsedataearning_rules).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.object.metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Field definitions: [shared fields](LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributes).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.previous_attributes.automatic_enrollment_enabled

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.automatic_enrollment_enabled](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesautomatic_enrollment_enabled).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.previous_attributes.created_at

Declared alternatives: [LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.created_at](../models/LoyaltyAccountArchivedMerchantEventDataPreviousAttributes.md#loyaltyaccountarchivedmerchanteventdatapreviousattributescreated_at).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.previous_attributes.earning_enabled

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_enabled](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_enabled).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.previous_attributes.earning_rules

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.earning_rules](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesearning_rules).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.previous_attributes.loyalty_program_id

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.loyalty_program_id](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesloyalty_program_id).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.previous_attributes.metadata

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.metadata](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesmetadata).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.previous_attributes.name

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.name](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesname).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.previous_attributes.redemption_enabled

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.redemption_enabled](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesredemption_enabled).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.previous_attributes.status

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.status](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesstatus).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.previous_attributes.updated_at

Declared alternatives: [LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.updated_at](../models/LoyaltyProgramArchivedMerchantEventDataPreviousAttributes.md#loyaltyprogramarchivedmerchanteventdatapreviousattributesupdated_at).

### LoyaltyProgramArchivedMerchantEvent.data fields 1.previous_attributes.version

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.payment_intents variant 1.[] fields 1.version](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributespayment_intents-variant-1-fields-1version).

