[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderRefundPreview

The estimated refund amounts by original tender and by selected order line.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `line_items` | Optional | Array of [OrderRefundPreviewLineAmount](../models/OrderRefundPreviewLineAmount.md#orderrefundpreviewlineamount) | The amount for each line item in the request, in request order. Present when the request names line items. |
| `tender_estimates` | Required | Array of [RefundTenderEstimate](../models/RefundTenderEstimate.md#refundtenderestimate) | The estimated amount for each original payment intent and gift card, in refund order. Their amounts add up to the refund total. Sum by tender_type for the totals that would return to the original payments and to the original gift cards. |

