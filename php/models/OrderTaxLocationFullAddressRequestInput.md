[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderTaxLocationFullAddressRequestInput

A full street address you supply as an order's tax location.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `city` | Required | string | One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid. minLength: `1`. pattern: `\S`. |
| `country` | Required | string | ISO 3166-1 alpha-2 country code. minLength: `2`. maxLength: `2`. pattern: `^[A-Z]{2}$`. Example: `"US"`. |
| `line1` | Required | string | One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid. minLength: `1`. pattern: `\S`. |
| `line2` | Optional | string | One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid. minLength: `1`. |
| `postal_code` | Optional | string | One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid. minLength: `1`. pattern: `\S`. |
| `state` | Optional | string | One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid. minLength: `1`. pattern: `\S`. |

