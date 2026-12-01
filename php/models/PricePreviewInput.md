[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PricePreviewInput

The requested catalog lines and their prices.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `customer_id` | Required | string or null | The requested customer ID. Null when the request omits it. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `line_items` | Required | Array of [PricePreviewLineInput](../models/PricePreviewLineInput.md#pricepreviewlineinput) | The priced lines in request order. |

