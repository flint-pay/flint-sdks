[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateImportEntriesResultInput

The updated import and the results for the submitted entries.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `import` | Required | [ImportInput](../models/ImportInput.md#importinput) | The import after adding the batch. A job that creates records from staged entries. |
| `import_entries` | Required | Array of [ImportEntryInput](../models/ImportEntryInput.md#importentryinput) | The entries added by this request in submission order. |

