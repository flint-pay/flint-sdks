[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutSessionBuyerContactRequestInput

Contact details and marketing choice the buyer saves during checkout. Send at least one field. Omitted fields are unchanged. Send null to clear email, phone, or company_name.

minProperties: `1`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `accepts_marketing` | Optional | boolean | Whether the buyer checked the marketing box. Sending true requires an enabled marketing opt-in on this session. |
| `company_name` | Optional | string or null | Company name the buyer supplies. Send null to clear it. Accepted only when this session collects a company name. minLength: `1`. maxLength: `255`. |
| `email` | Optional | string or null | Email for the buyer, such as buyer@example.com. On checkout session updates, null clears the saved email. The local part before @ must be at most 64 octets (UTF-8 bytes). Format: `email`. minLength: `1`. maxLength: `255`. Example: `"buyer@example.com"`. |
| `phone` | Optional | string or null | Phone for the buyer, in E.164 format, such as +14155551234. On checkout session updates, null clears the saved phone. minLength: `1`. pattern: `^\+[1-9][0-9]{1,14}$`. |

