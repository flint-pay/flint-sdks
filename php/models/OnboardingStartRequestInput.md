[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OnboardingStartRequestInput

The request body for: Start onboarding flow.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `business_name` | Optional | string | Business name buyers see. Applied only when verification creates a merchant; existing merchants keep their profile. Use a single line without links, phone numbers, email addresses, an @ sign, or angle brackets. Surrounding whitespace is trimmed. Choose a name distinct from Flint Pay and its teams, including look-alike spellings. minLength: `1`. maxLength: `120`. |
| `email` | Required | string | Email address to verify. Use a full domain name, such as example.com. The address can be up to 254 bytes, with up to 64 bytes before the @. Surrounding spaces are trimmed. minLength: `1`. |
| `first_name` | Required | string | First name, up to 100 characters before trimming, without links, angle brackets, or control characters. Surrounding spaces are trimmed. minLength: `1`. maxLength: `100`. |
| `last_name` | Required | string | Last name, up to 100 characters before trimming, without links, angle brackets, or control characters. Surrounding spaces are trimmed. minLength: `1`. maxLength: `100`. |
| `support_email` | Optional | string | Support email shown to buyers. Applied only to a newly created merchant. Use your own support address. withflintpay.com and its subdomains are reserved for Flint. minLength: `1`. |
| `support_phone` | Optional | string | Support phone shown to buyers, in E.164 format. Applied only to a newly created merchant. minLength: `1`. maxLength: `16`. pattern: `^\+[1-9][0-9]{6,14}$`. |
| `support_url` | Optional | string | Support URL shown to buyers. Applied only to a newly created merchant. minLength: `1`. |
| `timezone` | Optional | string | IANA business time zone for a newly created merchant, such as America/Chicago. Used for reports and business dates. Omit to leave it unset. Existing merchants keep their time zone. minLength: `1`. |
| `website_url` | Optional | string | Public business website URL. Applied only to a newly created merchant. minLength: `1`. |

