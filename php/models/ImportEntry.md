[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportEntry

The current result for one record submitted to an import.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `error` | Optional | [ImportEntryError](../models/ImportEntryError.md#importentryerror) | The error that prevented this entry from succeeding. The error for a failed import entry or a record kept during removal. `error`: [field definitions](../models/ImportEntryListResponse.md#importentrylistresponsedataerror). |
| `import_entry_id` | Required | string | Unique identifier for this import entry, prefixed `impe_`. |
| `import_id` | Required | string | The import this entry belongs to. |
| `key` | Required | string | The source key for this entry. |
| `outcome` | Optional | string | Whether this entry created or matched a record. Present on a successful entry. Values: `"created"`, `"existing"`. |
| `position` | Required | integer | The zero-based submission order within the import. Format: `int32`. |
| `processed_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. |
| `removal` | Required | [ImportEntryRemoval](../models/ImportEntryRemoval.md#importentryremoval) or null | The record removal result. Null when Flint has yet to check the entry. |
| `resource` | Optional | [ImportEntryResource](../models/ImportEntryResource.md#importentryresource) | The record this entry created or matched. Can also be present when a product was created but its opening stock failed. A reference to the record associated with an import entry. `resource`: [field definitions](../models/ImportEntryListResponse.md#importentrylistresponsedataresource). |
| `source_reference` | Required | string or null | The supplied reference to the source row. Null when the caller omitted the reference. |
| `status` | Required | string | The current state of the entry. Values: `"pending"`, `"succeeded"`, `"failed"`, `"canceled"`. |

### ImportEntry.error fields 1

Field definitions: [ImportEntryListResponse.data[].error](../models/ImportEntryListResponse.md#importentrylistresponsedataerror).

### ImportEntry.resource fields 1

Field definitions: [ImportEntryListResponse.data[].resource](../models/ImportEntryListResponse.md#importentrylistresponsedataresource).

