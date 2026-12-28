<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search across delivery_method_id, name, description, and external_reference_id. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as dmet_01.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   type?: list<'shipment'|'local_delivery'|'pickup'>, // Filter by method type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   delivery_zone_id?: string, // Filter by referenced delivery zone.
 *   delivery_location_set_id?: string, // Filter by referenced delivery location set.
 *   delivery_rate_callback_id?: string, // Filter by referenced callback endpoint.
 *   location_id?: string, // Filter by referenced Location.
 * }
 * @phpstan-type BuyerInstructionsConfigRequestInput array{
 *   enabled: bool, // Whether checkout collects buyer instructions.
 *   label?: string, // Checkout field label, without leading or trailing whitespace. Clients use a delivery-type default when omitted.
 *   placeholder?: string, // Checkout field placeholder, without leading or trailing whitespace. Clients use a delivery-type default when omitted.
 *   required: bool, // Whether the buyer must enter instructions before selecting the option. Requires enabled=true.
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
 * @phpstan-type DeliveryEstimateRuleInput array{
 *   schedule_window?: DeliveryScheduleWindowRuleInput, // Weekly schedule of delivery windows. Set only when `type` is `schedule_window`.
 *   transit_time?: DeliveryTransitTimeRuleRequestInput, // Handling and transit time. Set only when `type` is `transit_time`.
 *   type: 'none'|'transit_time'|'schedule_window', // How Flint estimates timing. Set the property named by this value.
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
 * @phpstan-type DeliveryPricingRateCreateInput array{
 *   currency_options: array<string, Money>, // Price by ISO 4217 currency code. Each key must equal the currency of its Money value.
 *   priority: int, // Rates are checked from the highest priority to the lowest. The first matching rate sets the price. Priorities must be unique and at least 0.
 *   when: DeliveryEligibilityExpressionInput, // Eligibility expression that decides whether this rate applies. The rate matches when the expression matches.
 * }
 * @phpstan-type DeliveryRateTablePricingStrategyCreateInput array{
 *   rates: list<DeliveryPricingRateCreateInput>, // One to 100 rates. Flint checks them from the highest priority to the lowest and uses the first match.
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
 * @phpstan-type DeliveryPricingStrategyCreateInputCalculated array{
 *   calculated: DeliveryCalculatedPricingStrategyInput, // Calculated pricing settings. Set only when `type` is `calculated`.
 *   callback?: DeliveryCallbackPricingStrategyInput, // Rate callback pricing settings. Set only when `type` is `callback`.
 *   caller_supplied?: DeliveryCallerSuppliedPricingStrategyInput, // Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 *   fixed?: DeliveryFixedPricingStrategyInput, // Fixed pricing settings. Set only when `type` is `fixed`.
 *   rate_table?: DeliveryRateTablePricingStrategyCreateInput, // Rate table pricing settings. Set only when `type` is `rate_table`.
 *   tiered?: DeliveryTieredPricingStrategyInput, // Tiered pricing settings. Set only when `type` is `tiered`.
 *   type: 'calculated', // How the method sets its price. Set the property named by this value.
 * }
 * @phpstan-type DeliveryPricingStrategyCreateInputCallback array{
 *   calculated?: DeliveryCalculatedPricingStrategyInput, // Calculated pricing settings. Set only when `type` is `calculated`.
 *   callback: DeliveryCallbackPricingStrategyInput, // Rate callback pricing settings. Set only when `type` is `callback`.
 *   caller_supplied?: DeliveryCallerSuppliedPricingStrategyInput, // Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 *   fixed?: DeliveryFixedPricingStrategyInput, // Fixed pricing settings. Set only when `type` is `fixed`.
 *   rate_table?: DeliveryRateTablePricingStrategyCreateInput, // Rate table pricing settings. Set only when `type` is `rate_table`.
 *   tiered?: DeliveryTieredPricingStrategyInput, // Tiered pricing settings. Set only when `type` is `tiered`.
 *   type: 'callback', // How the method sets its price. Set the property named by this value.
 * }
 * @phpstan-type DeliveryPricingStrategyCreateInputCallerSupplied array{
 *   calculated?: DeliveryCalculatedPricingStrategyInput, // Calculated pricing settings. Set only when `type` is `calculated`.
 *   callback?: DeliveryCallbackPricingStrategyInput, // Rate callback pricing settings. Set only when `type` is `callback`.
 *   caller_supplied: DeliveryCallerSuppliedPricingStrategyInput, // Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 *   fixed?: DeliveryFixedPricingStrategyInput, // Fixed pricing settings. Set only when `type` is `fixed`.
 *   rate_table?: DeliveryRateTablePricingStrategyCreateInput, // Rate table pricing settings. Set only when `type` is `rate_table`.
 *   tiered?: DeliveryTieredPricingStrategyInput, // Tiered pricing settings. Set only when `type` is `tiered`.
 *   type: 'caller_supplied', // How the method sets its price. Set the property named by this value.
 * }
 * @phpstan-type DeliveryPricingStrategyCreateInputFixed array{
 *   calculated?: DeliveryCalculatedPricingStrategyInput, // Calculated pricing settings. Set only when `type` is `calculated`.
 *   callback?: DeliveryCallbackPricingStrategyInput, // Rate callback pricing settings. Set only when `type` is `callback`.
 *   caller_supplied?: DeliveryCallerSuppliedPricingStrategyInput, // Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 *   fixed: DeliveryFixedPricingStrategyInput, // Fixed pricing settings. Set only when `type` is `fixed`.
 *   rate_table?: DeliveryRateTablePricingStrategyCreateInput, // Rate table pricing settings. Set only when `type` is `rate_table`.
 *   tiered?: DeliveryTieredPricingStrategyInput, // Tiered pricing settings. Set only when `type` is `tiered`.
 *   type: 'fixed', // How the method sets its price. Set the property named by this value.
 * }
 * @phpstan-type DeliveryPricingStrategyCreateInputRateTable array{
 *   calculated?: DeliveryCalculatedPricingStrategyInput, // Calculated pricing settings. Set only when `type` is `calculated`.
 *   callback?: DeliveryCallbackPricingStrategyInput, // Rate callback pricing settings. Set only when `type` is `callback`.
 *   caller_supplied?: DeliveryCallerSuppliedPricingStrategyInput, // Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 *   fixed?: DeliveryFixedPricingStrategyInput, // Fixed pricing settings. Set only when `type` is `fixed`.
 *   rate_table: DeliveryRateTablePricingStrategyCreateInput, // Rate table pricing settings. Set only when `type` is `rate_table`.
 *   tiered?: DeliveryTieredPricingStrategyInput, // Tiered pricing settings. Set only when `type` is `tiered`.
 *   type: 'rate_table', // How the method sets its price. Set the property named by this value.
 * }
 * @phpstan-type DeliveryPricingStrategyCreateInputTiered array{
 *   calculated?: DeliveryCalculatedPricingStrategyInput, // Calculated pricing settings. Set only when `type` is `calculated`.
 *   callback?: DeliveryCallbackPricingStrategyInput, // Rate callback pricing settings. Set only when `type` is `callback`.
 *   caller_supplied?: DeliveryCallerSuppliedPricingStrategyInput, // Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 *   fixed?: DeliveryFixedPricingStrategyInput, // Fixed pricing settings. Set only when `type` is `fixed`.
 *   rate_table?: DeliveryRateTablePricingStrategyCreateInput, // Rate table pricing settings. Set only when `type` is `rate_table`.
 *   tiered: DeliveryTieredPricingStrategyInput, // Tiered pricing settings. Set only when `type` is `tiered`.
 *   type: 'tiered', // How the method sets its price. Set the property named by this value.
 * }
 * @phpstan-type DeliveryPricingStrategyCreateInput DeliveryPricingStrategyCreateInputCalculated|DeliveryPricingStrategyCreateInputCallback|DeliveryPricingStrategyCreateInputCallerSupplied|DeliveryPricingStrategyCreateInputFixed|DeliveryPricingStrategyCreateInputRateTable|DeliveryPricingStrategyCreateInputTiered
 * @phpstan-type DeliveryRecipientRequirementInput array{
 *   field: 'name'|'email'|'phone', // Recipient field the method asks for.
 *   format?: 'text'|'email'|'e164', // Format the value must follow.
 *   required: bool, // Whether payment needs this field.
 * }
 * @phpstan-type DeliveryMethodConfigurationCreateInput array{
 *   buyer_instructions?: BuyerInstructionsConfigRequestInput, // Controls whether checkout collects buyer instructions for this method.
 *   charge_tax_category?: 'service_fee'|'shipping'|'delivery'|'handling'|'surcharge'|null|null, // Tax category of the delivery charge, which decides its automatic tax and appears in tax records and reporting. Null inherits settings.tax.default_delivery_tax_category; if unset, Flint derives shipping for shipment methods, delivery for local delivery, or service_fee for pickup. Omit it on create to inherit, omit it on PATCH to preserve the current value, or send null to clear it back to inheriting. Automatic tax calculates service_fee, shipping, delivery, handling, and surcharge at the general rate at the charge location, including the store for pickup.
 *   eligibility?: DeliveryEligibilityExpressionInput, // Conditions that decide where this method is offered. Omit this field to offer the method everywhere the merchant serves.
 *   estimate?: DeliveryEstimateRuleInput, // The buyer-visible delivery or pickup estimate. Use type none when the merchant makes no timing promise.
 *   minimum_option_lifetime_seconds?: int, // Minimum remaining quote lifetime required before Flint offers this method. Required for calculated, callback, and caller_supplied pricing; defaults to 0 for other pricing. Must be less than Flint's 15-minute quote lifetime.
 *   origin: DeliveryMethodOriginSelectorInput, // Where delivery starts. A method can use a fixed location or a delivery location set; origin.type determines allocation or buyer pickup behavior.
 *   pricing: DeliveryPricingStrategyCreateInput, // How Flint calculates the delivery charge.
 *   public_details?: array{
 *   instructions?: string, // Buyer-visible instructions for this method.
 *   pickup_mode?: 'in_store'|'curbside'|'locker'|'other', // Required for pickup methods and rejected for other method types.
 *   service_level?: 'economy'|'standard'|'expedited'|'express'|'overnight'|'same_day'|'on_demand'|'scheduled', // Buyer-visible service level. Shipment accepts economy, standard, expedited, express, overnight, same_day. Local delivery accepts on_demand, same_day, scheduled.
 * }, // Buyer-visible structured details supplied by the merchant.
 *   quote_input_fields?: list<'destination_address'|'destination_address.line1'|'destination_address.line2'|'destination_address.city'|'destination_address.state'|'destination_address.postal_code'|'destination_address.country'|'buyer_location'|'buyer_location.address.line1'|'buyer_location.address.line2'|'buyer_location.address.city'|'buyer_location.address.state'|'buyer_location.address.postal_code'|'buyer_location.address.country'|'buyer_location.coordinate'>, // Address and coordinate fields a callback method requires and is allowed to receive.
 *   recipient_requirements?: list<DeliveryRecipientRequirementInput>, // Recipient fields this method asks for. A delivery selection can leave out required fields, but payment needs them.
 *   selection_guarantee_seconds?: int, // How long after evaluation Flint guarantees a selected price, when that is later than the option expiry. Defaults to 0, which uses the option expiry. Fixed, tiered, and rate_table prices for a cart without tracked inventory hold until the checkout's calculation expiry.
 *   tax_exempt_us_states?: list<'AA'|'AE'|'AK'|'AL'|'AP'|'AR'|'AS'|'AZ'|'CA'|'CO'|'CT'|'DC'|'DE'|'FL'|'GA'|'GU'|'HI'|'IA'|'ID'|'IL'|'IN'|'KS'|'KY'|'LA'|'MA'|'MD'|'ME'|'MI'|'MN'|'MO'|'MP'|'MS'|'MT'|'NC'|'ND'|'NE'|'NH'|'NJ'|'NM'|'NV'|'NY'|'OH'|'OK'|'OR'|'PA'|'PR'|'RI'|'SC'|'SD'|'TN'|'TX'|'UM'|'UT'|'VA'|'VI'|'VT'|'WA'|'WI'|'WV'|'WY'>, // US destinations where this shipment method's shipping charge is exempt from tax. Use uppercase two-letter state codes such as CA. All other destinations use the method's taxable setting or the merchant default. For a taxable shipment method with exemptions, quoting requires a destination country and, for US destinations, a state.
 *   taxable?: bool|null, // Whether the delivery charge is taxable. Null inherits settings.tax.default_delivery_taxable. Omit it on create to inherit, omit it on PATCH to preserve the current value, or send null to clear it back to inheriting.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateDeliveryMethodRequestShipment array{
 *   configuration: DeliveryMethodConfigurationCreateInput, // Settings that decide where this method is offered, how it is priced, and what the buyer sees. Changing them publishes a new revision.
 *   description?: string, // Buyer-visible description of the method.
 *   display_position?: int, // Position in which this method displays among the others. Lower values display first.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Name of the method. Buyers see it as the option name at checkout. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   recommendation_priority?: int, // Marks this method as recommended. Within each choice group, the available method with the lowest value is recommended and listed first. Ties go to the lower display_position, then the method ID. While a shipment or local delivery method that ranks higher still waits on the destination address, no method in the group is recommended. Null never recommends the method.
 *   status?: 'inactive'|'active', // Whether this method is available for new delivery quotes. Defaults to inactive.
 *   type: 'shipment', // Delivery type of the method. It cannot change after you create the method.
 * }
 * @phpstan-type CreateDeliveryMethodRequestLocalDelivery array{
 *   configuration: DeliveryMethodConfigurationCreateInput, // Settings that decide where this method is offered, how it is priced, and what the buyer sees. Changing them publishes a new revision.
 *   description?: string, // Buyer-visible description of the method.
 *   display_position?: int, // Position in which this method displays among the others. Lower values display first.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Name of the method. Buyers see it as the option name at checkout. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   recommendation_priority?: int, // Marks this method as recommended. Within each choice group, the available method with the lowest value is recommended and listed first. Ties go to the lower display_position, then the method ID. While a shipment or local delivery method that ranks higher still waits on the destination address, no method in the group is recommended. Null never recommends the method.
 *   status?: 'inactive'|'active', // Whether this method is available for new delivery quotes. Defaults to inactive.
 *   type: 'local_delivery', // Delivery type of the method. It cannot change after you create the method.
 * }
 * @phpstan-type CreateDeliveryMethodRequestPickup array{
 *   configuration: DeliveryMethodConfigurationCreateInput, // Settings that decide where this method is offered, how it is priced, and what the buyer sees. Changing them publishes a new revision.
 *   description?: string, // Buyer-visible description of the method.
 *   display_position?: int, // Position in which this method displays among the others. Lower values display first.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Name of the method. Buyers see it as the option name at checkout. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   recommendation_priority?: int, // Marks this method as recommended. Within each choice group, the available method with the lowest value is recommended and listed first. Ties go to the lower display_position, then the method ID. While a shipment or local delivery method that ranks higher still waits on the destination address, no method in the group is recommended. Null never recommends the method.
 *   status?: 'inactive'|'active', // Whether this method is available for new delivery quotes. Defaults to inactive.
 *   type: 'pickup', // Delivery type of the method. It cannot change after you create the method.
 * }
 * @phpstan-type CreateDeliveryMethodRequest CreateDeliveryMethodRequestShipment|CreateDeliveryMethodRequestLocalDelivery|CreateDeliveryMethodRequestPickup
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional current resource version. The delete is rejected if the resource changed after this version was read.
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
 */
final class DeliveryMethods extends \Flint\Core\Service
{
    /**
     * List delivery methods
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\DeliveryMethod>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/delivery-methods', [], $params, null);
    }

    /**
     * Create delivery method
     *
     * @param CreateDeliveryMethodRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliveryMethod
    {
        return $this->api->call('POST /v1/delivery-methods', [], $params, $idempotencyKey);
    }

    /**
     * Delete delivery method
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $deliveryMethodId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\DeliveryMethod
    {
        return $this->api->call('DELETE /v1/delivery-methods/{delivery_method_id}', [$deliveryMethodId], $params, $idempotencyKey);
    }

    /**
     * Get delivery method
     *
     * @throws \Flint\FlintException
     */
    public function get(string $deliveryMethodId): \Flint\Model\DeliveryMethod
    {
        return $this->api->call('GET /v1/delivery-methods/{delivery_method_id}', [$deliveryMethodId], null, null);
    }

    /**
     * Update delivery method
     *
     * @param UpdateDeliveryMethodRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $deliveryMethodId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliveryMethod
    {
        return $this->api->call('PATCH /v1/delivery-methods/{delivery_method_id}', [$deliveryMethodId], $params, $idempotencyKey);
    }
}
