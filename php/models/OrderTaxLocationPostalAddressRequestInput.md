[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderTaxLocationPostalAddressRequestInput

A postal code, with an optional country, you supply as an order's tax location.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `country` | Optional | string | ISO 3166-1 alpha-2 country code. minLength: `2`. maxLength: `2`. pattern: `^[A-Z]{2}$`. Default: `"US"`. Example: `"US"`. |
| `postal_code` | Required | string | One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid. minLength: `1`. pattern: `\S`. |

