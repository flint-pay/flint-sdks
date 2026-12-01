[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportGiftCardRequestInput

Request input. Response: [ImportGiftCardRequest](../models/ImportGiftCardRequest.md#importgiftcardrequest).

A gift card with imported value. Send its existing code, a notification to email a new code, or both.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Conditional | string | Existing gift card code, accepted only with funding.source.funding_source_type import. Must contain 8 to 32 letters and digits after removing spaces and hyphens, and at least 12 when it has only digits. Matching ignores case. A 16-character code in Flint's own alphabet also reads O as 0 and I or L as 1. The supplied code is never returned. minLength: `1`. maxLength: `64`. Input only. |
| `currency` | Required | string | ISO 4217 currency code. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Example: `"USD"`. Values: `"USD"`. |
| `customer_id` | Optional | string | The customer associated with this gift card. minLength: `1`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `external_reference_id` | Optional | string | Caller-owned identifier for this resource in an external system. minLength: `1`. maxLength: `255`. Example: `"warehouse-1842"`. |
| `funding` | Required | [ImportGiftCardFundingInput](../models/ImportGiftCardFundingInput.md#importgiftcardfundinginput) | The existing gift card value to add and its source. The value and source of the imported gift card. |
| `notification` | Conditional | [GiftCardNotificationRecipientInput](../models/GiftCardNotificationRecipientInput.md#giftcardnotificationrecipientinput) | Optional recipient notification recorded with issuance. Requires commerce.gift_cards.secrets.write in addition to issuance authority. Who receives a gift card notification: their `email`, optional `name` and `message`, and an optional `send_at` time. |

### ImportGiftCardRequestInput variant 1: `currency` = `"USD"`

anyOf variant 1.

- Required: `code`.
- Optional: `notification`.

### ImportGiftCardRequestInput variant 2: `currency` = `"USD"`

anyOf variant 2.

- Required: `notification`.
- Optional: `code`.

