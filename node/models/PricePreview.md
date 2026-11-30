[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PricePreview

The requested catalog lines and their prices.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `customer_id` | Required | string or null | The requested customer ID. Null when the request omits it. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `line_items` | Required | Array of [PricePreviewLine](../models/PricePreviewLine.md#pricepreviewline) | The priced lines in request order. |

