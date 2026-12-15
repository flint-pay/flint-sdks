[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateCheckoutSessionMountTokenRequest

The request body for: Create a checkout mount token.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `page_url` | Optional | string | The page opening Checkout. Use the session's page_origin and omit credentials, query parameters, and fragments. Format: `uri`. minLength: `1`. Example: `"https://example.com/receipt"`. |

