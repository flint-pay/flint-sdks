[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutSubscriptionPricePhasePreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_period_count` | Optional | integer or null | Number of paid billing periods at this price. Null when the price continues until cancellation. `billing_period_count`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1recurring_price_phases-variant-1-fields-1billing_period_count). |
| `recurring_total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Recurring merchandise charge per billing period after discounts, before tax and shipping. |
| `starts_at` | Optional | string or null | Fixed start of this phase, when known. Null when the buyer has not paid and the billing start depends on when they pay. `starts_at`: [declared alternatives](../models/CheckoutSubscriptionPricePhasePreviousAttributes.md#checkoutsubscriptionpricephasepreviousattributesstarts_at). |

### CheckoutSubscriptionPricePhasePreviousAttributes.billing_period_count

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.recurring_price_phases variant 1.[] fields 1.billing_period_count](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1recurring_price_phases-variant-1-fields-1billing_period_count).

### CheckoutSubscriptionPricePhasePreviousAttributes.starts_at

### CheckoutSubscriptionPricePhasePreviousAttributes.starts_at variant 1

anyOf variant 1: Fixed start of this phase, when known. Null when the buyer has not paid and the billing start depends on when they pay..

- Value shape: string. Fixed start of this phase, when known. Null when the buyer has not paid and the billing start depends on when they pay. Fixed start of this phase, when known. Null when the buyer has not paid and the billing start depends on when they pay. Format: `date-time`. 

### CheckoutSubscriptionPricePhasePreviousAttributes.starts_at variant 2

anyOf variant 2.

- Value shape: null. Fixed start of this phase, when known. Null when the buyer has not paid and the billing start depends on when they pay. 

