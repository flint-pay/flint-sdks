[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PayOrderRequestSetupInput

Request input. Response: [PayOrderRequestSetup](../models/PayOrderRequestSetup.md#payorderrequestsetup).

The `setup` variant of `PayOrderRequest`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `action` | Required | string | Save a payment method on an order with no balance, without charging it. Send setup_payment_source to start; omit it to continue the same setup attempt after the buyer finishes its pending action. Values: `"setup"`. |
| `buyer_contact` | Optional | [CheckoutBuyerContactRequestInput](../models/CheckoutBuyerContactRequestInput.md#checkoutbuyercontactrequestinput) | Buyer email and phone recorded on the order. A checkout session payment uses the session's saved contact for omitted fields. Email and phone cannot be null. minProperties: `1`. Buyer contact to supply with payment or save during checkout. Send at least one field. Values are stored exactly as sent, so an email with surrounding spaces is rejected. Checkout session updates keep omitted fields and accept null to clear a field. Payment requests do not accept null. Buyer email and phone recorded on the order. A checkout session payment uses the session's saved contact for omitted fields. Email and phone cannot be null. minProperties: `1`. Buyer contact to supply with payment or save during checkout. Send at least one field. Values are stored exactly as sent, so an email with surrounding spaces is rejected. Checkout session updates keep omitted fields and accept null to clear a field. Payment requests do not accept null. `buyer_contact`: [field definitions](../models/PayOrderRequestInput.md#payorderrequestinputbuyer_contact). |
| `buyer_ip_address` | Optional | string | The buyer's IP address for card-attempt limits. Send it with an API key or partner token when your server starts card setup on the buyer's behalf. minLength: `1`. maxLength: `64`. Input only. |
| `client_action_type` | Optional | string | How to complete the authentication step. Flint's API returns a Stripe client secret only for client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with cancellation_reason payment_returned. The Stripe secret can also confirm the payment with another card, so use it only with handleNextAction. Reader credentials do not support url; omit client_action_type or send stripe for reader payments. Defaults to url for a new confirmation; omission on a continuation keeps the existing type. Default: `"url"`. Values: `"url"`, `"stripe"`. |
| `expected_checkout_buyer_inputs` | Optional | object | The answers and choices the buyer reviewed. Send with the checkout session's own credential. If they differ from the saved checkout details, payment does not start and Flint returns VERSION_CONFLICT. `expected_checkout_buyer_inputs`: [field definitions](../models/PayOrderRequestInput.md#payorderrequestinput-variant-1expected_checkout_buyer_inputs). |
| `expected_delivery` | Optional | object | The delivery address the buyer reviewed. Send an empty object for pickup. Requires expected_version. Payment does not start if the order is priced for a different address. `expected_delivery`: [field definitions](../models/PayOrderRequestInput.md#payorderrequestinput-variant-1expected_delivery). |
| `expected_outstanding_money` | Optional | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | The amount the buyer approved for this payment. For a new invoice checkout payment, use payment_collection.stripe.elements.amount_money from the order read plus gift_card_estimate.gift_card_money if the buyer approved that allocation. When approved gift cards cover the whole collection, use gift_card_estimate.gift_card_money alone. Required with checkout credentials, and with an API key or partner token when the order has an open checkout session. Optional otherwise. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `expected_version` | Optional | integer | Version from the order you reviewed. Required when you send expected_delivery. A mismatch returns VERSION_CONFLICT, even when the outstanding amount is unchanged. Starting a payment advances the order's version. After a declined or failed attempt, use the order returned in the pay response or read the order again before retrying. When accepted_gift_card_allocation is sent, its order_version must match this value. Format: `int64`. minimum: `1`. |
| `payment_return_url` | Optional | string | Where Flint sends the buyer after a redirect or authentication step, adding only payment_intent_id for a payment, or payment_method_id for a setup. The completion message uses type flint.payment_action.completed and exactly that one subject key. Without it, the step ends on a Flint page that tells the parent or opener the step completed. Accepts an absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript, data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query strings are deliberately excluded so credentials and provider state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a checkout credential on order pay, omit payment_return_url; checkout sessions use their own configured return URL. minLength: `1`. maxLength: `2048`. |
| `setup_payment_source` | Optional | [PaymentSourceCredentialStripePaymentMethodInput](../models/PaymentSourceCredentialStripePaymentMethodInput.md#paymentsourcecredentialstripepaymentmethodinput) | The credential for the payment method to save. Nothing is charged. Required to start a setup. Omit it only to continue a setup attempt in requires_action with a pending setup step; continuation reuses that attempt. If no setup exists, omission returns 400 INVALID_REQUEST with detail REQUIRED and param setup_payment_source. A terminal or replaced setup returns 409 ACTION_NOT_ALLOWED naming the attempt and its status. The `stripe_payment_method` variant of `PaymentSourceCredential`. |

### PayOrderRequestSetupInput.buyer_contact

Field definitions: [PayOrderRequestInput.buyer_contact](../models/PayOrderRequestInput.md#payorderrequestinputbuyer_contact).

### PayOrderRequestSetupInput.expected_checkout_buyer_inputs

Field definitions: [PayOrderRequestInput variant 1.expected_checkout_buyer_inputs](../models/PayOrderRequestInput.md#payorderrequestinput-variant-1expected_checkout_buyer_inputs).

### PayOrderRequestSetupInput.expected_delivery

Field definitions: [PayOrderRequestInput variant 1.expected_delivery](../models/PayOrderRequestInput.md#payorderrequestinput-variant-1expected_delivery).

