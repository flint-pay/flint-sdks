[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PricePreview

The requested catalog lines and their prices.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `customer_id` | Required | string or null | The requested customer ID. Null when the request omits it. |
| `line_items` | Required | Array of [PricePreviewLine](../models/PricePreviewLine.md#pricepreviewline) | The priced lines in request order. `line_items[]`: [field definitions](../models/PricePreviewResponse.md#pricepreviewresponsedataline_items). |

### PricePreview.line_items[]

Field definitions: [PricePreviewResponse.data.line_items[]](../models/PricePreviewResponse.md#pricepreviewresponsedataline_items).

