[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutMarketingOptInInput

Optional marketing checkbox shown below the buyer’s email. The buyer chooses whether to check it.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `consent_text` | Optional | string | The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts. minLength: `1`. maxLength: `500`. |
| `enabled` | Optional | boolean | Show the checkbox, initially unchecked. Default: `false`. |

