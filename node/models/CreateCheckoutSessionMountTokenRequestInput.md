[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateCheckoutSessionMountTokenRequestInput

Request input. Response: [CreateCheckoutSessionMountTokenRequest](../models/CreateCheckoutSessionMountTokenRequest.md#createcheckoutsessionmounttokenrequest).

The request body for: Create a checkout mount token.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `mount_secret` | Required | string | The mount secret returned when the embedded checkout session was created. minLength: `1`. Input only. |
| `page_url` | Optional | string | The page opening Checkout. Use the session's page_origin and omit credentials, query parameters, and fragments. Format: `uri`. minLength: `1`. Example: `"https://example.com/receipt"`. |

