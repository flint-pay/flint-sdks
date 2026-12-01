[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutMarketingOptInPatchRequestInput

Patch object: fields you send are applied, fields you omit are unchanged. Send enabled, consent_text, or both.

minProperties: `1`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `consent_text` | Optional | string or null | The exact wording shown beside the checkbox and recorded with the consent. Send null to use Flint’s default wording with your business name in new sessions. minLength: `1`. maxLength: `500`. |
| `enabled` | Optional | boolean | Show the checkbox, initially unchecked. Default: `false`. |

