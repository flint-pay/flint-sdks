[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnResolutionUnavailabilityPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `reason` | Optional | string or null | Why the order cannot fund this resolution type. Values: `"refund_unavailable"`, `"payment_disputed"`, `"bank_debit_returned"`, `"store_credit_unavailable"`. `reason`: [declared alternatives](../models/ReturnResolutionUnavailabilityPreviousAttributes.md#returnresolutionunavailabilitypreviousattributesreason). |
| `resolution_type` | Optional | string or null | The resolution type the order cannot fund. Values: `"refund"`, `"store_credit"`. `resolution_type`: [declared alternatives](../models/ReturnResolutionUnavailabilityPreviousAttributes.md#returnresolutionunavailabilitypreviousattributesresolution_type). |

### ReturnResolutionUnavailabilityPreviousAttributes.reason

### ReturnResolutionUnavailabilityPreviousAttributes.reason variant 1

anyOf variant 1: Why the order cannot fund this resolution type..

- Value shape: string. Why the order cannot fund this resolution type. Values: `"refund_unavailable"`, `"payment_disputed"`, `"bank_debit_returned"`, `"store_credit_unavailable"`.

### ReturnResolutionUnavailabilityPreviousAttributes.reason variant 2

anyOf variant 2.

- Value shape: null. Why the order cannot fund this resolution type. 

### ReturnResolutionUnavailabilityPreviousAttributes.resolution_type

### ReturnResolutionUnavailabilityPreviousAttributes.resolution_type variant 1

anyOf variant 1: The resolution type the order cannot fund..

- Value shape: string. The resolution type the order cannot fund. Values: `"refund"`, `"store_credit"`.

### ReturnResolutionUnavailabilityPreviousAttributes.resolution_type variant 2

anyOf variant 2.

- Value shape: null. The resolution type the order cannot fund. 

