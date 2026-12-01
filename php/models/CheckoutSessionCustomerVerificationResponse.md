[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutSessionCustomerVerificationResponse

A response containing `CheckoutSessionCustomerVerification` data.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [CheckoutSessionCustomerVerification](../models/CheckoutSessionCustomerVerification.md#checkoutsessioncustomerverification) | Resource, collection, or operation result returned by this request. A request for a checkout verification code. A request with channel email reads the same whether or not Flint sent a code. Readable with the session's checkout credential until expires_at. `data`: [field definitions](../models/CheckoutSessionCustomerVerificationResponse.md#checkoutsessioncustomerverificationresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### CheckoutSessionCustomerVerificationResponse.data

Resource, collection, or operation result returned by this request. A request for a checkout verification code. A request with channel email reads the same whether or not Flint sent a code. Readable with the session's checkout credential until expires_at.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `can_use_email_code` | Optional | boolean | Whether an emailed code would open saved details for this buyer in this checkout: cards saved by email at this merchant, or a Flint wallet where the checkout offers one. Offer the emailed code only when true. Set only for channel sms with purpose use_saved_payment_methods. |
| `channel` | Required | string | How the code reached the buyer: email or sms. Values: `"email"`, `"sms"`. |
| `checkout_session_customer_verification_id` | Required | string | ID to confirm the code with. Example: `"cscv_01KEZF7C00XW14W2FCVD5PH3Z9"`. |
| `checkout_session_id` | Required | string | The checkout session the code belongs to. Example: `"cs_01KEZF7C004JRWFW43H037MQRN"`. |
| `code_route` | Optional | string | Whose saved number the text used. Present only for channel sms. flint_wallet means the request used the buyer's enrolled Flint wallet number, including when the store has the same number; store means it used a number saved at this business. Describes the request, not a guarantee of access after confirmation. Clients must tolerate unrecognized values. Values: `"store"`, `"flint_wallet"`. |
| `created_at` | Required | string | When the code was requested. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `email` | Optional | string | The address the code is for, lowercased: the email the buyer typed, or for pay_to_new_address and emailed confirm_saved_payment_method codes, the customer's email masked to its first character and domain, such as a•••@example.com. Omitted for a texted confirm_saved_payment_method code. Only the create response carries the email as typed. Reads mask every email this way. |
| `expires_at` | Required | string | When the code stops working: 15 minutes after the request for an emailed code, and 10 minutes after the text provider first sent a texted code, which a new request within them texts again. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `phone_last_digits` | Optional | string | Last two digits of the number a texted code went to, so the buyer knows which phone to check. Set only for channel sms. |
| `purpose` | Required | string | Why the buyer asked for the code, as sent in the request. Values: [6 declared values](#checkoutsessioncustomerverificationresponsedata-purpose-values). |
| `supported_actions` | Required | Array of string | Lifecycle actions available on this code request. Contains confirm before expires_at; empty once the code expires. A wrong code is refused without revealing whether a code was sent. Items values: `"confirm"`. |

#### CheckoutSessionCustomerVerificationResponse.data purpose values

- `"gift_card_purchase"`
- `"identify_customer"`
- `"save_payment_method"`
- `"use_saved_payment_methods"`
- `"confirm_saved_payment_method"`
- `"pay_to_new_address"`

### CheckoutSessionCustomerVerificationResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).

