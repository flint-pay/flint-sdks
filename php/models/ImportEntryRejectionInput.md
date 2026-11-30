[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportEntryRejectionInput

Why the caller rejected a row before importing it.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | string | A plain-text explanation for the person importing the row. minLength: `1`. maxLength: `500`. |
| `reason` | Required | string | The caller's lowercase snake_case reason for rejecting the row. minLength: `1`. maxLength: `64`. pattern: `^[a-z][a-z0-9]*(_[a-z0-9]+)*$`. |

