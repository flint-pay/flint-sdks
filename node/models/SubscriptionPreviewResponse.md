[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SubscriptionPreviewResponse

The response for: Preview subscription.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [SubscriptionCreatePreview](../models/SubscriptionCreatePreview.md#subscriptioncreatepreview) or [SubscriptionPreview](../models/SubscriptionPreview.md#subscriptionpreview) or [SubscriptionDeliveryMethodImpact](../models/SubscriptionDeliveryMethodImpact.md#subscriptiondeliverymethodimpact) or [SubscriptionRenewalPreview](../models/SubscriptionRenewalPreview.md#subscriptionrenewalpreview) or [SubscriptionPlanChangePreview](../models/SubscriptionPlanChangePreview.md#subscriptionplanchangepreview) or [SubscriptionQuantityChangePreview](../models/SubscriptionQuantityChangePreview.md#subscriptionquantitychangepreview) or [SubscriptionPromotionApplyPreview](../models/SubscriptionPromotionApplyPreview.md#subscriptionpromotionapplypreview) | Resource, collection, or operation result returned by this request. `data`: [declared alternatives](../models/SubscriptionPreviewResponse.md#subscriptionpreviewresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"req_01KWM6WAHG3N9Q8T2V5XRZ7C4D"`. |

### SubscriptionPreviewResponse.data

Resource, collection, or operation result returned by this request.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `errors` | Conditional | Array of [SubscriptionPreviewError](../models/SubscriptionPreviewError.md#subscriptionpreviewerror) | Validation failures for the proposed subscription; [] when the inputs are valid and priceable. |
| `first_charge` | Conditional | [SubscriptionChargeEstimate](../models/SubscriptionChargeEstimate.md#subscriptionchargeestimate) or null | The first Flint collection, priced as billing collects it: trial end without a setup fee, now for a setup fee (or the scheduled start), or imported-period end. With `prorate_first_period` and no setup fee, it's the prorated first period. `null` when validation prevents pricing. `first_charge`: [declared alternatives](../models/SubscriptionCreatePreview.md#subscriptioncreatepreviewfirst_charge). |
| `first_period_charge` | Conditional | [SubscriptionChargeEstimate](../models/SubscriptionChargeEstimate.md#subscriptionchargeestimate) or null | The prorated first period, when billing collects it as its own order after a setup fee in `first_charge`. `null` when no proration was requested, when the prorated period is already included in `first_charge`, when the first paid start is on the anchor day so there is no prorated period, or when validation prevents pricing. `first_period_charge`: [declared alternatives](../models/SubscriptionCreatePreview.md#subscriptioncreatepreviewfirst_period_charge). |
| `is_valid` | Conditional | boolean | Whether the inputs are valid and priceable. This does not mean the subscription is ready to pay. |
| `mode` | Required | string |  |
| `recurring` | Conditional | [SubscriptionChargeEstimate](../models/SubscriptionChargeEstimate.md#subscriptionchargeestimate) or null | The first normal full-period collection, without setup fees. With `prorate_first_period`, it's cycle 2, billed at the end of the prorated period. `null` when validation prevents pricing. `recurring`: [declared alternatives](../models/SubscriptionCreatePreview.md#subscriptioncreatepreviewrecurring). |
| `address_verification` | Conditional | [SubscriptionAddressVerification](../models/SubscriptionAddressVerification.md#subscriptionaddressverification) | How far verification of the destination address got. Omitted when no verification state applies. The verification state of a subscription's delivery address: `verified`, `unverified`, `needs_review`, or `unverifiable`. |
| `currency` | Conditional | string | ISO 4217 currency code. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Example: `"USD"`. |
| `delivery_methods` | Conditional | Array of [SubscriptionDeliveryOption](../models/SubscriptionDeliveryOption.md#subscriptiondeliveryoption) | Delivery methods available for the proposed destination. |
| `destination_address` | Conditional | [Address](../models/Address.md#address) | The destination address the delivery methods were evaluated for: the address you sent, or the saved customer address you chose. A postal address. Every address has country. Addresses Flint checked as complete (customer and saved addresses, merchant, location, invoice, order delivery destination, tax identity, fulfillment recipient and pickup addresses) always have line1 and city, and US ones always have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax locations hold only what was provided, such as postal_code and country. |
| `shipping_countries` | Conditional | Array of string | Sorted ISO 3166-1 alpha-2 countries potentially served by this subscription's shipping methods, based on their delivery configuration and shipping zones. Restrict a country selector with this list only when shipping_countries_complete is true. Empty when no shipping coverage is available. Other address, cart, customer and rate checks still apply. |
| `shipping_countries_complete` | Conditional | boolean | Whether shipping_countries is safe to use as a country restriction. False when a radius without an explicit country boundary may serve addresses across a border; clients must not restrict the country selector in that case. Other address, cart, customer and rate checks still apply when true. |
| `subscription_id` | Conditional | string | Example: `"sub_01KEZF7C00BVRE8YDBXQB74BBM"`. |
| `delivery_method_id` | Conditional | string | ID of the delivery method whose edit was previewed. Example: `"dmet_01KEZF7C00YSG3X2D1TZJ36TM0"`. |
| `no_longer_eligible_counts` | Conditional | [SubscriptionCounts](../models/SubscriptionCounts.md#subscriptioncounts) | Of those, the subscriptions the edit would leave unable to use the method, by status. Delivery usage counts by stored status, with separate subsets for active subscriptions that are canceling or on billing hold. |
| `no_longer_eligible_reasons` | Conditional | Array of string | Distinct delivery eligibility reasons for the subscriptions in no_longer_eligible_counts. Includes method_type_not_allowed when stored items do not allow the method's type. Omitted when no reasons apply. Items values: `"eligibility_no_match"`, `"method_type_not_allowed"`. |
| `subscription_counts` | Conditional | [SubscriptionCounts](../models/SubscriptionCounts.md#subscriptioncounts) | Live subscriptions that use the method now, by status. Delivery usage counts by stored status, with separate subsets for active subscriptions that are canceling or on billing hold. |
| `billing_at_if_resumed_now` | Conditional | string | Estimated next billing time if the subscriber resumes now and still has paid time left. Omitted when that estimate does not apply. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `renewal` | Conditional | [SubscriptionChargeEstimate](../models/SubscriptionChargeEstimate.md#subscriptionchargeestimate) | Estimated pricing and billing time for a subscription renewal, including items, discounts, shipping, and tax. `renewal`: [field definitions](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-2renewal), [field definitions](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-3renewal), [field definitions](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-4renewal), [field definitions](../models/SubscriptionPreviewResponse.md#subscriptionpreviewresponsedata-variant-7renewal). |
| `billing_interval` | Conditional | string | Unit of the billing period the subscription would have after the change. Read with `billing_interval_count`. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`. |
| `billing_interval_count` | Conditional | integer | Number of `billing_interval` units between charges after the change. Format: `int32`. |
| `billing_starts` | Conditional | string |  |
| `credit_adjustment_money` | Conditional | [MoneyValue](../models/MoneyValue.md#moneyvalue) or null | `credit_adjustment_money`: [declared alternatives](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-3credit_adjustment_money), [declared alternatives](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-4credit_adjustment_money). |
| `deliveries_per_period` | Conditional | integer | Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of lines that ship are per delivery. Format: `int32`. minimum: `1`. maximum: `24`. |
| `delivery_interval` | Conditional | string or null | Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is made per billing period. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`, `null`. |
| `delivery_interval_count` | Conditional | integer or null | Number of delivery intervals between deliveries. Null when no separate delivery cadence is set. Format: `int32`. minimum: `1`. |
| `effective_at` | Conditional | string or null | Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `recurring_subtotal_money` | Conditional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Monetary amount represented as integer minor units plus an ISO 4217 currency code. `recurring_subtotal_money`: [field definitions](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-3recurring_subtotal_money), [field definitions](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-4recurring_subtotal_money). |
| `subscription_plan_id` | Conditional | string | ID of the plan the subscription would move to. Example: `"plan_01KEZF7C004CY5ZR33XST2AASV"`. |
| `interval` | Conditional | string | The subscription billing interval after the quantity change. Values: `"daily"`, `"weekly"`, `"monthly"`, `"yearly"`. |
| `interval_count` | Conditional | integer | The number of interval units in each billing period. Format: `int32`. |
| `promotion` | Conditional | [SubscriptionPromotion](../models/SubscriptionPromotion.md#subscriptionpromotion) | The promotion as it would attach to this subscription. A recurring promotion applied to a subscription, including its recurrence and remaining discounted cycles. |

### SubscriptionPreviewResponse.data variant 1: `mode` = `"create"`

oneOf with mode: "create": Validation and estimates for the first and recurring collections of a proposed subscription..

- Required: `errors`, `first_charge`, `first_period_charge`, `is_valid`, `recurring`.
- Undeclared: `address_verification`, `currency`, `delivery_methods`, `destination_address`, `shipping_countries`, `shipping_countries_complete`, `subscription_id`, `delivery_method_id`, `no_longer_eligible_counts`, `no_longer_eligible_reasons`, `subscription_counts`, `billing_at_if_resumed_now`, `renewal`, `billing_interval`, `billing_interval_count`, `billing_starts`, `credit_adjustment_money`, `deliveries_per_period`, `delivery_interval`, `delivery_interval_count`, `effective_at`, `recurring_subtotal_money`, `subscription_plan_id`, `interval`, `interval_count`, `promotion`.
- Constraints for `mode`: The kind of subscription preview. Values: `"create"`.

### SubscriptionPreviewResponse.data variant 2: `mode` = `"delivery_options"`

oneOf with mode: "delivery_options": Delivery methods available for a proposed subscription destination..

- Required: `delivery_methods`, `shipping_countries`, `shipping_countries_complete`.
- Optional: `address_verification`, `currency`, `destination_address`, `subscription_id`.
- Undeclared: `errors`, `first_charge`, `first_period_charge`, `is_valid`, `recurring`, `delivery_method_id`, `no_longer_eligible_counts`, `no_longer_eligible_reasons`, `subscription_counts`, `billing_at_if_resumed_now`, `renewal`, `billing_interval`, `billing_interval_count`, `billing_starts`, `credit_adjustment_money`, `deliveries_per_period`, `delivery_interval`, `delivery_interval_count`, `effective_at`, `recurring_subtotal_money`, `subscription_plan_id`, `interval`, `interval_count`, `promotion`.
- Constraints for `mode`: The kind of subscription preview. Values: `"delivery_options"`.
- Constraints for `subscription_id`: ID of the subscription the delivery methods were listed for.

### SubscriptionPreviewResponse.data variant 3: `mode` = `"delivery_method_update"`

oneOf with mode: "delivery_method_update": How a delivery method change affects subscriptions: current counts and how many would no longer be eligible..

- Required: `delivery_method_id`, `no_longer_eligible_counts`, `subscription_counts`.
- Optional: `no_longer_eligible_reasons`.
- Undeclared: `errors`, `first_charge`, `first_period_charge`, `is_valid`, `recurring`, `address_verification`, `currency`, `delivery_methods`, `destination_address`, `shipping_countries`, `shipping_countries_complete`, `subscription_id`, `billing_at_if_resumed_now`, `renewal`, `billing_interval`, `billing_interval_count`, `billing_starts`, `credit_adjustment_money`, `deliveries_per_period`, `delivery_interval`, `delivery_interval_count`, `effective_at`, `recurring_subtotal_money`, `subscription_plan_id`, `interval`, `interval_count`, `promotion`.
- Constraints for `mode`: Selects the delivery method update preview. Values: `"delivery_method_update"`.

### SubscriptionPreviewResponse.data variant 4: `mode` = `"next_renewal"`

oneOf with mode: "next_renewal": A preview of a subscription's next renewal and its estimated pricing..

- Required: `renewal`, `subscription_id`.
- Optional: `billing_at_if_resumed_now`.
- Undeclared: `errors`, `first_charge`, `first_period_charge`, `is_valid`, `recurring`, `address_verification`, `currency`, `delivery_methods`, `destination_address`, `shipping_countries`, `shipping_countries_complete`, `delivery_method_id`, `no_longer_eligible_counts`, `no_longer_eligible_reasons`, `subscription_counts`, `billing_interval`, `billing_interval_count`, `billing_starts`, `credit_adjustment_money`, `deliveries_per_period`, `delivery_interval`, `delivery_interval_count`, `effective_at`, `recurring_subtotal_money`, `subscription_plan_id`, `interval`, `interval_count`, `promotion`.
- Constraints for `mode`: The kind of subscription preview. Values: `"next_renewal"`.
- Constraints for `renewal`: Estimated charge for the subscription's next renewal.
- Constraints for `subscription_id`: ID of the subscription the next renewal was estimated for.

### SubscriptionPreviewResponse.data variant 5: `mode` = `"plan_change"`

oneOf with mode: "plan_change": Estimated pricing for a subscription plan change, including the recurring item subtotal and renewal amounts..

- Required: `billing_interval`, `billing_interval_count`, `billing_starts`, `credit_adjustment_money`, `deliveries_per_period`, `delivery_interval`, `delivery_interval_count`, `effective_at`, `recurring_subtotal_money`, `renewal`, `subscription_id`, `subscription_plan_id`.
- Undeclared: `errors`, `first_charge`, `first_period_charge`, `is_valid`, `recurring`, `address_verification`, `currency`, `delivery_methods`, `destination_address`, `shipping_countries`, `shipping_countries_complete`, `delivery_method_id`, `no_longer_eligible_counts`, `no_longer_eligible_reasons`, `subscription_counts`, `billing_at_if_resumed_now`, `interval`, `interval_count`, `promotion`.
- Constraints for `billing_starts`: When the change takes effect and bills, as the request set it. Each value says what happens to the current period and to the charge. Values: `"now"`, `"next_renewal"`, `"period_end"`, `"prorated_now"`.
- Constraints for `credit_adjustment_money`: Unused paid item time credited against the new charge when billing_starts is now or prorated_now. Null when billing_starts is next_renewal or period_end.
- Constraints for `effective_at`: When the plan is expected to take effect. Null when no billing time is scheduled.
- Constraints for `mode`: The preview kind. Every plan change preview has the same value. Values: `"plan_change"`.
- Constraints for `recurring_subtotal_money`: The recurring charge for one billing period's items on the new plan, including modifiers and quantities, before discounts, shipping, and tax.
- Constraints for `renewal`: Estimate of the charge the change produces: item subtotal, discounts (including any credit for unused time), shipping, tax, and total.
- Constraints for `subscription_id`: ID of the subscription the change was previewed for.

### SubscriptionPreviewResponse.data variant 6: `billing_starts` = `"prorated_now"`, `mode` = `"quantity_change"`

oneOf with mode: "quantity_change": Estimated pricing for a quantity change that keeps the billing period and anchor..

- Required: `billing_starts`, `credit_adjustment_money`, `deliveries_per_period`, `delivery_interval`, `delivery_interval_count`, `effective_at`, `interval`, `interval_count`, `recurring_subtotal_money`, `renewal`, `subscription_id`.
- Undeclared: `errors`, `first_charge`, `first_period_charge`, `is_valid`, `recurring`, `address_verification`, `currency`, `delivery_methods`, `destination_address`, `shipping_countries`, `shipping_countries_complete`, `delivery_method_id`, `no_longer_eligible_counts`, `no_longer_eligible_reasons`, `subscription_counts`, `billing_at_if_resumed_now`, `billing_interval`, `billing_interval_count`, `subscription_plan_id`, `promotion`.
- Constraints for `billing_starts`: When this quantity change is billed. Values: `"prorated_now"`.
- Constraints for `credit_adjustment_money`: Credit for unused paid subscription time applied to this estimate. Null when there is no paid period to credit.
- Constraints for `effective_at`: When the quantities are expected to take effect. Null when no billing time is available.
- Constraints for `mode`: The kind of subscription pricing estimate. Values: `"quantity_change"`.
- Constraints for `recurring_subtotal_money`: The full-period recurring item subtotal after the quantity change, before discounts, tax, or shipping.
- Constraints for `renewal`: Estimated charge for this quantity change, including proration, unused-time credit, discounts, and tax.
- Constraints for `subscription_id`: The subscription whose quantities were estimated.

### SubscriptionPreviewResponse.data variant 7: `mode` = `"promotion_apply"`

oneOf with mode: "promotion_apply": A proposed subscription promotion attachment and estimated renewal for its first eligible charged cycle..

- Required: `promotion`, `renewal`, `subscription_id`.
- Undeclared: `errors`, `first_charge`, `first_period_charge`, `is_valid`, `recurring`, `address_verification`, `currency`, `delivery_methods`, `destination_address`, `shipping_countries`, `shipping_countries_complete`, `delivery_method_id`, `no_longer_eligible_counts`, `no_longer_eligible_reasons`, `subscription_counts`, `billing_at_if_resumed_now`, `billing_interval`, `billing_interval_count`, `billing_starts`, `credit_adjustment_money`, `deliveries_per_period`, `delivery_interval`, `delivery_interval_count`, `effective_at`, `recurring_subtotal_money`, `subscription_plan_id`, `interval`, `interval_count`.
- Constraints for `mode`: The kind of subscription pricing estimate. Values: `"promotion_apply"`.
- Constraints for `renewal`: Estimated renewal for the promotion's first_cycle.
- Constraints for `subscription_id`: ID of the subscription being previewed. pattern: `^sub_[0-9A-HJKMNP-TV-Z]{26}$`.

### SubscriptionPreviewResponse.data variant 1.first_charge

Declared alternatives: [SubscriptionCreatePreview.first_charge](../models/SubscriptionCreatePreview.md#subscriptioncreatepreviewfirst_charge).

### SubscriptionPreviewResponse.data variant 1.first_period_charge

Declared alternatives: [SubscriptionCreatePreview.first_period_charge](../models/SubscriptionCreatePreview.md#subscriptioncreatepreviewfirst_period_charge).

### SubscriptionPreviewResponse.data variant 1.recurring

Declared alternatives: [SubscriptionCreatePreview.recurring](../models/SubscriptionCreatePreview.md#subscriptioncreatepreviewrecurring).

### SubscriptionPreviewResponse.data variant 4.renewal

Field definitions: [BuyerSubscriptionPreviewResponse.data variant 2.renewal](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-2renewal).

### SubscriptionPreviewResponse.data variant 5.credit_adjustment_money

Declared alternatives: [BuyerSubscriptionPreviewResponse.data variant 3.credit_adjustment_money](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-3credit_adjustment_money).

### SubscriptionPreviewResponse.data variant 5.recurring_subtotal_money

Field definitions: [BuyerSubscriptionPreviewResponse.data variant 3.recurring_subtotal_money](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-3recurring_subtotal_money).

### SubscriptionPreviewResponse.data variant 5.renewal

Field definitions: [BuyerSubscriptionPreviewResponse.data variant 3.renewal](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-3renewal).

### SubscriptionPreviewResponse.data variant 6.credit_adjustment_money

Declared alternatives: [BuyerSubscriptionPreviewResponse.data variant 4.credit_adjustment_money](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-4credit_adjustment_money).

### SubscriptionPreviewResponse.data variant 6.recurring_subtotal_money

Field definitions: [BuyerSubscriptionPreviewResponse.data variant 4.recurring_subtotal_money](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-4recurring_subtotal_money).

### SubscriptionPreviewResponse.data variant 6.renewal

Field definitions: [BuyerSubscriptionPreviewResponse.data variant 4.renewal](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-4renewal).

### SubscriptionPreviewResponse.data variant 7.renewal

Estimated renewal for the promotion's first_cycle. Estimated pricing and billing time for a subscription renewal, including items, discounts, shipping, and tax.

Field definitions: [shared fields](BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-2renewal).

### SubscriptionPreviewResponse.data variant 7.renewal.discount_money

Field definitions: [BuyerSubscriptionPreviewResponse.data variant 2.renewal.discount_money](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-2renewaldiscount_money).

### SubscriptionPreviewResponse.data variant 7.renewal.shipping_money

Declared alternatives: [BuyerSubscriptionPreviewResponse.data variant 2.renewal.shipping_money](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-2renewalshipping_money).

### SubscriptionPreviewResponse.data variant 7.renewal.subtotal_money

Field definitions: [BuyerSubscriptionPreviewResponse.data variant 2.renewal.subtotal_money](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-2renewalsubtotal_money).

### SubscriptionPreviewResponse.data variant 7.renewal.tax_money

Declared alternatives: [BuyerSubscriptionPreviewResponse.data variant 2.renewal.tax_money](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-2renewaltax_money).

### SubscriptionPreviewResponse.data variant 7.renewal.total_money

Field definitions: [BuyerSubscriptionPreviewResponse.data variant 2.renewal.total_money](../models/BuyerSubscriptionPreviewResponse.md#buyersubscriptionpreviewresponsedata-variant-2renewaltotal_money).

