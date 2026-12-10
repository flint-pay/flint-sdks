[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutSubscriptionTermsPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_interval` | Optional | string or null | Unit of the billing period this checkout currently charges on. It starts as the interval chosen when the checkout session was created, or the plan's default when none was chosen, and changes when the buyer picks another option. Read with `billing_interval_count`. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`. `billing_interval`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1billing_interval). |
| `billing_interval_count` | Optional | integer or null | Number of billing intervals between recurring charges. `billing_interval_count`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1billing_interval_count). |
| `billing_interval_options` | Optional | Array of [SubscriptionIntervalOptionPreviousAttributes](../models/SubscriptionIntervalOptionPreviousAttributes.md#subscriptionintervaloptionpreviousattributes) or null | Billing intervals the buyer can choose from, frozen from the plan when the session was created. `billing_interval_options`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1billing_interval_options). |
| `contract_term_months` | Optional | integer or null | The term agreed with the buyer, in months, when configured. Flint records it on the subscription and does not stop the buyer from canceling earlier. `contract_term_months`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1contract_term_months). |
| `deliveries_per_period` | Optional | integer or null | Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of lines that ship are per delivery. `deliveries_per_period`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1deliveries_per_period). |
| `delivery_interval` | Optional | string or null | Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is made per billing period. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`, `null`. `delivery_interval`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1delivery_interval). |
| `delivery_interval_count` | Optional | integer or null | Number of delivery intervals between deliveries. Null when no separate delivery cadence is set. `delivery_interval_count`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1delivery_interval_count). |
| `delivery_required` | Optional | boolean or null | Whether any line in the subscription plan's frozen checkout terms requires delivery. Available before delivery selection. One-time order lines do not affect this value. `delivery_required`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1delivery_required). |
| `early_termination_fee_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The fee agreed for canceling before the recorded term ends, when configured. Flint records it on the subscription but never charges it. |
| `end_after` | Optional | [SubscriptionEndAfterCyclesPreviousAttributes](../models/SubscriptionEndAfterCyclesPreviousAttributes.md#subscriptionendaftercyclespreviousattributes) or null | The automatic end condition frozen with the order. Omitted for subscriptions with no automatic end. |
| `gift_recipient` | Optional | [SubscriptionGiftRecipientPreviousAttributes](../models/SubscriptionGiftRecipientPreviousAttributes.md#subscriptiongiftrecipientpreviousattributes) or null | Who receives the gift. The subscription this checkout starts gets it, and the buyer stays the purchaser. Null when the buyer hasn't named one. `gift_recipient`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient). |
| `gifts_enabled` | Optional | boolean or null | Whether the buyer can name a gift recipient, frozen from the plan's gifts_enabled when the session was created. `gifts_enabled`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gifts_enabled). |
| `line_items` | Optional | Array of [CheckoutSubscriptionTermsPreviousAttributesLineItemsItem](../models/CheckoutSubscriptionTermsPreviousAttributesLineItemsItem.md#checkoutsubscriptiontermspreviousattributeslineitemsitem) or null | Identified frozen plan lines with buyer quantity permissions and bounds. `line_items`: [declared alternatives](../models/CheckoutSubscriptionTermsPreviousAttributes.md#checkoutsubscriptiontermspreviousattributesline_items). |
| `plan_name` | Optional | string or null | Plan name shown to the buyer. `plan_name`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1plan_name). |
| `recurring_price_phases` | Optional | Array of [CheckoutSubscriptionPricePhasePreviousAttributes](../models/CheckoutSubscriptionPricePhasePreviousAttributes.md#checkoutsubscriptionpricephasepreviousattributes) or null | Ordered recurring merchandise prices from the first paid billing period, after any trial, with frozen signup promotions applied. Each finite phase is followed by the next phase; the final phase has a null billing_period_count. The subscription’s end_after condition can end any phase. Tax and shipping are additional. Always contains at least one phase. `recurring_price_phases`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1recurring_price_phases). |
| `recurring_shipping` | Optional | [CheckoutSubscriptionRecurringShippingPreviousAttributes](../models/CheckoutSubscriptionRecurringShippingPreviousAttributes.md#checkoutsubscriptionrecurringshippingpreviousattributes) or null | Shipping that renews with each charge, for the delivery method the buyer chose. Omitted when no delivery method applies to the plan's lines. |
| `recurring_total_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Charge for one billing period before tax and shipping, including prepaid deliveries and modifiers. |
| `setup_fee_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | One-time fee charged with the first payment, when the plan has one. |
| `subscription_plan_id` | Optional | string or null | Flint subscription plan ID the terms come from. `subscription_plan_id`: [declared alternatives](../models/CheckoutSubscriptionTermsPreviousAttributes.md#checkoutsubscriptiontermspreviousattributessubscription_plan_id). |
| `trial_period_days` | Optional | integer or null | Days before the first recurring charge, when the plan has a trial. `trial_period_days`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1trial_period_days). |

### CheckoutSubscriptionTermsPreviousAttributes.billing_interval

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.billing_interval](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1billing_interval).

### CheckoutSubscriptionTermsPreviousAttributes.billing_interval_count

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.billing_interval_count](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1billing_interval_count).

### CheckoutSubscriptionTermsPreviousAttributes.billing_interval_options

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.billing_interval_options](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1billing_interval_options).

### CheckoutSubscriptionTermsPreviousAttributes.contract_term_months

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.contract_term_months](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1contract_term_months).

### CheckoutSubscriptionTermsPreviousAttributes.deliveries_per_period

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.deliveries_per_period](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1deliveries_per_period).

### CheckoutSubscriptionTermsPreviousAttributes.delivery_interval

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.delivery_interval](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1delivery_interval).

### CheckoutSubscriptionTermsPreviousAttributes.delivery_interval_count

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.delivery_interval_count](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1delivery_interval_count).

### CheckoutSubscriptionTermsPreviousAttributes.delivery_required

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.delivery_required](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1delivery_required).

### CheckoutSubscriptionTermsPreviousAttributes.gift_recipient

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gift_recipient](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gift_recipient).

### CheckoutSubscriptionTermsPreviousAttributes.gifts_enabled

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.gifts_enabled](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1gifts_enabled).

### CheckoutSubscriptionTermsPreviousAttributes.line_items

### CheckoutSubscriptionTermsPreviousAttributes.line_items variant 1

anyOf variant 1: Identified frozen plan lines with buyer quantity permissions and bounds..

- Value shape: Array of [CheckoutSubscriptionTermsPreviousAttributesLineItemsItem](../models/CheckoutSubscriptionTermsPreviousAttributesLineItemsItem.md#checkoutsubscriptiontermspreviousattributeslineitemsitem). Identified frozen plan lines with buyer quantity permissions and bounds. 

### CheckoutSubscriptionTermsPreviousAttributes.line_items variant 2

anyOf variant 2.

- Value shape: null. Identified frozen plan lines with buyer quantity permissions and bounds. 

### CheckoutSubscriptionTermsPreviousAttributes.plan_name

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.plan_name](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1plan_name).

### CheckoutSubscriptionTermsPreviousAttributes.recurring_price_phases

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.recurring_price_phases](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1recurring_price_phases).

### CheckoutSubscriptionTermsPreviousAttributes.subscription_plan_id

### CheckoutSubscriptionTermsPreviousAttributes.subscription_plan_id variant 1

anyOf variant 1: Flint subscription plan ID the terms come from..

- Value shape: string. Flint subscription plan ID the terms come from. 

### CheckoutSubscriptionTermsPreviousAttributes.subscription_plan_id variant 2

anyOf variant 2.

- Value shape: null. Flint subscription plan ID the terms come from. 

### CheckoutSubscriptionTermsPreviousAttributes.trial_period_days

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.subscription_terms variant 1.trial_period_days](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributessubscription_terms-variant-1trial_period_days).

