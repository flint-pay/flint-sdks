[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreviewInput

The estimated refund amounts by original tender and by selected order line.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `line_items` | Optional | Array of [OrderRefundPreviewLineAmountInput](../models/OrderRefundPreviewLineAmountInput.md#orderrefundpreviewlineamountinput) | The amount for each line item in the request, in request order. Present when the request names line items. |
| `tender_estimates` | Required | Array of [RefundTenderEstimateInput](../models/RefundTenderEstimateInput.md#refundtenderestimateinput) | The estimated amount for each original payment intent and gift card, in refund order. Their amounts add up to the refund total. Sum by tender_type for the totals that would return to the original payments and to the original gift cards. |

