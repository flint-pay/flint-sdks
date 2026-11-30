[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateImportEntriesResult

The updated import and the results for the submitted entries.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `import` | Required | [Import](../models/Import.md#import) | The import after adding the batch. A job that creates records from staged entries. `import`: [field definitions](../models/CreateImportEntriesResult.md#createimportentriesresultimport). |
| `import_entries` | Required | Array of [ImportEntry](../models/ImportEntry.md#importentry) | The entries added by this request in submission order. `import_entries[]`: [field definitions](../models/ImportEntryListResponse.md#importentrylistresponsedata). |

### CreateImportEntriesResult.import

The import after adding the batch. A job that creates records from staged entries.

Field definitions: [shared fields](ImportResponse.md#importresponsedata).

### CreateImportEntriesResult.import_entries[]

Field definitions: [ImportEntryListResponse.data[]](../models/ImportEntryListResponse.md#importentrylistresponsedata).

