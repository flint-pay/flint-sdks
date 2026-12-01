[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerSavePaymentMethodResponseInput

A response containing `BuyerPaymentMethodWithSetup` data.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [BuyerPaymentMethodWithSetupInput](../models/BuyerPaymentMethodWithSetupInput.md#buyerpaymentmethodwithsetupinput) | Resource, collection, or operation result returned by this request. The payment method setup result, with `client_setup` for Stripe.js collection or issuer authentication. A declined setup has status `failed` and returns `last_payment_error`. A customer's saved payment details. A customer's saved payment details. |
| `meta` | Optional | [ResponseMetaInput](../models/ResponseMetaInput.md#responsemetainput) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"req_01KWM6WAHG3N9Q8T2V5XRZ7C4D"`. |

