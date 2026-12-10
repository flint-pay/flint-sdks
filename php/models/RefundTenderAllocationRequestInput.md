[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## RefundTenderAllocationRequestInput

Where part of a refund goes: back to a payment intent or to a gift card redemption, with the amount.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Amount to refund to this tender. Above zero. For a gift card redemption it is in USD. Monetary amount represented as integer minor units plus an ISO 4217 currency code. Amount to refund to this tender. Above zero. For a gift card redemption it is in USD. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `amount_money`: [field definitions](../models/RefundTenderAllocationInputPaymentIntentInput.md#refundtenderallocationinputpaymentintentinputamount_money), [field definitions](../models/RefundTenderAllocationInputGiftCardRedemptionInput.md#refundtenderallocationinputgiftcardredemptioninputamount_money). |
| `destination` | Optional | string | Where this allocation is refunded. original returns value to the tender that paid; new_gift_card issues new Flint gift cards. Payment intent store credit requires a succeeded USD card, Apple Pay, Google Pay, or Link payment that belongs to an order, with no open inquiry, open chargeback, or lost chargeback. Affirm, ACH debit, other payment options, non-USD payments, and payments without an order return INVALID_REQUEST with a NOT_ALLOWED detail. Inquiries and chargebacks use the dispute refusal for store credit. Gift card redemption destinations are unaffected by the payment restrictions. Default: `"original"`. Values: `"original"`, `"new_gift_card"`. |
| `gift_card_redemption_id` | Conditional | string | The captured redemption to refund. Required for tender_type gift_card_redemption. minLength: `1`. pattern: `^gcr_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"gcr_01KEZF7C002YD2G2J734RRZTWT"`. |
| `payment_intent_id` | Conditional | string | The succeeded payment intent to refund. Required for tender_type payment_intent. minLength: `1`. pattern: `^pi_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"pi_01KEZF7C00G8H9D509YEV22P7R"`. |
| `tender_type` | Required | string | Which kind of original tender to refund. Values: `"payment_intent"`, `"gift_card_redemption"`. |

### RefundTenderAllocationRequestInput variant 1: `tender_type` = `"payment_intent"`

oneOf with tender_type: "payment_intent": The `payment_intent` variant of `RefundTenderAllocationInput`..

- Condition: not (present(`gift_card_redemption_id`)).
- Required: `payment_intent_id`.
- Optional: `gift_card_redemption_id`.
- Constraints for `tender_type`: Values: `"payment_intent"`.

### RefundTenderAllocationRequestInput variant 2: `tender_type` = `"gift_card_redemption"`

oneOf with tender_type: "gift_card_redemption": The `gift_card_redemption` variant of `RefundTenderAllocationInput`..

- Condition: not (present(`payment_intent_id`)).
- Required: `gift_card_redemption_id`.
- Optional: `payment_intent_id`.
- Constraints for `tender_type`: Values: `"gift_card_redemption"`.

### RefundTenderAllocationRequestInput variant 1.amount_money

Field definitions: [RefundTenderAllocationInputPaymentIntentInput.amount_money](../models/RefundTenderAllocationInputPaymentIntentInput.md#refundtenderallocationinputpaymentintentinputamount_money).

### RefundTenderAllocationRequestInput variant 2.amount_money

Field definitions: [RefundTenderAllocationInputGiftCardRedemptionInput.amount_money](../models/RefundTenderAllocationInputGiftCardRedemptionInput.md#refundtenderallocationinputgiftcardredemptioninputamount_money).

