[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreview

The estimated refund amounts by original tender and by selected order line.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `line_items` | Optional | Array of [OrderRefundPreviewLineAmount](../models/OrderRefundPreviewLineAmount.md#orderrefundpreviewlineamount) | The amount for each line item in the request, in request order. Present when the request names line items. `line_items[]`: [field definitions](../models/OrderRefundPreview.md#orderrefundpreviewline_items). |
| `original_gift_card_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total that would return to the original gift cards. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `original_payment_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total that would return to the original payments. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `tender_estimates` | Optional | Array of (object and Alternative shapes (see declared variants)) | `tender_estimates[]`: [declared alternatives](../models/OrderRefundPreview.md#orderrefundpreviewtender_estimates). |

### OrderRefundPreview.line_items[]

The current refund amount for one selected order line.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The total for the selected line, including refunded tax. For a quantity target, use this as expected_amount_money when confirming the same quantity. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `order_line_item_id` | Required | string | ID of the selected order line. Example: `"li_01KEZF7C008YPRCK7VDKTGWR31"`. |

### OrderRefundPreview.tender_estimates[]

One original tender and its estimated share of a return refund.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Estimated amount returned to this destination. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `destination` | Optional | string | Where this share would go. Present on resolution previews. Values: `"original"`, `"new_gift_card"`. |
| `gift_card_id` | Conditional | string | Original gift card. Present for gift_card_redemption tenders. Example: `"gc_01KEZF7C00RT1618WYBM1Y94CG"`. |
| `payment_intent_id` | Conditional | string | Original payment intent. Present for payment_intent tenders. Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. |
| `tender_type` | Required | string | Original tender that funds this share of the estimate. Values: `"payment_intent"`, `"gift_card_redemption"`. |

### OrderRefundPreview.tender_estimates[] variant 1: `tender_type` = `"payment_intent"`

oneOf with tender_type: "payment_intent": One original tender and its estimated share of a return refund..

- Condition: not (present(`gift_card_id`)).
- Required: `payment_intent_id`.
- Optional: `gift_card_id`.
- Constraints for `tender_type`: Values: `"payment_intent"`.

### OrderRefundPreview.tender_estimates[] variant 2: `tender_type` = `"gift_card_redemption"`

oneOf with tender_type: "gift_card_redemption": One original tender and its estimated share of a return refund..

- Condition: not (present(`payment_intent_id`)).
- Required: `gift_card_id`.
- Optional: `payment_intent_id`.
- Constraints for `tender_type`: Values: `"gift_card_redemption"`.

