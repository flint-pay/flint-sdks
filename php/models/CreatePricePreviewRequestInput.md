[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreatePricePreviewRequestInput

Catalog lines to price for an optional customer.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `customer_id` | Optional | string | Customer whose prices to use. Omit to use the variants' default schedules. minLength: `1`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `line_items` | Required | Array of [PricePreviewLineRequestInput](../models/PricePreviewLineRequestInput.md#pricepreviewlinerequestinput) | Catalog variant lines to price independently. Repeated variant IDs are allowed. minItems: `1`. maxItems: `100`. |

