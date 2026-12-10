[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportCanceledEventDataPreviousAttributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `canceled_at` | Optional | string or null | RFC3339 timestamp. `canceled_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `canceled_count` | Optional | integer or null | The number of entries left unprocessed when the import was canceled or expired. `canceled_count`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributescanceled_count). |
| `completed_at` | Optional | string or null | RFC3339 timestamp. `completed_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `created_count` | Optional | integer or null | The number of entries that created a record. `created_count`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributescreated_count). |
| `existing_count` | Optional | integer or null | The number of entries that matched an existing record. `existing_count`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesexisting_count). |
| `expires_at` | Optional | string or null | When the draft or approval wait expires. Present while draft or pending with approval_required. `expires_at`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesexpires_at). |
| `failed_count` | Optional | integer or null | The number of entries the caller rejected or Flint could not validate or process. `failed_count`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesfailed_count). |
| `import_id` | Optional | string or null | Unique identifier for this import, prefixed `imp_`. `import_id`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesimport_id). |
| `import_type` | Optional | string or null | The type of records this import creates. Values: `"customers"`, `"products"`, `"gift_cards"`. `import_type`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesimport_type). |
| `kept_count` | Optional | integer or null | The number of records kept in the current or most recent removal run. Zero until removal runs. `kept_count`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributeskept_count). |
| `name` | Optional | string or null | The label supplied when this import was created. Null when the caller omitted the label. `name`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesname). |
| `pending_count` | Optional | integer or null | The number of entries waiting to be processed. `pending_count`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributespending_count). |
| `pending_reason` | Optional | string or null | Why this import is waiting. Present only while pending. Values: `"queued"`, `"approval_required"`. `pending_reason`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributespending_reason). |
| `pending_value_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The value of entries still pending. Present on gift card imports. |
| `removal_status` | Optional | string or null | The state of record removal. Null when removal has not been requested. Values: `"processing"`, `"completed"`, `null`. `removal_status`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesremoval_status). |
| `removed_count` | Optional | integer or null | The number of records removed across removal runs. Zero until removal runs. `removed_count`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesremoved_count). |
| `send_webhook_events` | Optional | boolean or null | Whether Flint sends ordinary events for records created or removed by this import. `send_webhook_events`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributessend_webhook_events). |
| `started_at` | Optional | string or null | RFC3339 timestamp. `started_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `status` | Optional | string or null | The current state of the import. Values: `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"canceled"`, `"expired"`. `status`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesstatus). |
| `supported_actions` | Optional | Array of string or null | Actions the current import can take. Items values: `"cancel"`, `"remove_records"`, `"start"`. `supported_actions`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributessupported_actions). |
| `total_count` | Optional | integer or null | The number of entries added to this import. `total_count`: [declared alternatives](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributestotal_count). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |

### ImportCanceledEventDataPreviousAttributes.canceled_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### ImportCanceledEventDataPreviousAttributes.canceled_count

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.canceled_count](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributescanceled_count).

### ImportCanceledEventDataPreviousAttributes.completed_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### ImportCanceledEventDataPreviousAttributes.created_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### ImportCanceledEventDataPreviousAttributes.created_count

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.created_count](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributescreated_count).

### ImportCanceledEventDataPreviousAttributes.existing_count

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.existing_count](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesexisting_count).

### ImportCanceledEventDataPreviousAttributes.expires_at

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.expires_at](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesexpires_at).

### ImportCanceledEventDataPreviousAttributes.failed_count

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.failed_count](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesfailed_count).

### ImportCanceledEventDataPreviousAttributes.import_id

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.import_id](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesimport_id).

### ImportCanceledEventDataPreviousAttributes.import_type

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.import_type](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesimport_type).

### ImportCanceledEventDataPreviousAttributes.kept_count

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.kept_count](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributeskept_count).

### ImportCanceledEventDataPreviousAttributes.name

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.name](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesname).

### ImportCanceledEventDataPreviousAttributes.pending_count

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.pending_count](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributespending_count).

### ImportCanceledEventDataPreviousAttributes.pending_reason

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.pending_reason](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributespending_reason).

### ImportCanceledEventDataPreviousAttributes.removal_status

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.removal_status](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesremoval_status).

### ImportCanceledEventDataPreviousAttributes.removed_count

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.removed_count](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesremoved_count).

### ImportCanceledEventDataPreviousAttributes.send_webhook_events

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.send_webhook_events](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributessend_webhook_events).

### ImportCanceledEventDataPreviousAttributes.started_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### ImportCanceledEventDataPreviousAttributes.status

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.status](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributesstatus).

### ImportCanceledEventDataPreviousAttributes.supported_actions

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.supported_actions](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributessupported_actions).

### ImportCanceledEventDataPreviousAttributes.total_count

Declared alternatives: [ImportCanceledEvent.data fields 1.previous_attributes.total_count](../models/ImportCanceledEvent.md#importcanceledeventdata-fields-1previous_attributestotal_count).

### ImportCanceledEventDataPreviousAttributes.updated_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

