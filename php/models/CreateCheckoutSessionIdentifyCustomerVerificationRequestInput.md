[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateCheckoutSessionIdentifyCustomerVerificationRequestInput

Confirm an email to use that customer's prices and customer-only promotions. While can_identify_customer is true, Flint emails a code to any valid address within the verification limits. The response follows the same shape for every address.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `channel` | Optional | string | How Flint delivers the code. Default: `"email"`. Values: `"email"`. |
| `email` | Required | string | Email the buyer typed, with no surrounding spaces. Customers are matched by email without regard to case. The local part before @ must be at most 64 octets (UTF-8 bytes). Format: `email`. minLength: `1`. maxLength: `255`. Example: `"buyer@example.com"`. |
| `purpose` | Required | string | What the buyer is confirming their email or number for. Values: `"identify_customer"`. |

