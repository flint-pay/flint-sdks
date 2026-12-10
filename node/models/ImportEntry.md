[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportEntry

The current result for one record submitted to an import.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `error` | Optional | [ImportEntryError](../models/ImportEntryError.md#importentryerror) | The error that prevented this entry from succeeding. The error for a failed import entry or a record kept during removal. |
| `import_entry_id` | Required | string | Unique identifier for this import entry, prefixed `impe_`. Example: `"impe_01KEZF7C00RQTJJBZWQ3XH0FAP"`. |
| `import_id` | Required | string | The import this entry belongs to. Example: `"imp_01KEZF7C001SNC628JC5FXZ3KT"`. |
| `key` | Required | string | The source key for this entry. |
| `outcome` | Optional | string | Whether this entry created or matched a record. Present on a successful entry. Values: `"created"`, `"existing"`. |
| `position` | Required | integer | The zero-based submission order within the import. Format: `int32`. |
| `processed_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `removal` | Required | [ImportEntryRemoval](../models/ImportEntryRemoval.md#importentryremoval) or null | The record removal result. Null when Flint has yet to check the entry. |
| `resource` | Optional | [ResourceReference](../models/ResourceReference.md#resourcereference) | The record this entry created or matched. Can also be present when a product was created but its opening stock failed. A reference to the record associated with an import entry. `resource`: [field definitions](../models/ImportEntry.md#importentryresource). |
| `source_reference` | Required | string or null | The supplied reference to the source row. Null when the caller omitted the reference. |
| `status` | Required | string | The current state of the entry. Values: `"pending"`, `"succeeded"`, `"failed"`, `"canceled"`. |

### ImportEntry.resource

The record this entry created or matched. Can also be present when a product was created but its opening stock failed. A reference to the record associated with an import entry.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `resource_id` | Required | string | The Flint ID of the record associated with the entry. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `resource_type` | Required | string | The type of record associated with the entry. Example: `"order"`. Values: [169 declared values](APIKey.md#apikeycreated_by-resource_type-values). |

