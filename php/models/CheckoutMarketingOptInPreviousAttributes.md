[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutMarketingOptInPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `consent_text` | Optional | string or null | The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts. `consent_text`: [declared alternatives](../models/CheckoutMarketingOptInPreviousAttributes.md#checkoutmarketingoptinpreviousattributesconsent_text). |
| `enabled` | Optional | boolean or null | Show the checkbox, initially unchecked. `enabled`: [declared alternatives](../models/CheckoutMarketingOptInPreviousAttributes.md#checkoutmarketingoptinpreviousattributesenabled). |

### CheckoutMarketingOptInPreviousAttributes.consent_text

### CheckoutMarketingOptInPreviousAttributes.consent_text variant 1

anyOf variant 1: The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts..

- Value shape: string. The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts. The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts. minLength: `1`. maxLength: `500`. 

### CheckoutMarketingOptInPreviousAttributes.consent_text variant 2

anyOf variant 2.

- Value shape: null. The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts. 

### CheckoutMarketingOptInPreviousAttributes.enabled

### CheckoutMarketingOptInPreviousAttributes.enabled variant 1

anyOf variant 1: Show the checkbox, initially unchecked..

- Value shape: boolean. Show the checkbox, initially unchecked. Show the checkbox, initially unchecked. Default: `false`. 

### CheckoutMarketingOptInPreviousAttributes.enabled variant 2

anyOf variant 2.

- Value shape: null. Show the checkbox, initially unchecked. 

