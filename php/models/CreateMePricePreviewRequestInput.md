[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateMePricePreviewRequestInput

Catalog lines to price for the customer named by the session.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `line_items` | Required | Array of [PricePreviewLineRequestInput](../models/PricePreviewLineRequestInput.md#pricepreviewlinerequestinput) | Catalog variant lines to price independently. Repeated variant IDs are allowed. minItems: `1`. maxItems: `100`. |

