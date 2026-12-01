[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportEntryRejectionDetailInput

The reason the caller gave for rejecting the row.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Required | string | Identifies a row the caller rejected before importing it. Values: `"ENTRY_REJECTED"`. |
| `reason` | Required | string | The caller's reason from rejection.reason. minLength: `1`. maxLength: `64`. pattern: `^[a-z][a-z0-9]*(_[a-z0-9]+)*$`. |

