[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutBuyerFieldsPatchRequestInput

What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address_autocomplete_enabled` | Optional | boolean | Whether checkout offers address suggestions while the buyer enters an address. |
| `company_name_collection` | Optional | string | Whether checkout asks for the buyer’s company name. Default: `"off"`. Values: `"off"`, `"optional"`, `"required"`. |
| `marketing_opt_in` | Optional | [CheckoutMarketingOptInPatchRequestInput](../models/CheckoutMarketingOptInPatchRequestInput.md#checkoutmarketingoptinpatchrequestinput) | Changes to the checkout marketing opt-in checkbox. Send enabled, consent_text, or both. Patch object: fields you send are applied, fields you omit are unchanged. Send enabled, consent_text, or both. minProperties: `1`. |
| `require_billing_address` | Optional | boolean | Whether checkout requires the buyer's billing address. |
| `require_email` | Optional | boolean | Whether checkout requires the buyer's email address. Subscription plan sessions always require email, so only true is allowed with type: subscription_plan. |
| `require_phone` | Optional | boolean | Whether checkout requires the buyer's phone number. |

