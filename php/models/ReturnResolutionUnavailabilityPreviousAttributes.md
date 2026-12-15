[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnResolutionUnavailabilityPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `reason` | Optional | string or null | Values: `"refund_unavailable"`, `"payment_disputed"`, `"bank_debit_returned"`, `"store_credit_unavailable"`. `reason`: [declared alternatives](../models/ReturnResolutionUnavailabilityPreviousAttributes.md#returnresolutionunavailabilitypreviousattributesreason). |
| `resolution_type` | Optional | string or null | Values: `"refund"`, `"store_credit"`. `resolution_type`: [declared alternatives](../models/ReturnResolutionUnavailabilityPreviousAttributes.md#returnresolutionunavailabilitypreviousattributesresolution_type). |

### ReturnResolutionUnavailabilityPreviousAttributes.reason

### ReturnResolutionUnavailabilityPreviousAttributes.reason variant 1

anyOf variant 1.

- Value shape: string.  Values: `"refund_unavailable"`, `"payment_disputed"`, `"bank_debit_returned"`, `"store_credit_unavailable"`.

### ReturnResolutionUnavailabilityPreviousAttributes.reason variant 2

anyOf variant 2.

- Value shape: null.  

### ReturnResolutionUnavailabilityPreviousAttributes.resolution_type

### ReturnResolutionUnavailabilityPreviousAttributes.resolution_type variant 1

anyOf variant 1.

- Value shape: string.  Values: `"refund"`, `"store_credit"`.

### ReturnResolutionUnavailabilityPreviousAttributes.resolution_type variant 2

anyOf variant 2.

- Value shape: null.  

