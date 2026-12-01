[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LookupGiftCardRequestInput

The request body for: Look up a gift card code.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `code` | Required | string | The gift card's code. Case, spaces and hyphens are ignored. minLength: `1`. |
| `include_inactive` | Optional | boolean | When true, find the merchant's card even if it cannot be spent. Defaults to false. |

