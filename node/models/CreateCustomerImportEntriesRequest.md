[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateCustomerImportEntriesRequest

The `customers` variant of `CreateImportEntriesRequest`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `entries` | Required | Array of [CustomerImportEntryRequest](../models/CustomerImportEntryRequest.md#customerimportentryrequest) | The customer entries to add in submission order. minItems: `1`. maxItems: `1000`. |
| `import_type` | Required | string | The type of records in this batch. Must match the import. Values: `"customers"`. |

