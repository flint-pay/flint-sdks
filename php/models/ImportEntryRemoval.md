[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportEntryRemoval

The result of checking a record for removal.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `error` | Optional | [ImportEntryError](../models/ImportEntryError.md#importentryerror) | The rule or error that kept this record. Present for in_use and failed. The error for a failed import entry or a record kept during removal. `error`: [field definitions](../models/ImportEntryRemoval.md#importentryremovalerror). |
| `reason` | Optional | string | Why the record stayed. Present when the status is kept. Values: `"has_orders"`, `"has_payment_profile"`, `"in_use"`, `"failed"`. |
| `status` | Required | string | Whether Flint removed or kept the record. Values: `"removed"`, `"kept"`. |

### ImportEntryRemoval.error

The rule or error that kept this record. Present for in_use and failed. The error for a failed import entry or a record kept during removal.

Field definitions: [shared fields](ImportEntryListResponse.md#importentrylistresponsedataerror).

### ImportEntryRemoval.error.details[]

Declared alternatives: [ImportEntryListResponse.data[].error.details[]](../models/ImportEntryListResponse.md#importentrylistresponsedataerrordetails).

