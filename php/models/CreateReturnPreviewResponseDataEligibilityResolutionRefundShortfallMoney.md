[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateReturnPreviewResponseDataEligibilityResolutionRefundShortfallMoney

Buyer refund value that the original payments cannot fund and dispute_covered_money does not settle. Zero when fully payable or covered. buyer_refund_amount_money equals the tender_estimates total plus dispute_covered_money plus refund_shortfall_money. Create and confirm refuse a shortfall with 409 LIMIT_EXCEEDED and maximum_money, or 409 ACTION_NOT_ALLOWED with reason payment_disputed while a dispute holds the funds. Merchant only.

Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Response model.

Fields, types, descriptions and enum values: [DeliveryPreviewResponseDataDeliveryOptionsLineItemsItemVariantGiftCardPurchaseFaceValueMoney](../models/DeliveryPreviewResponseDataDeliveryOptionsLineItemsItemVariantGiftCardPurchaseFaceValueMoney.md#deliverypreviewresponsedatadeliveryoptionslineitemsitemvariantgiftcardpurchasefacevaluemoney).

