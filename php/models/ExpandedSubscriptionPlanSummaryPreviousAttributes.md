[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ExpandedSubscriptionPlanSummaryPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `billing_interval` | Optional | string or null | Unit of the plan's default billing period. Read with `billing_interval_count`: monthly with a count of 3 bills every three months. A new subscription starts on the pair the buyer chose from `billing_interval_options`, or on this one when they chose none. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`. `billing_interval`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1billing_interval). |
| `billing_interval_count` | Optional | integer or null | Number of `billing_interval` units between charges on the plan's default pair. `billing_interval_count`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1billing_interval_count). |
| `billing_interval_options` | Optional | Array of [SubscriptionIntervalOptionPreviousAttributes](../models/SubscriptionIntervalOptionPreviousAttributes.md#subscriptionintervaloptionpreviousattributes) or null | Offered billing interval and count pairs, including the plan's default pair. Prices of lines that ship are per delivery. Each option charges for all deliveries in its period. Use separate plans or promotions for different prices per interval. `billing_interval_options`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1billing_interval_options). |
| `created_at` | Optional | string or null | RFC3339 timestamp. `created_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `currency` | Optional | string or null | ISO 4217 currency code. `currency`: [declared alternatives](../models/MerchantBillingBalanceUpdatedEvent.md#merchantbillingbalanceupdatedeventdata-fields-1previous_attributescurrency). |
| `description` | Optional | string or null | Description of the plan. Omitted when none is set. `description`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1description). |
| `line_items` | Optional | Array of (object and Alternative shapes (see declared variants)) or null | The lines a subscription on this plan bills each period, in the order you set them. Flint copied each catalog line's details from the catalog when it added the line. `line_items`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items). |
| `name` | Optional | string or null | Name of the plan. Buyers see it at checkout and on their subscription. `name`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1name). |
| `setup_fee_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | One-time fee charged with the first payment of a new subscription, except one that continues an imported paid period. Omitted when the plan has no setup fee. |
| `status` | Optional | string or null | Active plans accept new signups. Inactive plans refuse new signups with ACTION_NOT_ALLOWED while existing subscriptions keep renewing. Archived plans are read-only and their status is set only by DELETE /v1/subscription-plans/{subscription_plan_id}. Values: `"active"`, `"inactive"`, `"archived"`. `status`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1status). |
| `subscription_plan_id` | Optional | string or null | Unique identifier for this subscription plan, prefixed `plan_`. `subscription_plan_id`: [declared alternatives](../models/ExpandedSubscriptionPlanSummaryPreviousAttributes.md#expandedsubscriptionplansummarypreviousattributessubscription_plan_id). |
| `trial_period_days` | Optional | integer or null | Days of free trial before the first recurring charge. Omitted or 0 when the plan has no trial. `trial_period_days`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1trial_period_days). |
| `updated_at` | Optional | string or null | RFC3339 timestamp. `updated_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |

### ExpandedSubscriptionPlanSummaryPreviousAttributes.billing_interval

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.billing_interval](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1billing_interval).

### ExpandedSubscriptionPlanSummaryPreviousAttributes.billing_interval_count

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.billing_interval_count](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1billing_interval_count).

### ExpandedSubscriptionPlanSummaryPreviousAttributes.billing_interval_options

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.billing_interval_options](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1billing_interval_options).

### ExpandedSubscriptionPlanSummaryPreviousAttributes.created_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### ExpandedSubscriptionPlanSummaryPreviousAttributes.currency

Declared alternatives: [MerchantBillingBalanceUpdatedEvent.data fields 1.previous_attributes.currency](../models/MerchantBillingBalanceUpdatedEvent.md#merchantbillingbalanceupdatedeventdata-fields-1previous_attributescurrency).

### ExpandedSubscriptionPlanSummaryPreviousAttributes.description

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.description](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1description).

### ExpandedSubscriptionPlanSummaryPreviousAttributes.line_items

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.line_items](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1line_items).

### ExpandedSubscriptionPlanSummaryPreviousAttributes.name

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.name](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1name).

### ExpandedSubscriptionPlanSummaryPreviousAttributes.status

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.status](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1status).

### ExpandedSubscriptionPlanSummaryPreviousAttributes.subscription_plan_id

### ExpandedSubscriptionPlanSummaryPreviousAttributes.subscription_plan_id variant 1

anyOf variant 1: Unique identifier for this subscription plan, prefixed `plan_`..

- Value shape: string. Unique identifier for this subscription plan, prefixed `plan_`. 

### ExpandedSubscriptionPlanSummaryPreviousAttributes.subscription_plan_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this subscription plan, prefixed `plan_`. 

### ExpandedSubscriptionPlanSummaryPreviousAttributes.trial_period_days

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.subscription_plan variant 1.trial_period_days](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributessubscription_plan-variant-1trial_period_days).

### ExpandedSubscriptionPlanSummaryPreviousAttributes.updated_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

