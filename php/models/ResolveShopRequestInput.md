[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ResolveShopRequestInput

A cart to turn into a hosted checkout.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `cart_key` | Optional | string | Private random UUID version 4 shared by all checkout starts for one cart. Later resolves with the same lines reuse its open checkout across resolution contexts and idempotency keys. Changing the lines replaces the checkout only when its previous order can safely close unpaid. Use a fresh key for a new cart after the order is paid or placed. Format: `uuid`. minLength: `1`. |
| `client_reference` | Optional | string | Buyer or cart reference copied to the order and checkout session. minLength: `1`. maxLength: `255`. |
| `line_items` | Required | Array of [ResolveShopLineItemRequestInput](../models/ResolveShopLineItemRequestInput.md#resolveshoplineitemrequestinput) | Cart lines in order. Lines may repeat a listing. minItems: `1`. maxItems: `50`. |
| `prefill` | Optional | [PaymentLinkResolvePrefillRequestInput](../models/PaymentLinkResolvePrefillRequestInput.md#paymentlinkresolveprefillrequestinput) | Buyer-editable email prefill. Buyer-editable email prefill for payment-link checkout. It never identifies a customer. |
| `resolution_context` | Required | string | Private resolution context from the public shop read. minLength: `1`. |

