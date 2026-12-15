[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateCheckoutSessionMountTokenResult

The embedded checkout session and the information needed to open it.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `checkout_session` | Required | [CheckoutSession](../models/CheckoutSession.md#checkoutsession) | The checkout session as it appears in a merchant read. A session in which a buyer completes an order's payment. `checkout_session`: [field definitions](../models/CreateCheckoutSessionMountTokenResponse.md#createcheckoutsessionmounttokenresponsedatacheckout_session). |
| `frame_url` | Optional | string | The Checkout frame URL, when frame presentation is available. Format: `uri`. |
| `mount_token` | Optional | string | The single-use token to give to Checkout. Omitted on an idempotent replay. |
| `mount_token_expires_at` | Required | string | When the mount token expires. Format: `date-time`. |
| `mount_url` | Required | string | The Checkout page URL. Its path grants no access without the mount token. Format: `uri`. |

### CreateCheckoutSessionMountTokenResult.checkout_session

Field definitions: [CreateCheckoutSessionMountTokenResponse.data.checkout_session](../models/CreateCheckoutSessionMountTokenResponse.md#createcheckoutsessionmounttokenresponsedatacheckout_session).

