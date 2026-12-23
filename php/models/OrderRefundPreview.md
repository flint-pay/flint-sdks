[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreview

The estimated refund amounts by original tender and by selected order line.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `line_items` | Optional | Array of [OrderRefundPreviewLineAmount](../models/OrderRefundPreviewLineAmount.md#orderrefundpreviewlineamount) | The amount for each line item in the request, in request order. Present when the request names line items. `line_items[]`: [field definitions](../models/OrderRefundPreview.md#orderrefundpreviewline_items). |
| `tender_estimates` | Required | Array of (object and Alternative shapes (see declared variants)) | The estimated amount for each original payment intent and gift card, in refund order. Their amounts add up to the refund total. Sum by tender_type for the totals that would return to the original payments and to the original gift cards. `tender_estimates[]`: [declared alternatives](../models/BuyerReturnPreviewResponse.md#buyerreturnpreviewresponsedataresolution-fields-1tender_estimates). |

### OrderRefundPreview.line_items[]

The current refund amount for one selected order line.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total for the selected line, including refunded tax. For a quantity target, use this as expected_amount_money when confirming the same quantity. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `order_line_item_id` | Required | string | ID of the selected order line. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. |

### OrderRefundPreview.tender_estimates[]

Declared alternatives: [BuyerReturnPreviewResponse.data.resolution fields 1.tender_estimates[]](../models/BuyerReturnPreviewResponse.md#buyerreturnpreviewresponsedataresolution-fields-1tender_estimates).

