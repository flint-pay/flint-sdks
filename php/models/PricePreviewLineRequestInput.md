[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PricePreviewLineRequestInput

One variant and quantity to price.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `quantity` | Required | integer | The quantity to price on this line must be a whole number because fractional quantities are not supported. Format: `int64`. minimum: `1`. maximum: `9999`. |
| `variant_id` | Required | string | Flint catalog variant ID. Gift card variants are refused. minLength: `1`. pattern: `^var_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. |

