<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type SubscriptionDeliveryDestinationInputCustomerAddress array{
 *   customer_address_id: string, // ID of the customer's saved address. Flint copies it, so later edits to the saved address don't change the subscription.
 *   type: 'customer_address', // Selects one of the customer's saved addresses as the destination.
 * }
 * @phpstan-type AddressInput array{
 *   city: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country: string, // A real ISO 3166-1 alpha-2 country code. Lowercase codes and surrounding whitespace are rejected.
 *   line1: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none.
 *   postal_code?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 *   state?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 * }
 * @phpstan-type SubscriptionDeliveryDestinationInputAddress array{
 *   address: AddressInput, // Delivery address. Flint saves a copy with the subscription.
 *   type: 'address', // Selects a new address as the destination.
 * }
 * @phpstan-type SubscriptionDeliveryDestinationInput SubscriptionDeliveryDestinationInputCustomerAddress|SubscriptionDeliveryDestinationInputAddress
 * @phpstan-type CreateSubscriptionPreviewRequestDeliveryOptions array{
 *   destination: SubscriptionDeliveryDestinationInput, // Address to evaluate each method against: one of the customer's saved addresses or a new address.
 *   mode: 'delivery_options', // Selects the delivery options preview.
 *   subscription_id: string, // ID of the subscription to list delivery methods for.
 * }
 * @phpstan-type SubscriptionBillingScheduleInputFlint array{
 *   owner: 'flint', // Who supplies billing dates: `flint` computes each next billing date; `external` waits for you to set `next_billing_at`.
 * }
 * @phpstan-type SubscriptionBillingScheduleInputExternal array{
 *   owner: 'external', // Who supplies billing dates: `flint` computes each next billing date; `external` waits for you to set `next_billing_at`.
 * }
 * @phpstan-type SubscriptionBillingScheduleInput SubscriptionBillingScheduleInputFlint|SubscriptionBillingScheduleInputExternal
 * @phpstan-type SubscriptionBillingStartInputImmediate array{
 *   type: 'immediate', // Starts billing now, with the plan trial when configured.
 * }
 * @phpstan-type SubscriptionBillingStartInputScheduled array{
 *   starts_at: string|\DateTimeInterface, // Future instant when the first billing period starts.
 *   type: 'scheduled', // Starts the first billing period at starts_at.
 * }
 * @phpstan-type SubscriptionBillingStartInputImported array{
 *   completed_cycles?: int, // Billing cycles already charged on the previous billing system, including the current imported period. Defaults to 1 and must be at least 1. The subscription starts with this completed_cycles count; its next renewal has subscription_cycle one higher.
 *   period_end_at?: string|\DateTimeInterface, // When the paid period ends on the previous system. Must be in the future. Send this when you know the next charge time. Otherwise, Flint adds one billing interval to period_started_at, using the store time zone for monthly and yearly intervals.
 *   period_started_at: string|\DateTimeInterface, // Start of the already-running billing period being imported.
 *   type: 'imported', // Continues a billing period already paid for on another system.
 * }
 * @phpstan-type SubscriptionBillingStartInput SubscriptionBillingStartInputImmediate|SubscriptionBillingStartInputScheduled|SubscriptionBillingStartInputImported
 * @phpstan-type DeliverySelectionRecipientRequest array{
 *   email?: string|null, // Recipient email address. Limited to 254 characters (Unicode code points), counted before surrounding whitespace is trimmed. When the selected delivery option requires it, payment needs it: send it with this selection or a later one. Send null to clear it. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   name?: string|null, // Recipient name. Limited to 200 characters (Unicode code points), counted before surrounding whitespace is trimmed. When the selected delivery option requires it, payment needs it: send it with this selection or a later one. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   phone?: string|null, // Recipient phone number. After surrounding whitespace is trimmed, use + followed by 7 through 15 ASCII digits, with a nonzero first digit. Limited to 16 characters (Unicode code points), counted before trimming. When the selected delivery option requires it, payment needs it: send it with this selection or a later one. Send null to clear it.
 * }
 * @phpstan-type SubscriptionDeliveryInput array{
 *   delivery_method_id: string, // ID of the delivery method to use. The subscription's plan must offer it.
 *   destination: SubscriptionDeliveryDestinationInput, // Where to deliver future shipments.
 *   recipient?: DeliverySelectionRecipientRequest, // Who receives the deliveries.
 *   type: 'shipment'|'local_delivery', // How the method delivers the items. Must match the method's type.
 * }
 * @phpstan-type SubscriptionEndAfterCyclesInput array{
 *   cycle_count: int, // Total charged billing cycles, including imported completed cycles.
 *   type: 'cycles', // How this automatic end is measured.
 * }
 * @phpstan-type SubscriptionEndAfterDateInput array{
 *   end_date: string, // Last local calendar date allowed by the automatic end condition, in YYYY-MM-DD format.
 *   timezone?: string, // IANA timezone used for the end date. Resolved and saved when the condition is set.
 *   type: 'date', // How this automatic end is measured.
 * }
 * @phpstan-type SubscriptionEndAfterInput SubscriptionEndAfterCyclesInput|SubscriptionEndAfterDateInput
 * @phpstan-type SubscriptionGiftRecipientInput array{
 *   email: string, // The recipient's email address. Flint sends the recipient's gift and final notices here, and shipment notices when delivery.recipient has no email. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   message?: string|null, // A note from the purchaser, shown in the recipient's gift notice. Up to 200 characters. Omit it or send null for none.
 *   name?: string|null, // The recipient's name, shown in their gift emails. Omit it or send null for none. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   sender_name?: string, // Name to show as the sender in gift emails, when provided.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type PromotionRefInputPromotionID array{
 *   promotion_code?: string, // Human-entered promotion code to apply.
 *   promotion_id: string, // Promotion to apply by ID, including a code-gated promotion applied without a code. Counts only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
 * }
 * @phpstan-type PromotionRefInputPromotionCode array{
 *   promotion_code: string, // Human-entered promotion code to apply.
 *   promotion_id?: string, // Promotion to apply by ID, including a code-gated promotion applied without a code. Counts only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
 * }
 * @phpstan-type PromotionRefInput PromotionRefInputPromotionID|PromotionRefInputPromotionCode
 * @phpstan-type SubscriptionPromotionInput array{
 *   consumed_cycles?: int, // Cycles already discounted on the previous system. Accepted only when billing_start.type is imported, even when 0; omit it otherwise. Defaults to 0. Must be less than period_count for repeating promotions and 0 for once and forever. Flint applies the remaining discounted cycles.
 *   first_cycle?: int, // First charged cycle eligible for this promotion. Defaults to 1; for billing_start.type imported, defaults to billing_start.completed_cycles + 1 and cannot be earlier.
 *   promotion: PromotionRefInput, // Promotion to attach, identified by exactly one of promotion_id or promotion_code. Its current terms are frozen when attached.
 * }
 * @phpstan-type SubscriptionServiceLocationInputCustomerAddress array{
 *   customer_address_id: string, // ID of a saved address of the subscription's customer. Flint copies the address.
 *   type: 'customer_address', // How the service location is given: a saved customer address or an inline address.
 * }
 * @phpstan-type SubscriptionServiceLocationInputAddress array{
 *   address: AddressInput, // The address where the service is performed. Flint copies it.
 *   type: 'address', // How the service location is given: a saved customer address or an inline address.
 * }
 * @phpstan-type SubscriptionServiceLocationInput SubscriptionServiceLocationInputCustomerAddress|SubscriptionServiceLocationInputAddress
 * @phpstan-type SubscriptionTaxCalculationInput array{
 *   components_source?: 'callback', // Where external tax comes from. Only `callback` is accepted: Flint asks the tax calculation callback selected in `tax.calculation_callback_id`. Required with mode `external`; not allowed with `automatic`.
 *   mode: 'automatic'|'external', // How the subscription's orders calculate tax.
 * }
 * @phpstan-type SubscriptionTaxInput array{
 *   calculation?: SubscriptionTaxCalculationInput|null, // How the subscription's orders calculate tax while `enabled` is `true`. Omit it, or send `null`, to use `tax.default_calculation` from your settings, where a `provided` default means automatic. Not allowed while `enabled` is `false`.
 *   enabled: bool, // Whether the subscription's orders calculate tax.
 * }
 * @phpstan-type SubscriptionPlanChangeLineItemInput array{
 *   quantity: int, // Quantity of this target line. Whole-number quantity; fractional quantities are not supported.
 *   subscription_plan_line_item_id: string, // A line in the target subscription plan.
 * }
 * @phpstan-type SubscriptionPlanTermsInput array{
 *   billing_interval?: 'daily'|'weekly'|'monthly'|'yearly', // Unit of the billing period to subscribe on. Send it with `billing_interval_count`, and only a pair the plan offers in `billing_interval_options`; omit both to use the plan's default pair.
 *   billing_interval_count?: int, // Number of `billing_interval` units between charges. Send it with `billing_interval`.
 *   line_items?: list<SubscriptionPlanChangeLineItemInput>, // Optional quantities for distinct lines in this plan. Omitted lines keep their plan defaults. Merchants may set any line to 1 through 9,999, regardless of its buyer quantity policy.
 *   subscription_plan_id: string, // ID of the plan to subscribe to. The plan must be active.
 *   type: 'subscription_plan', // Start the subscription from a subscription plan.
 * }
 * @phpstan-type SubscriptionOfferLineItemInput array{
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   subscription_offer_id: string, // ID of the active subscription offer that covers the variant.
 *   variant_id: string, // ID of the catalog variant to subscribe to. It must be one the offer covers, and no two lines can name the same variant.
 * }
 * @phpstan-type SubscriptionOfferTermsInput array{
 *   billing_interval: 'daily'|'weekly'|'monthly'|'yearly', // Unit of the billing period to subscribe on. It must be a pair that every line's offer lists in `billing_interval_options`.
 *   billing_interval_count: int, // Number of `billing_interval` units between charges. It must be a pair that every line's offer lists in `billing_interval_options`.
 *   line_items: list<SubscriptionOfferLineItemInput>, // The catalog variants to subscribe to, each with the offer that covers it. At least one, with no repeated variant.
 *   type: 'subscription_offer', // Start the subscription from subscription offers, one per catalog variant.
 * }
 * @phpstan-type SubscriptionTermsInput SubscriptionPlanTermsInput|SubscriptionOfferTermsInput
 * @phpstan-type SubscriptionCreatePreviewInput array{
 *   billing_anchor_day?: int, // UTC day of the month used for monthly and yearly billing. Applies only to Flint-owned schedules.
 *   billing_schedule?: SubscriptionBillingScheduleInput, // Who sets billing dates: `flint` computes each next billing date; `external` waits for you to set `next_billing_at`. Omit it to use your subscription settings' `default_billing_schedule_owner`.
 *   billing_start: SubscriptionBillingStartInput, // When billing begins. `immediate` starts now; `scheduled` starts at `starts_at` and charges nothing before then; `imported` continues a period the buyer already paid elsewhere, from `period_started_at`, without charging. Each type takes only its own fields.
 *   customer_id: string, // The customer to bill. The payment method must belong to this customer.
 *   delivery?: SubscriptionDeliveryInput, // The delivery details for the preview.
 *   end_after?: SubscriptionEndAfterInput|null, // Automatic end condition. Omit it to inherit the plan default; send null for no automatic end. Imported subscriptions accept the same condition.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   gift_recipient?: SubscriptionGiftRecipientInput|null, // Who receives the gift. customer_id stays the purchaser. Omit it or send null for a subscription that isn't a gift. Imported subscriptions accept it too.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   payment_method_id?: string, // Saved payment method for renewals. Omit it to use the customer's default. A free trial without an upfront charge or an imported paid period may start without either; other starts require a card. An explicit method must belong to the customer, be active, and allow charges without the buyer present.
 *   promotions?: list<SubscriptionPromotionInput>, // Promotions to attach with their current terms frozen. Duplicate promotions are invalid. An offer's own promotion attaches automatically; listing it again returns already_applied.
 *   prorate_first_period?: bool, // Prorate the first paid period to the next billing anchor. Requires `billing_anchor_day`, a monthly or yearly interval, `billing_schedule.owner: flint`, and no shipping. Imported billing starts are not allowed. Trials and scheduled starts prorate from their first paid start; setup fees remain full.
 *   service_location?: SubscriptionServiceLocationInput, // The service location for the preview.
 *   tax?: SubscriptionTaxInput, // The tax the subscription's renewal, setup fee and plan change orders use. Omit it to follow `tax.default_enabled` and `tax.default_calculation` from your settings.
 *   terms: SubscriptionTermsInput, // The plan or items the subscription would bill for.
 * }
 * @phpstan-type CreateSubscriptionPreviewRequestCreate array{
 *   mode: 'create', // Selects the create preview.
 *   subscription: SubscriptionCreatePreviewInput, // The subscription to validate and price, in the same shape as the body of Create subscription.
 * }
 * @phpstan-type DeliveryEligibilityExpressionInput array<string, mixed>
 * @phpstan-type DeliveryBlackoutIntervalRequestInput array{
 *   end_local: string, // Local date and time the blackout ends, as `YYYY-MM-DDTHH:MM:SS` in the schedule's timezone.
 *   start_local: string, // Local date and time the blackout starts, as `YYYY-MM-DDTHH:MM:SS` in the schedule's timezone.
 * }
 * @phpstan-type DeliveryWeeklyIntervalRequestInput array{
 *   end_minute: int, // Minute of the day the span ends, from 0 to 1439, in the schedule's timezone.
 *   end_weekday: int, // Weekday the span ends, from 0 for Sunday to 6 for Saturday.
 *   start_minute: int, // Minute of the day the span starts, from 0 to 1439, in the schedule's timezone.
 *   start_weekday: int, // Weekday the span starts, from 0 for Sunday to 6 for Saturday.
 * }
 * @phpstan-type DeliveryAvailabilityRequestInput array{
 *   blackout_intervals?: list<DeliveryBlackoutIntervalRequestInput>, // Local date-time spans in which no window is offered.
 *   dst_disambiguation?: 'earlier'|'later', // Which of the two instants a local time means when a clock change makes it happen twice. Defaults to `earlier`.
 *   maximum_scheduling_horizon_days: int, // How many days ahead windows are offered, from 1 to 365.
 *   preparation_lead_time_seconds: int, // Notice the merchant needs before a window starts, in seconds. A buyer can choose a window until this long before it starts. Quotes offer only windows that can still be chosen, so a window already under way is not offered.
 *   same_day_cutoff_minute?: int, // Minute of the day, from 0 to 1439 in the schedule's timezone, after which today's windows are no longer offered. Omit it to apply no cutoff.
 *   timezone: string, // Uses an IANA time zone name.
 *   weekly_intervals: list<DeliveryWeeklyIntervalRequestInput>, // One to 100 weekly spans in which windows are offered. They cannot overlap.
 * }
 * @phpstan-type DeliveryScheduleWindowRuleInput array{
 *   availability: DeliveryAvailabilityRequestInput, // When windows can be offered.
 * }
 * @phpstan-type DeliveryBusinessDayRangeRequestInput array{
 *   maximum: int, // Most business days, from `minimum` to 365.
 *   minimum: int, // Fewest business days, from 0.
 * }
 * @phpstan-type DeliveryTransitTimeRuleRequestInput array{
 *   handling_days: DeliveryBusinessDayRangeRequestInput, // Business days the merchant needs to prepare the order.
 *   transit_days: DeliveryBusinessDayRangeRequestInput, // Business days the order spends in transit.
 * }
 * @phpstan-type DeliveryMethodOriginSelectorInputFixedLocation array{
 *   delivery_location_set_id?: string, // Named delivery location set to reuse. Send either delivery_location_set_id or inline location_ids, never both. The set may contain at most 25 Locations for allocated_origin_group or 1,000 for pickup_location_collection.
 *   location_id: string, // ID of the Location delivery starts from. Required for `fixed_location` and not allowed otherwise.
 *   location_ids?: list<string>, // Inline Location IDs for a set managed by this delivery method. Send either location_ids or delivery_location_set_id, never both. Use 1 to 25 unique Locations for allocated_origin_group or 1 to 1,000 for pickup_location_collection. Reads return these Location IDs without exposing the managed set.
 *   type: 'fixed_location', // Where delivery starts.
 * }
 * @phpstan-type DeliveryMethodOriginSelectorInputAllocatedOriginGroup array{
 *   delivery_location_set_id?: string, // Named delivery location set to reuse. Send either delivery_location_set_id or inline location_ids, never both. The set may contain at most 25 Locations for allocated_origin_group or 1,000 for pickup_location_collection.
 *   location_id?: string, // ID of the Location delivery starts from. Required for `fixed_location` and not allowed otherwise.
 *   location_ids?: list<string>, // Inline Location IDs for a set managed by this delivery method. Send either location_ids or delivery_location_set_id, never both. Use 1 to 25 unique Locations for allocated_origin_group or 1 to 1,000 for pickup_location_collection. Reads return these Location IDs without exposing the managed set.
 *   type: 'allocated_origin_group', // Where delivery starts.
 * }
 * @phpstan-type DeliveryMethodOriginSelectorInputPickupLocationCollection array{
 *   delivery_location_set_id?: string, // Named delivery location set to reuse. Send either delivery_location_set_id or inline location_ids, never both. The set may contain at most 25 Locations for allocated_origin_group or 1,000 for pickup_location_collection.
 *   location_id?: string, // ID of the Location delivery starts from. Required for `fixed_location` and not allowed otherwise.
 *   location_ids?: list<string>, // Inline Location IDs for a set managed by this delivery method. Send either location_ids or delivery_location_set_id, never both. Use 1 to 25 unique Locations for allocated_origin_group or 1 to 1,000 for pickup_location_collection. Reads return these Location IDs without exposing the managed set.
 *   type: 'pickup_location_collection', // Where delivery starts.
 * }
 * @phpstan-type DeliveryMethodOriginSelectorInput DeliveryMethodOriginSelectorInputFixedLocation|DeliveryMethodOriginSelectorInputAllocatedOriginGroup|DeliveryMethodOriginSelectorInputPickupLocationCollection
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type DeliveryDistanceUnitPriceInput array{
 *   currency_options: array<string, Money>, // Price by ISO 4217 currency code. Each key must equal the currency of its Money value.
 *   unit: 'meter'|'kilometer'|'mile', // Distance unit used by unit_quantity.
 *   unit_quantity: int, // Whole-number quantity of the selected unit charged at each configured currency price; fractional quantities are not supported.
 * }
 * @phpstan-type DeliveryWeightUnitPriceInput array{
 *   currency_options: array<string, Money>, // Price by ISO 4217 currency code. Each key must equal the currency of its Money value.
 *   unit: 'gram'|'kilogram'|'ounce'|'pound', // Weight unit used by unit_quantity.
 *   unit_quantity: int, // Whole-number quantity of the selected unit charged at each configured currency price; fractional quantities are not supported.
 * }
 * @phpstan-type DeliveryCalculatedPricingStrategyInput array{
 *   base_fee_currency_options?: array<string, Money>, // Base delivery fee by ISO currency code. Each key must equal the Money object's currency.
 *   distance?: DeliveryDistanceUnitPriceInput, // Charge per unit of distance between the origin and the destination.
 *   maximum_fee_currency_options?: array<string, Money>, // Maximum delivery fee by ISO currency code. Each key must equal the Money object's currency.
 *   minimum_fee_currency_options?: array<string, Money>, // Minimum delivery fee by ISO currency code. Each key must equal the Money object's currency.
 *   per_item_handling_fee_currency_options?: array<string, Money>, // Handling fee per item by ISO currency code. Each key must equal the Money object's currency.
 *   weight?: DeliveryWeightUnitPriceInput, // Charge per unit of weight of the items.
 * }
 * @phpstan-type DeliveryCallbackPricingStrategyInput array{
 *   delivery_rate_callback_id: string, // ID of the delivery rate callback that supplies the price.
 *   maximum_fee_currency_options?: array<string, Money>, // Maximum delivery fee by ISO currency code. Each key must equal the Money object's currency.
 *   minimum_fee_currency_options?: array<string, Money>, // Minimum delivery fee by ISO currency code. Each key must equal the Money object's currency.
 *   preview_enabled?: bool, // Whether delivery previews call the rate callback. Previews call it only when this setting and the callback's `preview_enabled` setting are both `true`.
 * }
 * @phpstan-type DeliveryCallerSuppliedPricingStrategyInput array{
 *   maximum_fee_currency_options: array<string, Money>, // Maximum delivery fee by ISO currency code. Each key must equal the Money object's currency.
 *   minimum_fee_currency_options: array<string, Money>, // Minimum delivery fee by ISO currency code. Each key must equal the Money object's currency.
 * }
 * @phpstan-type DeliveryFixedPricingStrategyInput array{
 *   currency_options: array<string, Money>, // Price by ISO 4217 currency code. Each key must equal the currency of its Money value.
 * }
 * @phpstan-type DeliveryPricingRateInput array{
 *   currency_options: array<string, Money>, // Price by ISO 4217 currency code. Each key must equal the currency of its Money value.
 *   delivery_rate_id?: string, // Stable rate identifier returned by Flint. Include it when updating or retaining an existing rate.
 *   priority: int, // Rates are checked from the highest priority to the lowest. The first matching rate sets the price. Priorities must be unique and at least 0.
 *   when: DeliveryEligibilityExpressionInput, // Eligibility expression that decides whether this rate applies. The rate matches when the expression matches.
 * }
 * @phpstan-type DeliveryRateTablePricingStrategyInput array{
 *   rates: list<DeliveryPricingRateInput>, // One to 100 rates. Flint checks them from the highest priority to the lowest and uses the first match.
 *   unmatched_behavior?: 'unavailable', // What happens when no rate matches.
 * }
 * @phpstan-type DeliveryPricingTierBandInput array{
 *   currency_options: array<string, Money>, // Price by ISO 4217 currency code. Each key must equal the currency of its Money value.
 *   from: int, // Inclusive lower bound. The first band starts at 0; every later band starts at the previous band's `to`.
 *   to?: int, // Exclusive upper bound. Required for every band except the final band, where it must be omitted.
 * }
 * @phpstan-type DeliveryTieredPricingStrategyInputWeight array{
 *   bands: list<DeliveryPricingTierBandInput>, // One to 25 contiguous bands in ascending order. The final band has no upper bound.
 *   basis: 'choice_group.total_weight', // Value matched against the numeric tier bands. Money subtotal bases use minor currency units; caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery quote.
 *   unit: 'gram'|'kilogram'|'ounce'|'pound', // Required only for choice_group.total_weight and forbidden for every other basis.
 * }
 * @phpstan-type DeliveryTieredPricingStrategyInputQuantityOrMoney array{
 *   bands: list<DeliveryPricingTierBandInput>, // One to 25 contiguous bands in ascending order. The final band has no upper bound.
 *   basis: 'choice_group.fulfillment_quantity'|'choice_group.merchandise_subtotal_before_discounts'|'choice_group.merchandise_subtotal_after_line_item_discounts'|'order.merchandise_subtotal_before_discounts'|'order.merchandise_subtotal_after_line_item_discounts'|'caller.tier_key', // Value matched against the numeric tier bands. Money subtotal bases use minor currency units; caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery quote.
 *   unit?: 'gram'|'kilogram'|'ounce'|'pound', // Required only for choice_group.total_weight and forbidden for every other basis.
 * }
 * @phpstan-type DeliveryTieredPricingStrategyInput DeliveryTieredPricingStrategyInputWeight|DeliveryTieredPricingStrategyInputQuantityOrMoney
 * @phpstan-type DeliveryPricingStrategyInputCalculated array{
 *   calculated: DeliveryCalculatedPricingStrategyInput, // Calculated pricing settings. Set only when `type` is `calculated`.
 *   callback?: DeliveryCallbackPricingStrategyInput, // Rate callback pricing settings. Set only when `type` is `callback`.
 *   caller_supplied?: DeliveryCallerSuppliedPricingStrategyInput, // Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 *   fixed?: DeliveryFixedPricingStrategyInput, // Fixed pricing settings. Set only when `type` is `fixed`.
 *   rate_table?: DeliveryRateTablePricingStrategyInput, // Rate table pricing settings. Set only when `type` is `rate_table`.
 *   tiered?: DeliveryTieredPricingStrategyInput, // Tiered pricing settings. Set only when `type` is `tiered`.
 *   type: 'calculated', // How the method sets its price. Set the property named by this value.
 * }
 * @phpstan-type DeliveryPricingStrategyInputCallback array{
 *   calculated?: DeliveryCalculatedPricingStrategyInput, // Calculated pricing settings. Set only when `type` is `calculated`.
 *   callback: DeliveryCallbackPricingStrategyInput, // Rate callback pricing settings. Set only when `type` is `callback`.
 *   caller_supplied?: DeliveryCallerSuppliedPricingStrategyInput, // Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 *   fixed?: DeliveryFixedPricingStrategyInput, // Fixed pricing settings. Set only when `type` is `fixed`.
 *   rate_table?: DeliveryRateTablePricingStrategyInput, // Rate table pricing settings. Set only when `type` is `rate_table`.
 *   tiered?: DeliveryTieredPricingStrategyInput, // Tiered pricing settings. Set only when `type` is `tiered`.
 *   type: 'callback', // How the method sets its price. Set the property named by this value.
 * }
 * @phpstan-type DeliveryPricingStrategyInputCallerSupplied array{
 *   calculated?: DeliveryCalculatedPricingStrategyInput, // Calculated pricing settings. Set only when `type` is `calculated`.
 *   callback?: DeliveryCallbackPricingStrategyInput, // Rate callback pricing settings. Set only when `type` is `callback`.
 *   caller_supplied: DeliveryCallerSuppliedPricingStrategyInput, // Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 *   fixed?: DeliveryFixedPricingStrategyInput, // Fixed pricing settings. Set only when `type` is `fixed`.
 *   rate_table?: DeliveryRateTablePricingStrategyInput, // Rate table pricing settings. Set only when `type` is `rate_table`.
 *   tiered?: DeliveryTieredPricingStrategyInput, // Tiered pricing settings. Set only when `type` is `tiered`.
 *   type: 'caller_supplied', // How the method sets its price. Set the property named by this value.
 * }
 * @phpstan-type DeliveryPricingStrategyInputFixed array{
 *   calculated?: DeliveryCalculatedPricingStrategyInput, // Calculated pricing settings. Set only when `type` is `calculated`.
 *   callback?: DeliveryCallbackPricingStrategyInput, // Rate callback pricing settings. Set only when `type` is `callback`.
 *   caller_supplied?: DeliveryCallerSuppliedPricingStrategyInput, // Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 *   fixed: DeliveryFixedPricingStrategyInput, // Fixed pricing settings. Set only when `type` is `fixed`.
 *   rate_table?: DeliveryRateTablePricingStrategyInput, // Rate table pricing settings. Set only when `type` is `rate_table`.
 *   tiered?: DeliveryTieredPricingStrategyInput, // Tiered pricing settings. Set only when `type` is `tiered`.
 *   type: 'fixed', // How the method sets its price. Set the property named by this value.
 * }
 * @phpstan-type DeliveryPricingStrategyInputRateTable array{
 *   calculated?: DeliveryCalculatedPricingStrategyInput, // Calculated pricing settings. Set only when `type` is `calculated`.
 *   callback?: DeliveryCallbackPricingStrategyInput, // Rate callback pricing settings. Set only when `type` is `callback`.
 *   caller_supplied?: DeliveryCallerSuppliedPricingStrategyInput, // Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 *   fixed?: DeliveryFixedPricingStrategyInput, // Fixed pricing settings. Set only when `type` is `fixed`.
 *   rate_table: DeliveryRateTablePricingStrategyInput, // Rate table pricing settings. Set only when `type` is `rate_table`.
 *   tiered?: DeliveryTieredPricingStrategyInput, // Tiered pricing settings. Set only when `type` is `tiered`.
 *   type: 'rate_table', // How the method sets its price. Set the property named by this value.
 * }
 * @phpstan-type DeliveryPricingStrategyInputTiered array{
 *   calculated?: DeliveryCalculatedPricingStrategyInput, // Calculated pricing settings. Set only when `type` is `calculated`.
 *   callback?: DeliveryCallbackPricingStrategyInput, // Rate callback pricing settings. Set only when `type` is `callback`.
 *   caller_supplied?: DeliveryCallerSuppliedPricingStrategyInput, // Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 *   fixed?: DeliveryFixedPricingStrategyInput, // Fixed pricing settings. Set only when `type` is `fixed`.
 *   rate_table?: DeliveryRateTablePricingStrategyInput, // Rate table pricing settings. Set only when `type` is `rate_table`.
 *   tiered: DeliveryTieredPricingStrategyInput, // Tiered pricing settings. Set only when `type` is `tiered`.
 *   type: 'tiered', // How the method sets its price. Set the property named by this value.
 * }
 * @phpstan-type DeliveryPricingStrategyInput DeliveryPricingStrategyInputCalculated|DeliveryPricingStrategyInputCallback|DeliveryPricingStrategyInputCallerSupplied|DeliveryPricingStrategyInputFixed|DeliveryPricingStrategyInputRateTable|DeliveryPricingStrategyInputTiered
 * @phpstan-type DeliveryRecipientRequirementInput array{
 *   field: 'name'|'email'|'phone', // Recipient field the method asks for.
 *   format?: 'text'|'email'|'e164', // Format the value must follow.
 *   required: bool, // Whether payment needs this field.
 * }
 * @phpstan-type DeliveryMethodConfigurationPatchInput array{
 *   buyer_instructions?: array{
 *   enabled: bool, // Whether checkout collects buyer instructions.
 *   label?: string, // Checkout field label, without leading or trailing whitespace. Clients use a delivery-type default when omitted.
 *   placeholder?: string, // Checkout field placeholder, without leading or trailing whitespace. Clients use a delivery-type default when omitted.
 *   required: bool, // Whether the buyer must enter instructions before selecting the option. Requires enabled=true.
 * }|null, // Replaced as a whole: send every field you want to keep. Controls whether checkout collects buyer instructions for this method. Null disables instruction collection.
 *   charge_tax_category?: 'service_fee'|'shipping'|'delivery'|'handling'|'surcharge'|null|null, // Tax category of the delivery charge, which decides its automatic tax and appears in tax records and reporting. Automatic tax calculates service_fee, shipping, delivery, handling, and surcharge at the general rate at the charge location, including the store for pickup. Null uses settings.tax.default_delivery_tax_category, or, when that is unset, shipping for shipment, delivery for local_delivery, or service_fee for pickup.
 *   eligibility?: DeliveryEligibilityExpressionInput|null, // Replaced as a whole: send every field you want to keep. Conditions that decide where this method is offered. Null removes the conditions, so the method is offered everywhere the merchant serves.
 *   estimate?: array{
 *   schedule_window?: DeliveryScheduleWindowRuleInput, // Weekly schedule of delivery windows. Set only when `type` is `schedule_window`.
 *   transit_time?: DeliveryTransitTimeRuleRequestInput, // Handling and transit time. Set only when `type` is `transit_time`.
 *   type: 'none'|'transit_time'|'schedule_window', // How Flint estimates timing. Set the property named by this value.
 * }|null, // Replaced as a whole: send every field you want to keep. The buyer-visible delivery or pickup estimate. Use type none when the merchant makes no timing promise. Null restores type none, when the pricing type allows it.
 *   minimum_option_lifetime_seconds?: int|null, // Minimum remaining quote lifetime required before Flint offers this method. Required for calculated, callback, and caller_supplied pricing; defaults to 0 for other pricing. Must be less than Flint's 15-minute quote lifetime. Null restores 0 for fixed, tiered, or rate_table pricing. It is invalid for calculated, callback, or caller_supplied pricing.
 *   origin?: DeliveryMethodOriginSelectorInput, // Replaced as a whole: send every field you want to keep. Where delivery starts. A method can use a fixed location or a delivery location set; origin.type determines allocation or buyer pickup behavior. Null is invalid.
 *   pricing?: DeliveryPricingStrategyInput, // Replaced as a whole: send every field you want to keep. How Flint calculates the delivery charge. Null is invalid.
 *   public_details?: array{
 *   instructions?: string, // Buyer-visible instructions for this method.
 *   pickup_mode?: 'in_store'|'curbside'|'locker'|'other', // Required for pickup methods and rejected for other method types.
 *   service_level?: 'economy'|'standard'|'expedited'|'express'|'overnight'|'same_day'|'on_demand'|'scheduled', // Buyer-visible service level. Shipment accepts economy, standard, expedited, express, overnight, same_day. Local delivery accepts on_demand, same_day, scheduled.
 * }|null, // Replaced as a whole: send every field you want to keep. Buyer-visible structured details supplied by the merchant. Null removes the public details; pickup methods still require pickup_mode.
 *   quote_input_fields?: list<'destination_address'|'destination_address.line1'|'destination_address.line2'|'destination_address.city'|'destination_address.state'|'destination_address.postal_code'|'destination_address.country'|'buyer_location'|'buyer_location.address.line1'|'buyer_location.address.line2'|'buyer_location.address.city'|'buyer_location.address.state'|'buyer_location.address.postal_code'|'buyer_location.address.country'|'buyer_location.coordinate'>, // Address and coordinate fields a callback method requires and is allowed to receive. Use [] to clear it. Null is invalid.
 *   recipient_requirements?: list<DeliveryRecipientRequirementInput>, // Recipient fields this method asks for. A delivery selection can leave out required fields, but payment needs them. Use [] to clear it. Null is invalid.
 *   selection_guarantee_seconds?: int|null, // How long after evaluation Flint guarantees a selected price, when that is later than the option expiry. Defaults to 0, which uses the option expiry. Fixed, tiered, and rate_table prices for a cart without tracked inventory hold until the checkout's calculation expiry. Null restores 0, which uses the option expiry.
 *   tax_exempt_us_states?: list<'AA'|'AE'|'AK'|'AL'|'AP'|'AR'|'AS'|'AZ'|'CA'|'CO'|'CT'|'DC'|'DE'|'FL'|'GA'|'GU'|'HI'|'IA'|'ID'|'IL'|'IN'|'KS'|'KY'|'LA'|'MA'|'MD'|'ME'|'MI'|'MN'|'MO'|'MP'|'MS'|'MT'|'NC'|'ND'|'NE'|'NH'|'NJ'|'NM'|'NV'|'NY'|'OH'|'OK'|'OR'|'PA'|'PR'|'RI'|'SC'|'SD'|'TN'|'TX'|'UM'|'UT'|'VA'|'VI'|'VT'|'WA'|'WI'|'WV'|'WY'>, // US destinations where this shipment method's shipping charge is exempt from tax. Use uppercase two-letter state codes such as CA. All other destinations use the method's taxable setting or the merchant default. For a taxable shipment method with exemptions, quoting requires a destination country and, for US destinations, a state. Use [] to clear it. Null is invalid.
 *   taxable?: bool|null, // Whether the delivery charge is taxable. Null follows tax.default_delivery_taxable in the merchant's settings.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateDeliveryMethodRequest array{
 *   configuration?: DeliveryMethodConfigurationPatchInput, // Patch object: fields you send are applied, fields you omit are unchanged. Each key you send replaces that part of the configuration as a whole, so send every field you want to keep in pricing, origin, eligibility, and the other objects. Null removes an optional key, as each field describes. Arrays can't be null: send [] to clear recipient_requirements or quote_input_fields. pricing.rate_table.rates is an owned child collection: include delivery_rate_id to keep a rate, leave out the ID to create one, and leave out a rate to remove it. The result must be a configuration you could create, including pickup_mode for pickup methods. An empty configuration is invalid. Publishes a new immutable revision, even when the values are unchanged, and requires expected_version.
 *   description?: string|null, // Delivery method description. Send null to clear it.
 *   display_position?: int, // Position in which this method displays among the others. Lower values display first.
 *   expected_version?: int, // Current resource version. Required when the request carries a revision field: configuration, name, description, display_position, recommendation_priority. A revision field publishes a new immutable revision even when its value is unchanged. Optional for other fields, which advance version and keep the current revision.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Name of the method. Buyers see it as the option name at checkout. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   recommendation_priority?: int|null, // Marks this method as recommended. Within each choice group, the available method with the lowest value is recommended and listed first. Ties go to the lower display_position, then the method ID. While a shipment or local delivery method that ranks higher still waits on the destination address, no method in the group is recommended. Null never recommends the method. Send null to clear it.
 *   status?: 'inactive'|'active', // Whether the method is in use. Send it alone, with `expected_version`; combining it with another field returns `400 INVALID_REQUEST` with the detail `NOT_ALLOWED` on `status`.
 * }
 * @phpstan-type CreateSubscriptionPreviewRequestDeliveryMethodUpdate array{
 *   delivery_method: UpdateDeliveryMethodRequest, // The edit to preview, in the same shape as an update to the delivery method. Flint saves nothing.
 *   delivery_method_id: string, // ID of the delivery method whose edit to preview.
 *   mode: 'delivery_method_update', // Selects the delivery method update preview.
 * }
 * @phpstan-type SubscriptionQuantityChangeLineItemInput array{
 *   quantity: int, // Whole-number line quantity; fractional quantities are not supported.
 *   subscription_line_item_id: string, // The existing subscription line to change.
 * }
 * @phpstan-type CreateSubscriptionPreviewRequestNextRenewal array{
 *   delivery?: SubscriptionDeliveryInput, // Proposed complete delivery preference, as accepted by subscription PATCH. Prices the next paid renewal as if this delivery were saved. A held delivery with remaining_prepaid_deliveries greater than zero is already paid: fixing it charges nothing, while this preview still prices the next paid cycle. Nothing is saved, no stock is reserved, and no rate is guaranteed. Refusals match PATCH.
 *   expected_version?: int, // Reject the quantity estimate if the subscription version has changed. Requires line_items.
 *   line_items?: list<SubscriptionQuantityChangeLineItemInput>, // Proposed quantities at the next renewal. Send line_items as in change-quantity. Omitted lines keep their quantities.
 *   mode: 'next_renewal', // Selects the next renewal preview.
 *   subscription_id: string, // ID of the subscription to preview the next renewal for.
 * }
 * @phpstan-type CreateSubscriptionPreviewRequestPlanChange array{
 *   billing_interval?: 'daily'|'weekly'|'monthly'|'yearly', // Send with billing_interval_count to choose a target plan option. Omit both to keep the current interval if the target offers that pair, otherwise use the target plan's default interval and count.
 *   billing_interval_count?: int, // Required when billing_interval is sent; billing_interval is required when this field is sent.
 *   billing_starts: 'now'|'next_renewal'|'period_end'|'prorated_now', // now bills a new period with credit for unused paid item time. next_renewal changes the plan immediately and keeps the current paid period and next billing date. period_end keeps the current plan until the next charged renewal, then applies and bills the scheduled terms. prorated_now charges the new terms for the rest of the current period, less unused paid item credit, and keeps the billing period and anchor.
 *   line_items?: list<SubscriptionPlanChangeLineItemInput>, // Optional quantities for target plan lines, with no duplicate IDs. Omitted lines carry their paired current line's quantity, or use the target line's quantity when unpaired. If an adjusted current quantity cannot be paired, send a quantity for every target line.
 *   mode: 'plan_change', // Selects the plan change preview.
 *   subscription_id: string, // ID of the subscription to preview a plan change for.
 *   subscription_plan_id: string, // The target subscription plan.
 * }
 * @phpstan-type CreateSubscriptionPreviewRequestQuantityChange array{
 *   billing_starts: 'prorated_now', // Charge the prorated difference now while keeping the period and anchor.
 *   expected_version?: int, // Reject the request if the subscription version has changed.
 *   line_items: list<SubscriptionQuantityChangeLineItemInput>, // Quantities for existing subscription lines, with distinct IDs. Omitted lines keep their quantities. line_items is required.
 *   mode: 'quantity_change', // The kind of subscription pricing estimate to create.
 *   subscription_id: string, // The subscription whose quantities will change.
 * }
 * @phpstan-type CreateSubscriptionPreviewRequestPromotionApply array{
 *   first_cycle?: int, // First charged cycle eligible for this promotion. Defaults to the next cycle without a renewal order, which is also the minimum: completed_cycles + 1, or completed_cycles + 2 while past_due. The maximum is completed_cycles + 120. The unpaid past_due order keeps its price.
 *   mode: 'promotion_apply', // Preview applying a promotion to an existing subscription without saving changes.
 *   promotion: PromotionRefInput, // Promotion to attach. Reattaching a removed promotion freezes its current terms and keeps its consumed cycles.
 *   replace_promotion_id?: string, // Active or scheduled promotion to replace. It stops applying from first_cycle and continues to apply to earlier cycles. Must differ from the new promotion. An offer's own promotion cannot be replaced.
 *   subscription_id: string, // ID of the subscription to preview.
 * }
 * @phpstan-type CreateSubscriptionPreviewRequest CreateSubscriptionPreviewRequestDeliveryOptions|CreateSubscriptionPreviewRequestCreate|CreateSubscriptionPreviewRequestDeliveryMethodUpdate|CreateSubscriptionPreviewRequestNextRenewal|CreateSubscriptionPreviewRequestPlanChange|CreateSubscriptionPreviewRequestQuantityChange|CreateSubscriptionPreviewRequestPromotionApply
 */
final class SubscriptionPreviews extends \Flint\Core\Service
{
    /**
     * Preview subscription
     *
     * @param CreateSubscriptionPreviewRequest $params
     * @return \Flint\Model\SubscriptionCreatePreview|\Flint\Model\SubscriptionDeliveryMethodImpact|\Flint\Model\SubscriptionPreview|\Flint\Model\SubscriptionRenewalPreview|\Flint\Model\SubscriptionPlanChangePreview|\Flint\Model\SubscriptionPromotionApplyPreview|\Flint\Model\SubscriptionQuantityChangePreview
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params): \Flint\FlintObject
    {
        return $this->api->call('POST /v1/subscription-previews', [], $params, null);
    }
}
