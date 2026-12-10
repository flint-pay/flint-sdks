[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportResponse

A response containing `Import` data.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [Import](../models/Import.md#import) | Resource, collection, or operation result returned by this request. A job that creates records from staged entries. `data`: [field definitions](../models/ImportResponse.md#importresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### ImportResponse.data

Resource, collection, or operation result returned by this request. A job that creates records from staged entries.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `canceled_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `canceled_count` | Required | integer | The number of entries left unprocessed when the import was canceled or expired. Format: `int32`. |
| `completed_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `created_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `created_count` | Required | integer | The number of entries that created a record. Format: `int32`. |
| `existing_count` | Required | integer | The number of entries that matched an existing record. Format: `int32`. |
| `expires_at` | Optional | string | When the draft or approval wait expires. Present while draft or pending with approval_required. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `failed_count` | Required | integer | The number of entries the caller rejected or Flint could not validate or process. Format: `int32`. |
| `import_id` | Required | string | Unique identifier for this import, prefixed `imp_`. Example: `"imp_01KEZF7C001SNC628JC5FXZ3KT"`. |
| `import_type` | Required | string | The type of records this import creates. Values: `"customers"`, `"products"`, `"gift_cards"`. |
| `kept_count` | Required | integer | The number of records kept in the current or most recent removal run. Zero until removal runs. Format: `int32`. |
| `name` | Required | string or null | The label supplied when this import was created. Null when the caller omitted the label. |
| `pending_count` | Required | integer | The number of entries waiting to be processed. Format: `int32`. |
| `pending_reason` | Optional | string | Why this import is waiting. Present only while pending. Values: `"queued"`, `"approval_required"`. |
| `pending_value_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The value of entries still pending. Present on gift card imports. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `removal_status` | Required | string or null | The state of record removal. Null when removal has not been requested. Values: `"processing"`, `"completed"`, `null`. |
| `removed_count` | Required | integer | The number of records removed across removal runs. Zero until removal runs. Format: `int32`. |
| `send_webhook_events` | Required | boolean | Whether Flint sends ordinary events for records created or removed by this import. |
| `started_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `status` | Required | string | The current state of the import. Values: `"draft"`, `"pending"`, `"processing"`, `"completed"`, `"canceled"`, `"expired"`. |
| `supported_actions` | Required | Array of string | Actions the current import can take. Items values: `"cancel"`, `"remove_records"`, `"start"`. |
| `total_count` | Required | integer | The number of entries added to this import. Format: `int32`. |
| `updated_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

### ImportResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

