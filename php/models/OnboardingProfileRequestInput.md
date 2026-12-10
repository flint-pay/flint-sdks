[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OnboardingProfileRequestInput

Contact and website details you submit for a merchant during onboarding. Send null to clear a field.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `email` | Optional | string or null | Send null to clear it. minLength: `1`. |
| `support_email` | Optional | string or null | Buyers see this address on receipts and in their account. Use your own support address. withflintpay.com and its subdomains are reserved for Flint. A support email is required before initial live activation. Send null to clear it. Once the merchant can accept live payments, clearing is available only to merchants exempt from the support email requirement. minLength: `1`. |
| `support_phone` | Optional | string or null | Send null to clear it. minLength: `1`. |
| `support_url` | Optional | string or null | Send null to clear it. minLength: `1`. |
| `website_url` | Optional | string or null | Send null to clear it. minLength: `1`. |

