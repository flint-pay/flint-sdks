[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerPricePreviewResponseInput

The result of a buyer's catalog price preview.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [BuyerPricePreviewInput](../models/BuyerPricePreviewInput.md#buyerpricepreviewinput) | The previewed prices. The requested catalog lines and their prices for the current buyer. |
| `meta` | Optional | [ResponseMetaInput](../models/ResponseMetaInput.md#responsemetainput) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. |
| `request_id` | Required | string | Identifier of this API request, useful when contacting support. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"req_01KWM6WAHG3N9Q8T2V5XRZ7C4D"`. |

