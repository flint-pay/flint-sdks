[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportCanceledEvent

The `import.canceled` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. |
| `data` | Required | [ImportCanceledEventData](../models/ImportCanceledEventData.md#importcanceledeventdata) | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"import.canceled"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | [ImportCanceledEventRequest](../models/ImportCanceledEventRequest.md#importcanceledeventrequest) or null | The originating request. `null` when the event has no originating request ID. |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. |

### ImportCanceledEvent.data fields 1

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1object). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributes). |

### ImportCanceledEvent.data fields 1.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### ImportCanceledEvent.data fields 1.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](ImportCanceledEventDataObject.md#importcanceledeventdataobject).

### ImportCanceledEvent.data fields 1.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Field definitions: [shared fields](ImportCanceledEventDataPreviousAttributes.md#importcanceledeventdatapreviousattributes).

### ImportCanceledEvent.data fields 1.previous_attributes.canceled_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### ImportCanceledEvent.data fields 1.previous_attributes.canceled_count

### ImportCanceledEvent.data fields 1.previous_attributes.canceled_count variant 1

anyOf variant 1: The number of entries left unprocessed when the import was canceled or expired..

- Value shape: integer. The number of entries left unprocessed when the import was canceled or expired. The number of entries left unprocessed when the import was canceled or expired. Format: `int32`. 

### ImportCanceledEvent.data fields 1.previous_attributes.canceled_count variant 2

anyOf variant 2.

- Value shape: null. The number of entries left unprocessed when the import was canceled or expired. 

### ImportCanceledEvent.data fields 1.previous_attributes.completed_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### ImportCanceledEvent.data fields 1.previous_attributes.created_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### ImportCanceledEvent.data fields 1.previous_attributes.created_count

### ImportCanceledEvent.data fields 1.previous_attributes.created_count variant 1

anyOf variant 1: The number of entries that created a record..

- Value shape: integer. The number of entries that created a record. The number of entries that created a record. Format: `int32`. 

### ImportCanceledEvent.data fields 1.previous_attributes.created_count variant 2

anyOf variant 2.

- Value shape: null. The number of entries that created a record. 

### ImportCanceledEvent.data fields 1.previous_attributes.existing_count

### ImportCanceledEvent.data fields 1.previous_attributes.existing_count variant 1

anyOf variant 1: The number of entries that matched an existing record..

- Value shape: integer. The number of entries that matched an existing record. The number of entries that matched an existing record. Format: `int32`. 

### ImportCanceledEvent.data fields 1.previous_attributes.existing_count variant 2

anyOf variant 2.

- Value shape: null. The number of entries that matched an existing record. 

### ImportCanceledEvent.data fields 1.previous_attributes.expires_at

### ImportCanceledEvent.data fields 1.previous_attributes.expires_at variant 1

anyOf variant 1: When the draft or approval wait expires. Present while draft or pending with approval_required..

- Value shape: string. When the draft or approval wait expires. Present while draft or pending with approval_required. When the draft or approval wait expires. Present while draft or pending with approval_required. Format: `date-time`. 

### ImportCanceledEvent.data fields 1.previous_attributes.expires_at variant 2

anyOf variant 2.

- Value shape: null. When the draft or approval wait expires. Present while draft or pending with approval_required. 

### ImportCanceledEvent.data fields 1.previous_attributes.failed_count

### ImportCanceledEvent.data fields 1.previous_attributes.failed_count variant 1

anyOf variant 1: The number of entries the caller rejected or Flint could not validate or process..

- Value shape: integer. The number of entries the caller rejected or Flint could not validate or process. The number of entries the caller rejected or Flint could not validate or process. Format: `int32`. 

### ImportCanceledEvent.data fields 1.previous_attributes.failed_count variant 2

anyOf variant 2.

- Value shape: null. The number of entries the caller rejected or Flint could not validate or process. 

### ImportCanceledEvent.data fields 1.previous_attributes.import_id

### ImportCanceledEvent.data fields 1.previous_attributes.import_id variant 1

anyOf variant 1: Unique identifier for this import, prefixed `imp_`..

- Value shape: string. Unique identifier for this import, prefixed `imp_`. 

### ImportCanceledEvent.data fields 1.previous_attributes.import_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this import, prefixed `imp_`. 

### ImportCanceledEvent.data fields 1.previous_attributes.import_type

### ImportCanceledEvent.data fields 1.previous_attributes.import_type variant 1

anyOf variant 1: The type of records this import creates..

- Value shape: string. The type of records this import creates. Values: `"customers"`, `"products"`, `"gift_cards"`.

### ImportCanceledEvent.data fields 1.previous_attributes.import_type variant 2

anyOf variant 2.

- Value shape: null. The type of records this import creates. 

### ImportCanceledEvent.data fields 1.previous_attributes.kept_count

### ImportCanceledEvent.data fields 1.previous_attributes.kept_count variant 1

anyOf variant 1: The number of records kept in the current or most recent removal run. Zero until removal runs..

- Value shape: integer. The number of records kept in the current or most recent removal run. Zero until removal runs. The number of records kept in the current or most recent removal run. Zero until removal runs. Format: `int32`. 

### ImportCanceledEvent.data fields 1.previous_attributes.kept_count variant 2

anyOf variant 2.

- Value shape: null. The number of records kept in the current or most recent removal run. Zero until removal runs. 

### ImportCanceledEvent.data fields 1.previous_attributes.name

### ImportCanceledEvent.data fields 1.previous_attributes.name variant 1

anyOf variant 1: The label supplied when this import was created. Null when the caller omitted the label..

- Value shape: string. The label supplied when this import was created. Null when the caller omitted the label. 

### ImportCanceledEvent.data fields 1.previous_attributes.name variant 2

anyOf variant 2.

- Value shape: null. The label supplied when this import was created. Null when the caller omitted the label. 

### ImportCanceledEvent.data fields 1.previous_attributes.pending_count

### ImportCanceledEvent.data fields 1.previous_attributes.pending_count variant 1

anyOf variant 1: The number of entries waiting to be processed..

- Value shape: integer. The number of entries waiting to be processed. The number of entries waiting to be processed. Format: `int32`. 

### ImportCanceledEvent.data fields 1.previous_attributes.pending_count variant 2

anyOf variant 2.

- Value shape: null. The number of entries waiting to be processed. 

### ImportCanceledEvent.data fields 1.previous_attributes.pending_reason

### ImportCanceledEvent.data fields 1.previous_attributes.pending_reason variant 1

anyOf variant 1: Why this import is waiting. Present only while pending..

- Value shape: string. Why this import is waiting. Present only while pending. Values: `"queued"`, `"approval_required"`.

### ImportCanceledEvent.data fields 1.previous_attributes.pending_reason variant 2

anyOf variant 2.

- Value shape: null. Why this import is waiting. Present only while pending. 

### ImportCanceledEvent.data fields 1.previous_attributes.removal_status

### ImportCanceledEvent.data fields 1.previous_attributes.removal_status variant 1

anyOf variant 1: The state of record removal. Null when removal has not been requested..

- Value shape: string. The state of record removal. Null when removal has not been requested. Values: `"processing"`, `"completed"`, `null`.

### ImportCanceledEvent.data fields 1.previous_attributes.removal_status variant 2

anyOf variant 2.

- Value shape: null. The state of record removal. Null when removal has not been requested. 

### ImportCanceledEvent.data fields 1.previous_attributes.removed_count

### ImportCanceledEvent.data fields 1.previous_attributes.removed_count variant 1

anyOf variant 1: The number of records removed across removal runs. Zero until removal runs..

- Value shape: integer. The number of records removed across removal runs. Zero until removal runs. The number of records removed across removal runs. Zero until removal runs. Format: `int32`. 

### ImportCanceledEvent.data fields 1.previous_attributes.removed_count variant 2

anyOf variant 2.

- Value shape: null. The number of records removed across removal runs. Zero until removal runs. 

### ImportCanceledEvent.data fields 1.previous_attributes.send_webhook_events

### ImportCanceledEvent.data fields 1.previous_attributes.send_webhook_events variant 1

anyOf variant 1: Whether Flint sends ordinary events for records created or removed by this import..

- Value shape: boolean. Whether Flint sends ordinary events for records created or removed by this import. 

### ImportCanceledEvent.data fields 1.previous_attributes.send_webhook_events variant 2

anyOf variant 2.

- Value shape: null. Whether Flint sends ordinary events for records created or removed by this import. 

### ImportCanceledEvent.data fields 1.previous_attributes.started_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### ImportCanceledEvent.data fields 1.previous_attributes.status

### ImportCanceledEvent.data fields 1.previous_attributes.status variant 1

anyOf variant 1: The current state of the import..

- Value shape: string. The current state of the import. Values: `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"canceled"`, `"expired"`.

### ImportCanceledEvent.data fields 1.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. The current state of the import. 

### ImportCanceledEvent.data fields 1.previous_attributes.supported_actions

### ImportCanceledEvent.data fields 1.previous_attributes.supported_actions variant 1

anyOf variant 1: Actions the current import can take..

- Value shape: Array of string. Actions the current import can take. Items values: `"cancel"`, `"remove_records"`, `"start"`.

### ImportCanceledEvent.data fields 1.previous_attributes.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Actions the current import can take. 

### ImportCanceledEvent.data fields 1.previous_attributes.total_count

### ImportCanceledEvent.data fields 1.previous_attributes.total_count variant 1

anyOf variant 1: The number of entries added to this import..

- Value shape: integer. The number of entries added to this import. The number of entries added to this import. Format: `int32`. 

### ImportCanceledEvent.data fields 1.previous_attributes.total_count variant 2

anyOf variant 2.

- Value shape: null. The number of entries added to this import. 

### ImportCanceledEvent.data fields 1.previous_attributes.updated_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

