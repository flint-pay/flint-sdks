[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportCanceledEventInput

The `import.canceled` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/ImportCanceledEventInput.md#importcanceledeventinputdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"import.canceled"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | object or null | The originating request. `null` when the event has no originating request ID. `request`: [field definitions](../models/ApiKeyCreatedEventInput.md#apikeycreatedeventinputrequest). |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. Example: `"test_01KEZF7C00JC77HTMTB2XHNPE0"`. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### ImportCanceledEventInput.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActorInput](../models/ReturnActorInput.md#returnactorinput) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/ImportCanceledEventInput.md#importcanceledeventinputdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributes). |

### ImportCanceledEventInput.data.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](ImportInput.md#importinput).

### ImportCanceledEventInput.data.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `canceled_at` | Optional | string or null | RFC3339 timestamp. `canceled_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `canceled_count` | Optional | integer or null | The number of entries left unprocessed when the import was canceled or expired. `canceled_count`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributescanceled_count). |
| `completed_at` | Optional | string or null | RFC3339 timestamp. `completed_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `created_count` | Optional | integer or null | The number of entries that created a record. `created_count`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributescreated_count). |
| `existing_count` | Optional | integer or null | The number of entries that matched an existing record. `existing_count`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributesexisting_count). |
| `expires_at` | Optional | string or null | When the draft or approval wait expires. Present while draft or pending with approval_required. `expires_at`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributesexpires_at). |
| `failed_count` | Optional | integer or null | The number of entries the caller rejected or Flint could not validate or process. `failed_count`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributesfailed_count). |
| `import_id` | Optional | string or null | Unique identifier for this import, prefixed `imp_`. `import_id`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributesimport_id). |
| `import_type` | Optional | string or null | The type of records this import creates. Values: `"customers"`, `"products"`, `"gift_cards"`. `import_type`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributesimport_type). |
| `kept_count` | Optional | integer or null | The number of records kept in the current or most recent removal run. Zero until removal runs. `kept_count`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributeskept_count). |
| `name` | Optional | string or null | The label supplied when this import was created. Null when the caller omitted the label. `name`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributesname). |
| `pending_count` | Optional | integer or null | The number of entries waiting to be processed. `pending_count`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributespending_count). |
| `pending_reason` | Optional | string or null | Why this import is waiting. Present only while pending. Values: `"queued"`, `"approval_required"`. `pending_reason`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributespending_reason). |
| `pending_value_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The value of entries still pending. Present on gift card imports. |
| `removal_status` | Optional | string or null | The state of record removal. Null when removal has not been requested. Values: `"processing"`, `"completed"`, `null`. `removal_status`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributesremoval_status). |
| `removed_count` | Optional | integer or null | The number of records removed across removal runs. Zero until removal runs. `removed_count`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributesremoved_count). |
| `send_webhook_events` | Optional | boolean or null | Whether Flint sends ordinary events for records created or removed by this import. `send_webhook_events`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributessend_webhook_events). |
| `started_at` | Optional | string or null | RFC3339 timestamp. `started_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |
| `status` | Optional | string or null | The current state of the import. Values: `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"canceled"`, `"expired"`. `status`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributesstatus). |
| `supported_actions` | Optional | Array of string or null | Actions the current import can take. Items values: `"cancel"`, `"remove_records"`, `"start"`. `supported_actions`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributessupported_actions). |
| `total_count` | Optional | integer or null | The number of entries added to this import. `total_count`: [declared alternatives](../models/ImportCanceledEventInput.md#importcanceledeventinputdataprevious_attributestotal_count). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at). |

### ImportCanceledEventInput.data.previous_attributes.canceled_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### ImportCanceledEventInput.data.previous_attributes.canceled_count

### ImportCanceledEventInput.data.previous_attributes.canceled_count variant 1

anyOf variant 1: The number of entries left unprocessed when the import was canceled or expired..

- Value shape: integer. The number of entries left unprocessed when the import was canceled or expired. The number of entries left unprocessed when the import was canceled or expired. Format: `int32`. 

### ImportCanceledEventInput.data.previous_attributes.canceled_count variant 2

anyOf variant 2.

- Value shape: null. The number of entries left unprocessed when the import was canceled or expired. 

### ImportCanceledEventInput.data.previous_attributes.completed_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### ImportCanceledEventInput.data.previous_attributes.created_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### ImportCanceledEventInput.data.previous_attributes.created_count

### ImportCanceledEventInput.data.previous_attributes.created_count variant 1

anyOf variant 1: The number of entries that created a record..

- Value shape: integer. The number of entries that created a record. The number of entries that created a record. Format: `int32`. 

### ImportCanceledEventInput.data.previous_attributes.created_count variant 2

anyOf variant 2.

- Value shape: null. The number of entries that created a record. 

### ImportCanceledEventInput.data.previous_attributes.existing_count

### ImportCanceledEventInput.data.previous_attributes.existing_count variant 1

anyOf variant 1: The number of entries that matched an existing record..

- Value shape: integer. The number of entries that matched an existing record. The number of entries that matched an existing record. Format: `int32`. 

### ImportCanceledEventInput.data.previous_attributes.existing_count variant 2

anyOf variant 2.

- Value shape: null. The number of entries that matched an existing record. 

### ImportCanceledEventInput.data.previous_attributes.expires_at

### ImportCanceledEventInput.data.previous_attributes.expires_at variant 1

anyOf variant 1: When the draft or approval wait expires. Present while draft or pending with approval_required..

- Value shape: string. When the draft or approval wait expires. Present while draft or pending with approval_required. When the draft or approval wait expires. Present while draft or pending with approval_required. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### ImportCanceledEventInput.data.previous_attributes.expires_at variant 2

anyOf variant 2.

- Value shape: null. When the draft or approval wait expires. Present while draft or pending with approval_required. 

### ImportCanceledEventInput.data.previous_attributes.failed_count

### ImportCanceledEventInput.data.previous_attributes.failed_count variant 1

anyOf variant 1: The number of entries the caller rejected or Flint could not validate or process..

- Value shape: integer. The number of entries the caller rejected or Flint could not validate or process. The number of entries the caller rejected or Flint could not validate or process. Format: `int32`. 

### ImportCanceledEventInput.data.previous_attributes.failed_count variant 2

anyOf variant 2.

- Value shape: null. The number of entries the caller rejected or Flint could not validate or process. 

### ImportCanceledEventInput.data.previous_attributes.import_id

### ImportCanceledEventInput.data.previous_attributes.import_id variant 1

anyOf variant 1: Unique identifier for this import, prefixed `imp_`..

- Value shape: string. Unique identifier for this import, prefixed `imp_`. Unique identifier for this import, prefixed `imp_`. Example: `"imp_01KEZF7C001SNC628JC5FXZ3KT"`. 

### ImportCanceledEventInput.data.previous_attributes.import_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this import, prefixed `imp_`. 

### ImportCanceledEventInput.data.previous_attributes.import_type

### ImportCanceledEventInput.data.previous_attributes.import_type variant 1

anyOf variant 1: The type of records this import creates..

- Value shape: string. The type of records this import creates. Values: `"customers"`, `"products"`, `"gift_cards"`.

### ImportCanceledEventInput.data.previous_attributes.import_type variant 2

anyOf variant 2.

- Value shape: null. The type of records this import creates. 

### ImportCanceledEventInput.data.previous_attributes.kept_count

### ImportCanceledEventInput.data.previous_attributes.kept_count variant 1

anyOf variant 1: The number of records kept in the current or most recent removal run. Zero until removal runs..

- Value shape: integer. The number of records kept in the current or most recent removal run. Zero until removal runs. The number of records kept in the current or most recent removal run. Zero until removal runs. Format: `int32`. 

### ImportCanceledEventInput.data.previous_attributes.kept_count variant 2

anyOf variant 2.

- Value shape: null. The number of records kept in the current or most recent removal run. Zero until removal runs. 

### ImportCanceledEventInput.data.previous_attributes.name

### ImportCanceledEventInput.data.previous_attributes.name variant 1

anyOf variant 1: The label supplied when this import was created. Null when the caller omitted the label..

- Value shape: string. The label supplied when this import was created. Null when the caller omitted the label. 

### ImportCanceledEventInput.data.previous_attributes.name variant 2

anyOf variant 2.

- Value shape: null. The label supplied when this import was created. Null when the caller omitted the label. 

### ImportCanceledEventInput.data.previous_attributes.pending_count

### ImportCanceledEventInput.data.previous_attributes.pending_count variant 1

anyOf variant 1: The number of entries waiting to be processed..

- Value shape: integer. The number of entries waiting to be processed. The number of entries waiting to be processed. Format: `int32`. 

### ImportCanceledEventInput.data.previous_attributes.pending_count variant 2

anyOf variant 2.

- Value shape: null. The number of entries waiting to be processed. 

### ImportCanceledEventInput.data.previous_attributes.pending_reason

### ImportCanceledEventInput.data.previous_attributes.pending_reason variant 1

anyOf variant 1: Why this import is waiting. Present only while pending..

- Value shape: string. Why this import is waiting. Present only while pending. Values: `"queued"`, `"approval_required"`.

### ImportCanceledEventInput.data.previous_attributes.pending_reason variant 2

anyOf variant 2.

- Value shape: null. Why this import is waiting. Present only while pending. 

### ImportCanceledEventInput.data.previous_attributes.removal_status

### ImportCanceledEventInput.data.previous_attributes.removal_status variant 1

anyOf variant 1: The state of record removal. Null when removal has not been requested..

- Value shape: string. The state of record removal. Null when removal has not been requested. Values: `"processing"`, `"completed"`, `null`.

### ImportCanceledEventInput.data.previous_attributes.removal_status variant 2

anyOf variant 2.

- Value shape: null. The state of record removal. Null when removal has not been requested. 

### ImportCanceledEventInput.data.previous_attributes.removed_count

### ImportCanceledEventInput.data.previous_attributes.removed_count variant 1

anyOf variant 1: The number of records removed across removal runs. Zero until removal runs..

- Value shape: integer. The number of records removed across removal runs. Zero until removal runs. The number of records removed across removal runs. Zero until removal runs. Format: `int32`. 

### ImportCanceledEventInput.data.previous_attributes.removed_count variant 2

anyOf variant 2.

- Value shape: null. The number of records removed across removal runs. Zero until removal runs. 

### ImportCanceledEventInput.data.previous_attributes.send_webhook_events

### ImportCanceledEventInput.data.previous_attributes.send_webhook_events variant 1

anyOf variant 1: Whether Flint sends ordinary events for records created or removed by this import..

- Value shape: boolean. Whether Flint sends ordinary events for records created or removed by this import. 

### ImportCanceledEventInput.data.previous_attributes.send_webhook_events variant 2

anyOf variant 2.

- Value shape: null. Whether Flint sends ordinary events for records created or removed by this import. 

### ImportCanceledEventInput.data.previous_attributes.started_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### ImportCanceledEventInput.data.previous_attributes.status

### ImportCanceledEventInput.data.previous_attributes.status variant 1

anyOf variant 1: The current state of the import..

- Value shape: string. The current state of the import. Values: `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"canceled"`, `"expired"`.

### ImportCanceledEventInput.data.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. The current state of the import. 

### ImportCanceledEventInput.data.previous_attributes.supported_actions

### ImportCanceledEventInput.data.previous_attributes.supported_actions variant 1

anyOf variant 1: Actions the current import can take..

- Value shape: Array of string. Actions the current import can take. Items values: `"cancel"`, `"remove_records"`, `"start"`.

### ImportCanceledEventInput.data.previous_attributes.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Actions the current import can take. 

### ImportCanceledEventInput.data.previous_attributes.total_count

### ImportCanceledEventInput.data.previous_attributes.total_count variant 1

anyOf variant 1: The number of entries added to this import..

- Value shape: integer. The number of entries added to this import. The number of entries added to this import. Format: `int32`. 

### ImportCanceledEventInput.data.previous_attributes.total_count variant 2

anyOf variant 2.

- Value shape: null. The number of entries added to this import. 

### ImportCanceledEventInput.data.previous_attributes.updated_at

Declared alternatives: [ApiKeyRevokedEventInput.data.previous_attributes.created_at](../models/ApiKeyRevokedEventInput.md#apikeyrevokedeventinputdataprevious_attributescreated_at).

### ImportCanceledEventInput.request

Field definitions: [ApiKeyCreatedEventInput.request](../models/ApiKeyCreatedEventInput.md#apikeycreatedeventinputrequest).

