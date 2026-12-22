[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PayOrderRequest

The request body for: Pay order.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `accepted_gift_card_allocation` | Conditional | [OrderGiftCardAllocationAcceptance](../models/OrderGiftCardAllocationAcceptance.md#ordergiftcardallocationacceptance) | The gift card allocation to apply to this payment. Send `order_version`, `gift_cards`, `gift_card_money`, and `processor_money` as they appear in the order's current `gift_card_estimate`. Accept the exact gift_card_estimate returned on the current order, including all selected cards and both totals. Requires an Idempotency-Key. Gift card payments collect the full amount due and may use one processor payment intent for the processor_money remainder. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply. |
| `action` | Required | string |  |
| `buyer_contact` | Optional | [CheckoutBuyerContactRequest](../models/CheckoutBuyerContactRequest.md#checkoutbuyercontactrequest) | Buyer email and phone recorded on the order. A checkout session payment uses the session's saved contact for omitted fields. Email and phone cannot be null. minProperties: `1`. Buyer contact to supply with payment or save during checkout. Send at least one field. Values are stored exactly as sent, so an email with surrounding spaces is rejected. Checkout session updates keep omitted fields and accept null to clear a field. Payment requests do not accept null. Buyer email and phone recorded on the order. A checkout session payment uses the session's saved contact for omitted fields. Email and phone cannot be null. minProperties: `1`. Buyer contact to supply with payment or save during checkout. Send at least one field. Values are stored exactly as sent, so an email with surrounding spaces is rejected. Checkout session updates keep omitted fields and accept null to clear a field. Payment requests do not accept null. `buyer_contact`: [field definitions](../models/PayOrderRequest.md#payorderrequestbuyer_contact). |
| `client_action_type` | Optional | string | How to complete the authentication step. Flint's API returns a Stripe client secret only for client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with cancellation_reason payment_returned. The Stripe secret can also confirm the payment with another card, so use it only with handleNextAction. Reader credentials do not support url; omit client_action_type or send stripe for reader payments. Defaults to url for a new confirmation; omission on a continuation keeps the existing type. Default: `"url"`. Values: `"url"`, `"stripe"`. |
| `expected_checkout_buyer_inputs` | Conditional | object | The answers and choices the buyer reviewed. Send with the checkout session's own credential. If they differ from the saved checkout details, payment does not start and Flint returns VERSION_CONFLICT. `expected_checkout_buyer_inputs`: [field definitions](../models/PayOrderRequest.md#payorderrequest-variant-1expected_checkout_buyer_inputs). |
| `expected_delivery` | Conditional | object | The delivery address the buyer reviewed. Send an empty object for pickup. Requires expected_version. Payment does not start if the order is priced for a different address. `expected_delivery`: [field definitions](../models/PayOrderRequest.md#payorderrequest-variant-1expected_delivery). |
| `expected_outstanding_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Monetary amount represented as integer minor units plus an ISO 4217 currency code. `expected_outstanding_money`: [field definitions](../models/PayOrderRequest.md#payorderrequest-variant-1expected_outstanding_money), [field definitions](../models/PayOrderRequest.md#payorderrequest-variant-4expected_outstanding_money). |
| `expected_version` | Conditional | integer | Version from the order you reviewed. Required when you send expected_delivery. A mismatch returns VERSION_CONFLICT, even when the outstanding amount is unchanged. Starting a payment advances the order's version. After a declined or failed attempt, use the order returned in the pay response or read the order again before retrying. When accepted_gift_card_allocation is sent, its order_version must match this value. Format: `int64`. minimum: `1`. |
| `payment_return_url` | Optional | string | Where Flint sends the buyer after a redirect or authentication step, adding only payment_intent_id for a payment, or payment_method_id for a setup. The completion message uses type flint.payment_action.completed and exactly that one subject key. Without it, the step ends on a Flint page that tells the parent or opener the step completed. Accepts an absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript, data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query strings are deliberately excluded so credentials and provider state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a checkout credential on order pay, omit payment_return_url; checkout sessions use their own configured return URL. minLength: `1`. maxLength: `2048`. |
| `payment_source` | Conditional | [PaymentSourceCredential](../models/PaymentSourceCredential.md#paymentsourcecredential) | A saved card on a checkout whose customer came from a code requires a code confirmed with this credential in the last 15 minutes when the order ships to a new address. Otherwise pay returns 409 ACTION_NOT_ALLOWED with reason verification_required and a next action to request purpose pay_to_new_address. Known addresses are saved addresses or destinations of earlier paid orders for this customer at this business; for a Flint wallet card, wallet addresses count too. Pickup and orders that ship nothing never require it. A merchant-named customer, typed card, Apple Pay, and Google Pay are unaffected. The credential you provide to pay an order: a payment source token, a saved payment method ID, or a Stripe confirmation token. |
| `platform_fee` | Conditional | [PlatformFeeRequest](../models/PlatformFeeRequest.md#platformfeerequest) | A platform fee your partner app charges on the processor payment pay creates, checked against what that payment collects after gift cards. A pay that gift cards or a zero balance settle creates no processor payment and charges no fee. Only a partner app install token can send it; from any other credential it is INVALID_REQUEST with NOT_ALLOWED on platform_fee. A subscription_plan checkout session, or an order whose payment starts or renews a subscription, refuses it with INVALID_REQUEST and NOT_ALLOWED on platform_fee, because Flint's billing creates the renewals. Set platform_fee_rule on the subscription or its checkout session. amount_money.amount must be at least 1 minor unit; otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money.amount. Omit platform_fee to charge no fee. The fee must be in the payment's currency, at most the platform fee cap the merchant approved for this amount, and below the amount; otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money, with maximum_money when the cap or the amount bounds it. Without an approved cap in this currency it is ACTION_NOT_ALLOWED with reason platform_fee_consent_required. In live mode the partner app's platform_fees capability must be active; otherwise ACTION_NOT_ALLOWED with capability platform_fees and the reason the app's platform status gives. Test mode never checks the capability. Flint lowers the fee, or cancels it, when the cap or Flint's own fees leave less at confirm or capture, so the payment never fails because of it. Part of the request fingerprint. See Platform fees. A platform fee the partner app charges on the payment, beside Flint's fees. The installed merchant pays it, and Flint takes no share of it. |
| `save_payment_method` | Conditional | boolean | Saves the card this payment collects. The credential determines how it is saved. With an API key, partner token, or Dashboard session, saves the card for the order's customer with usage off_session, so you can charge it later without the buyer. Send true only when the buyer agreed to that on your page. Requires customer_id on the order and exactly one newly collected card, Apple Pay, or Google Pay credential: payment_source.stripe.confirmation_token created with setup_future_usage off_session, or payment_source.stripe.payment_method (credential_type stripe_payment_method). For confirm_payment_intents, send the credential in payment_intents[i].payment_source.stripe.confirmation_token or payment_intents[i].payment_source.stripe.payment_method. Other selected payments may use saved payment methods. API keys and partner tokens also need payments.payment_methods.write. Flint saves the card once the payment is approved, including an authorization awaiting capture, sends payment_method.activated, and sets payment_source.card.payment_method_id on the payment intent. If the bank asks the buyer to authenticate, that one authentication also covers the saved card. A resume keeps the choice the attempt started with. With the checkout session's own credential, records the buyer's choice to save the card they typed for faster checkout at this merchant. Send true only from the checkout session's own credential, when the session's can_save_payment_method is true, for one newly collected card sent as payment_source.stripe.confirmation_token, or payment_intents[i].payment_source.stripe.confirmation_token for a selected payment, created with setup_future_usage on_session. The card is saved with usage on_session once the payment succeeds, for the customer the checkout acts for: the customer the merchant created the session for, or the customer whose email the buyer confirmed in it. When save_payment_method_requires_verification is true, buyer_contact.email is required. The card is kept pending for the customer with that email, creating one if needed, and opens nothing until confirmed on the receipt within 24 hours. Without save_payment_method_phone, payment_method_save.email_confirmation_required is true and an emailed code confirms the save with purpose confirm_saved_payment_method and channel email. The code goes only to the email given with the payment. Subscription signup and setup still require email verification before collection when the email belongs to an existing customer. A checkout the buyer bound by a texted code saves the card with that number. A checkout whose buyer confirmed the customer's email can also send save_payment_method_phone, to save the card with a number the buyer confirms by text after paying. A checkout can send the buyer's choice with every payment button: Apple Pay, Google Pay, a bank account, or Affirm, in payment_source.stripe.confirmation_token created with no setup_future_usage, pays without the save, and the payment attempt's payment_method_save reports not_saved with reason payment_method_not_saveable. The session's save_payment_method_types lists what is saved. Send false or omit it when the buyer does not choose to save; payment_source.stripe.confirmation_token must then have no setup_future_usage, except for a subscription signup. Default: `false`. |
| `save_payment_method_consent_text` | Conditional | string | The wording the buyer agreed to when saving this card. Send only when save_payment_method is true, using an API key or partner token with payments.payment_methods.write, or a Dashboard session. Flint trims surrounding whitespace and stores the remaining text exactly. The trimmed wording must contain 1 to 1,000 characters and cannot contain a null character. Checkout supplies its own wording and cannot send this field. minLength: `1`. pattern: `^[\t-\r    -     　]*[^\x00\t-\r    -     　]([^\x00]{0,998}[^\x00\t-\r    -     　])?[\t-\r    -     　]*$`. |
| `save_payment_method_phone` | Conditional | string | A US or Canadian mobile phone number in E.164 format, such as +14155552671, that confirms a card saved while the checkout acts for no customer, or for the customer whose email the buyer confirmed in it. Send it with save_payment_method: true only from the checkout session's own credential, when the session's can_save_payment_method_with_phone is true. The card is kept for the customer the checkout acts for, or else the merchant's customer with the buyer's email, once the payment succeeds, or once it is approved when the merchant captures later, but works for nothing until the buyer confirms it within 24 hours, with a code texted to this number or, when the customer's email is the email of the payment, emailed there instead: request the code with POST /v1/checkout-sessions/{checkout_session_id}/customer-verifications and purpose confirm_saved_payment_method, and read payment_method_save on the checkout session. A card saved with the number makes it the customer's saved number, and the cards saved with the number it replaces are removed. A card not confirmed in time is not saved. minLength: `1`. maxLength: `16`. pattern: `^\+1[2-9][0-9]{2}[2-9][0-9]{6}$`. |
| `splits` | Conditional | Array of [PaymentSplitRequest](../models/PaymentSplitRequest.md#paymentsplitrequest) | Divide this payment's funds between the collecting merchant and sellers; this is separate from split tender, where a buyer uses several payment methods. Only the collecting merchant's own credentials can send splits. Each install must belong to the same app owned by the collecting merchant, with the seller's approval in this mode and readiness to receive payouts. Test mode needs no platform review; live mode requires the app's active payment_splits capability and Flint support for the collecting account. Can't be combined with platform_fee or saved payment credentials. The total must fit after the largest Flint fee for the offered payment options, leaving one minor unit for the collecting merchant; otherwise INVALID_REQUEST with INVALID_VALUE on splits and maximum_money. Fixed after create, except capture's final amounts. Part of the idempotency fingerprint. On pay, the total must fit the processor payment after gift cards. A payment funded entirely by gift cards can't have splits. minItems: `1`. maxItems: `25`. |
| `completion_behavior` | Conditional | string | What happens when the selected payment intents don't cover the balance. Defaults to complete_order. Values: `"complete_order"`, `"partial_payment"`. |
| `payment_intents` | Conditional | Array of [OrderPaymentIntentSelection](../models/OrderPaymentIntentSelection.md#orderpaymentintentselection) | The payment intents to confirm, each with the credential to use. Send at least one. With a reader credential, send only one payment intent. minItems: `1`. |
| `setup_payment_source` | Conditional | [PaymentSourceCredentialStripePaymentMethod](../models/PaymentSourceCredentialStripePaymentMethod.md#paymentsourcecredentialstripepaymentmethod) | The credential for the payment method to save. Nothing is charged. Required to start a setup. Omit it only to continue a setup attempt in requires_action with a pending setup step; continuation reuses that attempt. If no setup exists, omission returns 400 INVALID_REQUEST with detail REQUIRED and param setup_payment_source. A terminal or replaced setup returns 409 ACTION_NOT_ALLOWED naming the attempt and its status. The `stripe_payment_method` variant of `PaymentSourceCredential`. |
| `order_payment_attempt_id` | Conditional | string | ID of the payment attempt to resume, prefixed `opat_`. Resume it only when its `is_resumable` is true. minLength: `1`. Example: `"opat_01KEZF7C00B5PW9F2R8A4YSH5D"`. |

### PayOrderRequest variant 1: `action` = `"pay"`

oneOf with action: "pay": The `pay` variant of `PayOrderRequest`..

- Condition: not (present(`splits`, `platform_fee`)).
- Condition: not (present(`splits`, `save_payment_method`) and `save_payment_method`: Values: `true`.).
- Condition: not (present(`splits`, `payment_source`) and `payment_source`: Alternative shapes (see declared variants)).
- Optional: `accepted_gift_card_allocation`, `expected_checkout_buyer_inputs`, `expected_delivery`, `expected_version`, `payment_source`, `platform_fee`, `save_payment_method`, `save_payment_method_consent_text`, `save_payment_method_phone`, `splits`.
- Undeclared: `completion_behavior`, `payment_intents`, `setup_payment_source`, `order_payment_attempt_id`.
- Constraints for `action`: Pay the order's outstanding balance with a payment source you send. Flint creates the payment for you. Values: `"pay"`.
- Constraints for `expected_outstanding_money`: The amount the buyer approved for this payment. For a new invoice checkout payment, use payment_collection.stripe.elements.amount_money from the order read plus gift_card_estimate.gift_card_money if the buyer approved that allocation. When approved gift cards cover the whole collection, use gift_card_estimate.gift_card_money alone. Required with checkout credentials, and with an API key or partner token when the order has an open checkout session. Optional otherwise. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.

### PayOrderRequest variant 2: `action` = `"confirm_payment_intents"`

oneOf with action: "confirm_payment_intents": The `confirm_payment_intents` variant of `PayOrderRequest`..

- Required: `payment_intents`.
- Optional: `accepted_gift_card_allocation`, `completion_behavior`, `expected_checkout_buyer_inputs`, `expected_delivery`, `expected_version`, `save_payment_method`, `save_payment_method_consent_text`, `save_payment_method_phone`.
- Undeclared: `payment_source`, `platform_fee`, `splits`, `setup_payment_source`, `order_payment_attempt_id`.
- Constraints for `action`: Confirm payment intents you already created for the order. Values: `"confirm_payment_intents"`.
- Constraints for `expected_outstanding_money`: The amount the buyer approved for this payment. For a new invoice checkout payment, use payment_collection.stripe.elements.amount_money from the order read plus gift_card_estimate.gift_card_money if the buyer approved that allocation. When approved gift cards cover the whole collection, use gift_card_estimate.gift_card_money alone. Required with checkout credentials, and with an API key or partner token when the order has an open checkout session. Optional otherwise. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.

### PayOrderRequest variant 3: `action` = `"setup"`

oneOf with action: "setup": The `setup` variant of `PayOrderRequest`..

- Optional: `expected_checkout_buyer_inputs`, `expected_delivery`, `expected_version`, `setup_payment_source`.
- Undeclared: `accepted_gift_card_allocation`, `payment_source`, `platform_fee`, `save_payment_method`, `save_payment_method_consent_text`, `save_payment_method_phone`, `splits`, `completion_behavior`, `payment_intents`, `order_payment_attempt_id`.
- Constraints for `action`: Save a payment method on an order with no balance, without charging it. Send setup_payment_source to start; omit it to continue the same setup attempt after the buyer finishes its pending action. Values: `"setup"`.
- Constraints for `expected_outstanding_money`: The amount the buyer approved for this payment. For a new invoice checkout payment, use payment_collection.stripe.elements.amount_money from the order read plus gift_card_estimate.gift_card_money if the buyer approved that allocation. When approved gift cards cover the whole collection, use gift_card_estimate.gift_card_money alone. Required with checkout credentials, and with an API key or partner token when the order has an open checkout session. Optional otherwise. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.

### PayOrderRequest variant 4: `action` = `"resume"`

oneOf with action: "resume": The `resume` variant of `PayOrderRequest`..

- Required: `order_payment_attempt_id`.
- Undeclared: `accepted_gift_card_allocation`, `expected_checkout_buyer_inputs`, `expected_delivery`, `expected_version`, `payment_source`, `platform_fee`, `save_payment_method`, `save_payment_method_consent_text`, `save_payment_method_phone`, `splits`, `completion_behavior`, `payment_intents`, `setup_payment_source`.
- Constraints for `action`: Continue a payment attempt after the buyer finishes its pending actions. Values: `"resume"`.
- Constraints for `expected_outstanding_money`: Optional. When sent, Flint compares it with the amount fixed on the attempt, not the order's current balance.

### PayOrderRequest.buyer_contact

Buyer email and phone recorded on the order. A checkout session payment uses the session's saved contact for omitted fields. Email and phone cannot be null. Buyer contact to supply with payment or save during checkout. Send at least one field. Values are stored exactly as sent, so an email with surrounding spaces is rejected. Checkout session updates keep omitted fields and accept null to clear a field. Payment requests do not accept null. minProperties: `1`.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `email` | Optional | (string or null) and string | Email for the buyer, such as buyer@example.com. On checkout session updates, null clears the saved email. The local part before @ must be at most 64 octets (UTF-8 bytes). Format: `email`. minLength: `1`. maxLength: `255`. Example: `"buyer@example.com"`. minLength: `1`. Email for the buyer, such as buyer@example.com. On checkout session updates, null clears the saved email. The local part before @ must be at most 64 octets (UTF-8 bytes). Format: `email`. minLength: `1`. maxLength: `255`. Example: `"buyer@example.com"`. minLength: `1`. |
| `phone` | Optional | (string or null) and string | Phone for the buyer, in E.164 format, such as +14155551234. On checkout session updates, null clears the saved phone. minLength: `1`. pattern: `^\+[1-9][0-9]{1,14}$`. minLength: `1`. Phone for the buyer, in E.164 format, such as +14155551234. On checkout session updates, null clears the saved phone. minLength: `1`. pattern: `^\+[1-9][0-9]{1,14}$`. minLength: `1`. |

### PayOrderRequest variant 1.expected_checkout_buyer_inputs

The answers and choices the buyer reviewed. Send with the checkout session's own credential. If they differ from the saved checkout details, payment does not start and Flint returns VERSION_CONFLICT.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `company_name` | Optional | string | The company name the buyer saw. Omit when it was blank or the field was not shown. minLength: `1`. |
| `custom_field_values` | Optional | Map of string | Answers by question key. Omit blank answers. Send true or false as a string for each checkbox, including unchecked ones. Map values: minLength: `1`. |
| `marketing_opt_in` | Optional | object | The wording shown and the choice the buyer made. Omit if the checkbox was not shown. `marketing_opt_in`: [field definitions](../models/PayOrderRequest.md#payorderrequest-variant-1expected_checkout_buyer_inputsmarketing_opt_in). |

### PayOrderRequest variant 1.expected_checkout_buyer_inputs.marketing_opt_in

The wording shown and the choice the buyer made. Omit if the checkbox was not shown.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `accepted` | Required | boolean | Whether the buyer selected the marketing opt-in checkbox. |
| `consent_text` | Required | string | The exact consent wording shown to the buyer. minLength: `1`. |

### PayOrderRequest variant 1.expected_delivery

The delivery address the buyer reviewed. Send an empty object for pickup. Requires expected_version. Payment does not start if the order is priced for a different address.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address` | Optional | [DeliveryAddressRequest](../models/DeliveryAddressRequest.md#deliveryaddressrequest) | Destination address the buyer reviewed. Omit for pickup. A partial address for delivery quotes, previews, and buyer locations. Country is required when any member is present. |

### PayOrderRequest variant 1.expected_outstanding_money

The amount the buyer approved for this payment. For a new invoice checkout payment, use payment_collection.stripe.elements.amount_money from the order read plus gift_card_estimate.gift_card_money if the buyer approved that allocation. When approved gift cards cover the whole collection, use gift_card_estimate.gift_card_money alone. Required with checkout credentials, and with an API key or partner token when the order has an open checkout session. Optional otherwise. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### PayOrderRequest variant 2.expected_checkout_buyer_inputs

Field definitions: [PayOrderRequest variant 1.expected_checkout_buyer_inputs](../models/PayOrderRequest.md#payorderrequest-variant-1expected_checkout_buyer_inputs).

### PayOrderRequest variant 2.expected_delivery

Field definitions: [PayOrderRequest variant 1.expected_delivery](../models/PayOrderRequest.md#payorderrequest-variant-1expected_delivery).

### PayOrderRequest variant 2.expected_outstanding_money

Field definitions: [PayOrderRequest variant 1.expected_outstanding_money](../models/PayOrderRequest.md#payorderrequest-variant-1expected_outstanding_money).

### PayOrderRequest variant 3.expected_checkout_buyer_inputs

Field definitions: [PayOrderRequest variant 1.expected_checkout_buyer_inputs](../models/PayOrderRequest.md#payorderrequest-variant-1expected_checkout_buyer_inputs).

### PayOrderRequest variant 3.expected_delivery

Field definitions: [PayOrderRequest variant 1.expected_delivery](../models/PayOrderRequest.md#payorderrequest-variant-1expected_delivery).

### PayOrderRequest variant 3.expected_outstanding_money

Field definitions: [PayOrderRequest variant 1.expected_outstanding_money](../models/PayOrderRequest.md#payorderrequest-variant-1expected_outstanding_money).

### PayOrderRequest variant 4.expected_outstanding_money

Optional. When sent, Flint compares it with the amount fixed on the attempt, not the order's current balance. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

