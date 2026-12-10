[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportEntryResourceInput

A reference to the record associated with an import entry.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `resource_id` | Required | string | The Flint ID of the record associated with the entry. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |
| `resource_type` | Required | string | The type of record associated with the entry. Example: `"order"`. Values: [169 declared values](APIRequestLogInput.md#apirequestloginput-resource_type-values). |

