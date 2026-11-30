[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateMePricePreviewRequest

Catalog lines to price for the customer named by the session.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `line_items` | Required | Array of [PricePreviewLineRequest](../models/PricePreviewLineRequest.md#pricepreviewlinerequest) | Catalog variant lines to price independently. Repeated variant IDs are allowed. minItems: `1`. maxItems: `100`. |

