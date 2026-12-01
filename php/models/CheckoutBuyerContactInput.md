[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutBuyerContactInput

Buyer contact supplied with payment or saved during checkout.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `accepts_marketing` | Optional | boolean | Whether the buyer opted into marketing during checkout. On an order, this is the choice recorded when payment started. An omitted value in an older response means false. |
| `company_name` | Optional | string or null | Company name saved in checkout or recorded when payment started. Null when no company name was saved. Older stored responses may omit it. maxLength: `255`. |
| `email` | Required | string or null | Email supplied for the buyer, exactly as sent. Null when no email is saved; is_email_cleared distinguishes an explicit clear. Format: `email`. maxLength: `255`. Example: `"buyer@example.com"`. |
| `is_email_cleared` | Required | boolean | True when the buyer explicitly cleared the email, including before entering one. Saving an email resets it to false. Do not restore a prefilled email while true. |
| `is_phone_cleared` | Required | boolean | True when the buyer explicitly cleared the phone, including before entering one. Saving a phone resets it to false. Do not restore a prefilled phone while true. |
| `phone` | Required | string or null | Phone supplied for the buyer, in E.164 format. Null when no phone is saved; is_phone_cleared distinguishes an explicit clear. pattern: `^\+[1-9][0-9]{1,14}$`. |
| `updated_at` | Optional | string | When the buyer last changed the saved checkout contact. Omitted on order buyer contact. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |

