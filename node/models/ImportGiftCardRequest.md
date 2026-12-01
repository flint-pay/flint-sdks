[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportGiftCardRequest

A gift card with imported value. Send its existing code, a notification to email a new code, or both.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `currency` | Required | string | ISO 4217 currency code. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Example: `"USD"`. Values: `"USD"`. |
| `customer_id` | Optional | string | The customer associated with this gift card. minLength: `1`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. |
| `external_reference_id` | Optional | string | Caller-owned identifier for this resource in an external system. minLength: `1`. maxLength: `255`. Example: `"warehouse-1842"`. |
| `funding` | Required | [ImportGiftCardFunding](../models/ImportGiftCardFunding.md#importgiftcardfunding) | The existing gift card value to add and its source. The value and source of the imported gift card. |
| `notification` | Conditional | [GiftCardNotificationRecipient](../models/GiftCardNotificationRecipient.md#giftcardnotificationrecipient) | Optional recipient notification recorded with issuance. Requires commerce.gift_cards.secrets.write in addition to issuance authority. Who receives a gift card notification: their `email`, optional `name` and `message`, and an optional `send_at` time. |

### ImportGiftCardRequest variant 1: `currency` = `"USD"`

anyOf variant 1.

- Optional: `notification`.

### ImportGiftCardRequest variant 2: `currency` = `"USD"`

anyOf variant 2.

- Required: `notification`.

