[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateReturnPreviewResponseDataResolutionResolutionRefundShortfallMoney

Buyer refund value that the original payments cannot fund and dispute_covered_money does not settle. Zero when fully payable or covered. buyer_refund_amount_money equals the tender_estimates total plus dispute_covered_money plus refund_shortfall_money. Create and confirm can refuse a shortfall with 409 LIMIT_EXCEEDED and maximum_money. They can also return 409 ACTION_NOT_ALLOWED with reason payment_disputed while a dispute holds the funds, or reason refund_unavailable when prior refunds exhaust the original payment balance for an original-payment refund. The refund_unavailable refusal omits maximum_money. Merchant only.

Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Response model.

Fields, types, descriptions and enum values: [CreateReturnPreviewResponseDataEligibilityResolutionRefundShortfallMoney](../models/CreateReturnPreviewResponseDataEligibilityResolutionRefundShortfallMoney.md#createreturnpreviewresponsedataeligibilityresolutionrefundshortfallmoney).

