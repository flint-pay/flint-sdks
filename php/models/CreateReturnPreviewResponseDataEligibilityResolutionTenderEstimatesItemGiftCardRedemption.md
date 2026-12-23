[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateReturnPreviewResponseDataEligibilityResolutionTenderEstimatesItemGiftCardRedemption

One original tender and its estimated share of a refund.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [CreateReturnPreviewResponseDataEligibilityResolutionTenderEstimatesItemGiftCardRedemptionAmountMoney](../models/CreateReturnPreviewResponseDataEligibilityResolutionTenderEstimatesItemGiftCardRedemptionAmountMoney.md#createreturnpreviewresponsedataeligibilityresolutiontenderestimatesitemgiftcardredemptionamountmoney) | Estimated amount returned to this destination. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `destination` | Optional | string | Where this share would go. Present on return resolution previews. Values: `"original"`, `"new_gift_card"`. |
| `gift_card_id` | Required | string | Original gift card. Present for gift_card_redemption tenders. |
| `payment_intent_id` | Optional | string | Original payment intent. Present for payment_intent tenders. |
| `tender_type` | Required | string | Original tender that funds this share of the estimate. Values: `"gift_card_redemption"`. |

