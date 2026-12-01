[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutBuyerFields







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address_autocomplete_enabled` | Optional | boolean | Whether checkout offers address suggestions while the buyer enters an address. |
| `company_name_collection` | Optional | string | Whether checkout asks for the buyer’s company name. Default: `"off"`. Values: `"off"`, `"optional"`, `"required"`. |
| `marketing_opt_in` | Optional | [CheckoutMarketingOptIn](../models/CheckoutMarketingOptIn.md#checkoutmarketingoptin) | Whether checkout shows the buyer an optional marketing opt-in. Optional marketing checkbox shown below the buyer’s email. The buyer chooses whether to check it. |
| `require_billing_address` | Optional | boolean | Whether checkout requires the buyer's billing address. |
| `require_email` | Optional | boolean | Whether checkout requires the buyer's email address. Subscription plan sessions always require email, so only true is allowed with type: subscription_plan. |
| `require_phone` | Optional | boolean | Whether checkout requires the buyer's phone number. |

### CheckoutBuyerFields variant 1

anyOf variant 1: Declared schema CheckoutBuyerFields. What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here..

No additional constraints.

### CheckoutBuyerFields variant 2

anyOf variant 2: Declared schema CheckoutBuyerFieldsRequest. What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here..

No additional constraints.

