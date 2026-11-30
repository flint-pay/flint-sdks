[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutBuyerFieldsPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `address_autocomplete_enabled` | Optional | boolean or null | Whether checkout offers address suggestions while the buyer enters an address. `address_autocomplete_enabled`: [declared alternatives](../models/CheckoutBuyerFieldsPreviousAttributesInput.md#checkoutbuyerfieldspreviousattributesinputaddress_autocomplete_enabled). |
| `company_name_collection` | Optional | string or null | Whether checkout asks for the buyer’s company name. Values: `"off"`, `"optional"`, `"required"`. `company_name_collection`: [declared alternatives](../models/CheckoutBuyerFieldsPreviousAttributesInput.md#checkoutbuyerfieldspreviousattributesinputcompany_name_collection). |
| `marketing_opt_in` | Optional | [CheckoutMarketingOptInPreviousAttributesInput](../models/CheckoutMarketingOptInPreviousAttributesInput.md#checkoutmarketingoptinpreviousattributesinput) or null | Whether checkout shows the buyer an optional marketing opt-in. |
| `require_billing_address` | Optional | boolean or null | Whether checkout requires the buyer's billing address. `require_billing_address`: [declared alternatives](../models/CheckoutBuyerFieldsPreviousAttributesInput.md#checkoutbuyerfieldspreviousattributesinputrequire_billing_address). |
| `require_email` | Optional | boolean or null | Whether checkout requires the buyer's email address. Subscription plan sessions always require email, so only true is allowed with type: subscription_plan. `require_email`: [declared alternatives](../models/CheckoutBuyerFieldsPreviousAttributesInput.md#checkoutbuyerfieldspreviousattributesinputrequire_email). |
| `require_phone` | Optional | boolean or null | Whether checkout requires the buyer's phone number. `require_phone`: [declared alternatives](../models/CheckoutBuyerFieldsPreviousAttributesInput.md#checkoutbuyerfieldspreviousattributesinputrequire_phone). |

### CheckoutBuyerFieldsPreviousAttributesInput.address_autocomplete_enabled

### CheckoutBuyerFieldsPreviousAttributesInput.address_autocomplete_enabled variant 1

anyOf variant 1: Whether checkout offers address suggestions while the buyer enters an address..

- Value shape: boolean. Whether checkout offers address suggestions while the buyer enters an address. 

### CheckoutBuyerFieldsPreviousAttributesInput.address_autocomplete_enabled variant 2

anyOf variant 2.

- Value shape: null. Whether checkout offers address suggestions while the buyer enters an address. 

### CheckoutBuyerFieldsPreviousAttributesInput.company_name_collection

### CheckoutBuyerFieldsPreviousAttributesInput.company_name_collection variant 1

anyOf variant 1: Whether checkout asks for the buyer’s company name..

- Value shape: string. Whether checkout asks for the buyer’s company name. Whether checkout asks for the buyer’s company name. Default: `"off"`. Values: `"off"`, `"optional"`, `"required"`.

### CheckoutBuyerFieldsPreviousAttributesInput.company_name_collection variant 2

anyOf variant 2.

- Value shape: null. Whether checkout asks for the buyer’s company name. 

### CheckoutBuyerFieldsPreviousAttributesInput.require_billing_address

### CheckoutBuyerFieldsPreviousAttributesInput.require_billing_address variant 1

anyOf variant 1: Whether checkout requires the buyer's billing address..

- Value shape: boolean. Whether checkout requires the buyer's billing address. 

### CheckoutBuyerFieldsPreviousAttributesInput.require_billing_address variant 2

anyOf variant 2.

- Value shape: null. Whether checkout requires the buyer's billing address. 

### CheckoutBuyerFieldsPreviousAttributesInput.require_email

### CheckoutBuyerFieldsPreviousAttributesInput.require_email variant 1

anyOf variant 1: Whether checkout requires the buyer's email address. Subscription plan sessions always require email, so only true is allowed with type: subscription_plan..

- Value shape: boolean. Whether checkout requires the buyer's email address. Subscription plan sessions always require email, so only true is allowed with type: subscription_plan. 

### CheckoutBuyerFieldsPreviousAttributesInput.require_email variant 2

anyOf variant 2.

- Value shape: null. Whether checkout requires the buyer's email address. Subscription plan sessions always require email, so only true is allowed with type: subscription_plan. 

### CheckoutBuyerFieldsPreviousAttributesInput.require_phone

### CheckoutBuyerFieldsPreviousAttributesInput.require_phone variant 1

anyOf variant 1: Whether checkout requires the buyer's phone number..

- Value shape: boolean. Whether checkout requires the buyer's phone number. 

### CheckoutBuyerFieldsPreviousAttributesInput.require_phone variant 2

anyOf variant 2.

- Value shape: null. Whether checkout requires the buyer's phone number. 

