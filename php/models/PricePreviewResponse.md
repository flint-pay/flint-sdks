[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PricePreviewResponse

The result of a catalog price preview.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [PricePreview](../models/PricePreview.md#pricepreview) | The previewed prices. The requested catalog lines and their prices. `data`: [field definitions](../models/PricePreviewResponse.md#pricepreviewresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, useful when contacting support. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### PricePreviewResponse.data

The previewed prices. The requested catalog lines and their prices.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `customer_id` | Required | string or null | The requested customer ID. Null when the request omits it. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `line_items` | Required | Array of [PricePreviewLine](../models/PricePreviewLine.md#pricepreviewline) | The priced lines in request order. `line_items[]`: [field definitions](../models/PricePreviewResponse.md#pricepreviewresponsedataline_items). |

### PricePreviewResponse.data.line_items[]

The price and source for one catalog line.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `catalog_pricing` | Required | [CatalogPricing](../models/CatalogPricing.md#catalogpricing) | The source of the selected schedule and the applied quantity break. The source of a catalog variant line's selected net unit price. `catalog_pricing`: [field definitions](../models/PricePreviewResponse.md#pricepreviewresponsedataline_itemscatalog_pricing). |
| `price_schedule` | Required | [PricePreviewSchedule](../models/PricePreviewSchedule.md#pricepreviewschedule) | Base price and quantity breaks used to select this unit price. The schedule used to select the line's net unit price. |
| `quantity` | Required | integer | The requested whole-number quantity, since fractional quantities are not supported. Format: `int64`. |
| `unit_price_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Net unit price for the requested quantity, before modifiers, promotions, tax, and delivery. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `variant_id` | Required | string | The requested variant ID. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. |

### PricePreviewResponse.data.line_items[].catalog_pricing

The source of the selected schedule and the applied quantity break. The source of a catalog variant line's selected net unit price.

Field definitions: [shared fields](CatalogPricingInput.md#catalogpricinginput).

### PricePreviewResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

