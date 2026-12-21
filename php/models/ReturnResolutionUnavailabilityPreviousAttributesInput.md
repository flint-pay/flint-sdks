[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnResolutionUnavailabilityPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `reason` | Optional | string or null | Why the order cannot fund this resolution type. Values: `"refund_unavailable"`, `"payment_disputed"`, `"bank_debit_returned"`, `"store_credit_unavailable"`. `reason`: [declared alternatives](../models/ReturnResolutionUnavailabilityPreviousAttributesInput.md#returnresolutionunavailabilitypreviousattributesinputreason). |
| `resolution_type` | Optional | string or null | The resolution type the order cannot fund. Values: `"refund"`, `"store_credit"`. `resolution_type`: [declared alternatives](../models/ReturnResolutionUnavailabilityPreviousAttributesInput.md#returnresolutionunavailabilitypreviousattributesinputresolution_type). |

### ReturnResolutionUnavailabilityPreviousAttributesInput.reason

### ReturnResolutionUnavailabilityPreviousAttributesInput.reason variant 1

anyOf variant 1: Why the order cannot fund this resolution type..

- Value shape: string. Why the order cannot fund this resolution type. Values: `"refund_unavailable"`, `"payment_disputed"`, `"bank_debit_returned"`, `"store_credit_unavailable"`.

### ReturnResolutionUnavailabilityPreviousAttributesInput.reason variant 2

anyOf variant 2.

- Value shape: null. Why the order cannot fund this resolution type. 

### ReturnResolutionUnavailabilityPreviousAttributesInput.resolution_type

### ReturnResolutionUnavailabilityPreviousAttributesInput.resolution_type variant 1

anyOf variant 1: The resolution type the order cannot fund..

- Value shape: string. The resolution type the order cannot fund. Values: `"refund"`, `"store_credit"`.

### ReturnResolutionUnavailabilityPreviousAttributesInput.resolution_type variant 2

anyOf variant 2.

- Value shape: null. The resolution type the order cannot fund. 

