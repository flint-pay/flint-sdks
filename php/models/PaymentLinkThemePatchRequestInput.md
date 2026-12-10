[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentLinkThemePatchRequestInput

Changes to a payment link's checkout theme. Send null on a field to clear it.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `accent_color` | Optional | string or null | Send null to clear it. minLength: `1`. maxLength: `50`. |
| `primary_color` | Optional | string or null | Send null to clear it. minLength: `1`. maxLength: `50`. |
| `title` | Optional | string or null | Title shown in place of the merchant’s business name. Use one line without line breaks, tabs, invisible control characters, links, phone numbers, email addresses, an @ sign, or angle brackets. Choose a name distinct from Flint Pay and its teams, including look-alike spellings. Send null to clear it. minLength: `1`. maxLength: `255`. |

