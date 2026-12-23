[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnResolutionPreview

A preview of a return resolution before it is created: returned and replacement totals, adjustments, and amounts due to or from the buyer.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `adjustments` | Required | Array of [ReturnResolutionAdjustment](../models/ReturnResolutionAdjustment.md#returnresolutionadjustment) | Fees and credits to apply to the resolution, at most 50. |
| `based_on_return_version` | Required | integer | Version of the Return the preview was priced against. Format: `int64`. minimum: `0`. |
| `buyer_payment_amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Amount the buyer owes when `deduction_money` and `replacement_total_money` exceed `returned_total_money` plus `credit_adjustment_money`. Zero when the buyer is owed a refund and for `no_monetary_action`. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `buyer_payment_amount_money`: [field definitions](../models/BuyerReturnResolutionPreview.md#buyerreturnresolutionpreviewbuyer_payment_amount_money). |
| `buyer_refund_amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Value that goes back to the buyer: `returned_total_money` plus `credit_adjustment_money`, minus `deduction_money` and `replacement_total_money`, when that balance is zero or more. For `store_credit`, the value issued on new gift cards. Zero for `no_monetary_action`. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `buyer_refund_amount_money`: [field definitions](../models/BuyerReturnResolutionPreview.md#buyerreturnresolutionpreviewbuyer_refund_amount_money). |
| `calculated_at` | Required | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `corrects_return_resolution_id` | Optional | string | ID of the settled resolution to correct. Send only with `resolution_type: correction`. Example: `"retres_01KEZF7C00C7RZJN31W9SGMEQ3"`. |
| `credit_adjustment_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Credits the proposed resolution's adjustments would add to the value returned to the buyer. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `credit_adjustment_money`: [field definitions](../models/BuyerReturnResolutionPreview.md#buyerreturnresolutionpreviewcredit_adjustment_money). |
| `deduction_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Deductions the proposed resolution's adjustments would take, such as a restocking fee. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `deduction_money`: [field definitions](../models/BuyerReturnResolutionPreview.md#buyerreturnresolutionpreviewdeduction_money). |
| `dispute_covered_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Part of buyer_refund_amount_money already returned to the buyer through a verified lost chargeback or bank return. Applies to original-payment refund resolutions. Zero when verified loss covers none of the refund. Merchant only. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `dispute_covered_money`: [field definitions](../models/ReturnResolutionPreview.md#returnresolutionpreviewdispute_covered_money). |
| `line_items` | Required | Array of [ReturnResolutionLineItem](../models/ReturnResolutionLineItem.md#returnresolutionlineitem) | Return lines and quantities to cover, up to 100. Not allowed on a correction. |
| `refund_shortfall_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Buyer refund value that the original payments cannot fund and dispute_covered_money does not settle. Zero when fully payable or covered. buyer_refund_amount_money equals the tender_estimates total plus dispute_covered_money plus refund_shortfall_money. Create and confirm can refuse a shortfall with 409 LIMIT_EXCEEDED and maximum_money. They can also return 409 ACTION_NOT_ALLOWED with reason payment_disputed while a dispute holds the funds, or reason refund_unavailable when prior refunds exhaust the original payment balance for an original-payment refund. The refund_unavailable refusal omits maximum_money. Merchant only. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `refund_shortfall_money`: [field definitions](../models/ReturnResolutionPreview.md#returnresolutionpreviewrefund_shortfall_money). |
| `replacement_line_items` | Required | Array of [ReturnReplacementLineItem](../models/ReturnReplacementLineItem.md#returnreplacementlineitem) | Merchandise the buyer receives instead, up to 100. Send with `exchange` or `replacement`. |
| `replacement_total_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Total of the replacement items the buyer would receive. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `replacement_total_money`: [field definitions](../models/BuyerReturnResolutionPreview.md#buyerreturnresolutionpreviewreplacement_total_money). |
| `resolution_type` | Required | string | What the buyer gets for the approved quantity. Values: `"refund"`, `"exchange"`, `"replacement"`, `"store_credit"`, `"no_monetary_action"`, `"correction"`. |
| `return_id` | Required | string | ID of the Return the resolution is for. Example: `"ret_01KEZF7C00PG93650ZKVQNGF7X"`. |
| `returned_total_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Value of the returned units the proposed resolution covers. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `returned_total_money`: [field definitions](../models/BuyerReturnResolutionPreview.md#buyerreturnresolutionpreviewreturned_total_money). |
| `tender_estimates` | Required | Array of [RefundTenderEstimate](../models/RefundTenderEstimate.md#refundtenderestimate) | Estimated amounts by original tender and refund destination. For a replacement return, the order that collected a payment share is the payment intent's order_id. For a gift card share, read each refund's order_id after the resolution runs. Empty when no amount is payable. |

### ReturnResolutionPreview.buyer_payment_amount_money

Field definitions: [BuyerReturnResolutionPreview.buyer_payment_amount_money](../models/BuyerReturnResolutionPreview.md#buyerreturnresolutionpreviewbuyer_payment_amount_money).

### ReturnResolutionPreview.buyer_refund_amount_money

Field definitions: [BuyerReturnResolutionPreview.buyer_refund_amount_money](../models/BuyerReturnResolutionPreview.md#buyerreturnresolutionpreviewbuyer_refund_amount_money).

### ReturnResolutionPreview.credit_adjustment_money

Field definitions: [BuyerReturnResolutionPreview.credit_adjustment_money](../models/BuyerReturnResolutionPreview.md#buyerreturnresolutionpreviewcredit_adjustment_money).

### ReturnResolutionPreview.deduction_money

Field definitions: [BuyerReturnResolutionPreview.deduction_money](../models/BuyerReturnResolutionPreview.md#buyerreturnresolutionpreviewdeduction_money).

### ReturnResolutionPreview.dispute_covered_money

Part of buyer_refund_amount_money already returned to the buyer through a verified lost chargeback or bank return. Applies to original-payment refund resolutions. Zero when verified loss covers none of the refund. Merchant only. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### ReturnResolutionPreview.refund_shortfall_money

Buyer refund value that the original payments cannot fund and dispute_covered_money does not settle. Zero when fully payable or covered. buyer_refund_amount_money equals the tender_estimates total plus dispute_covered_money plus refund_shortfall_money. Create and confirm can refuse a shortfall with 409 LIMIT_EXCEEDED and maximum_money. They can also return 409 ACTION_NOT_ALLOWED with reason payment_disputed while a dispute holds the funds, or reason refund_unavailable when prior refunds exhaust the original payment balance for an original-payment refund. The refund_unavailable refusal omits maximum_money. Merchant only. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### ReturnResolutionPreview.replacement_total_money

Field definitions: [BuyerReturnResolutionPreview.replacement_total_money](../models/BuyerReturnResolutionPreview.md#buyerreturnresolutionpreviewreplacement_total_money).

### ReturnResolutionPreview.returned_total_money

Field definitions: [BuyerReturnResolutionPreview.returned_total_money](../models/BuyerReturnResolutionPreview.md#buyerreturnresolutionpreviewreturned_total_money).

