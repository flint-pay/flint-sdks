[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateCheckoutSessionMountTokenResultInput

The embedded checkout session and the information needed to open it.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `checkout_session` | Required | [CheckoutSessionInput](../models/CheckoutSessionInput.md#checkoutsessioninput) | The checkout session as it appears in a merchant read. A session in which a buyer completes an order's payment. |
| `frame_url` | Optional | string | The Checkout frame URL, when frame presentation is available. Format: `uri`. Example: `"https://example.com/receipt"`. |
| `mount_token` | Optional | string | The single-use token to give to Checkout. Omitted on an idempotent replay. |
| `mount_token_expires_at` | Required | string | When the mount token expires. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `mount_url` | Required | string | The Checkout page URL. Its path grants no access without the mount token. Format: `uri`. Example: `"https://example.com/receipt"`. |

