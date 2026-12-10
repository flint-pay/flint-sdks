[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportEntryRemovalInput

The result of checking a record for removal.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `error` | Optional | [ImportEntryErrorInput](../models/ImportEntryErrorInput.md#importentryerrorinput) | The rule or error that kept this record. Present for in_use and failed. The error for a failed import entry or a record kept during removal. |
| `reason` | Optional | string | Why the record stayed. Present when the status is kept. Values: `"has_orders"`, `"has_payment_profile"`, `"in_use"`, `"failed"`. |
| `status` | Required | string | Whether Flint removed or kept the record. Values: `"removed"`, `"kept"`. |

