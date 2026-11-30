[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateImportEntriesResult

The updated import and the results for the submitted entries.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `import` | Required | [Import](../models/Import.md#import) | The import after adding the batch. A job that creates records from staged entries. |
| `import_entries` | Required | Array of [ImportEntry](../models/ImportEntry.md#importentry) | The entries added by this request in submission order. |

